import { initializeApp } from "firebase/app";
    import { initializeFirestore, doc, setDoc, onSnapshot } from "firebase/firestore";

    const firebaseConfig = {
      apiKey: "AIzaSyCFk6S_WsZbfXoSjNfN1nP1DYs-vYotquI",
      authDomain: "snapera-b25e3.firebaseapp.com",
      projectId: "snapera-b25e3",
      storageBucket: "snapera-b25e3.firebasestorage.app",
      messagingSenderId: "176631010213",
      appId: "1:176631010213:web:cad05282fcc6a25945ce4c",
      measurementId: "G-GJ3NTF707V"
    };

    // Verified Firestore collection used by Snapera main app
    const CLOUD_COLLECTION = "snapera_state";
    const CLOUD_DOC_ID = "device_booth1";
    const REST_DOC_URL = `https://firestore.googleapis.com/v1/projects/${firebaseConfig.projectId}/databases/(default)/documents/${CLOUD_COLLECTION}/${CLOUD_DOC_ID}?key=${encodeURIComponent(firebaseConfig.apiKey)}`;

    // Real Accounts
    const ACCOUNTS = [
      { username: "admin",  password: "000", role: "admin", boothId: null,     label: "Admin" },
      { username: "booth1", password: "111", role: "booth", boothId: "booth1", label: "Booth 1" }
    ];

    const SESSION_STORAGE_KEY = "snapera_real_auth_session_v1";
    const DEVICE_STORAGE_KEY  = "snapera_real_device_booth1_v1";

    let db = null;
    let sdkSnapshotActive = false;
    let currentSession = null;
    let lastLocalWriteAt = 0;

    // Live Cloud State of Booth 1
    let booth1State = {
      id: "booth1",
      name: "Booth 1",
      username: "booth1",
      locked: true,
      online: false,
      updatedAt: 0,
      updatedBy: "system"
    };

    try {
      const savedDev = JSON.parse(localStorage.getItem(DEVICE_STORAGE_KEY) || "null");
      if (savedDev && typeof savedDev.locked === "boolean") {
        booth1State = { ...booth1State, ...savedDev };
      }
    } catch (_) {}

    const showToast = (msg) => {
      const t = document.getElementById("toast");
      t.textContent = msg;
      t.classList.remove("hidden");
      clearTimeout(window.__toastTimer);
      window.__toastTimer = setTimeout(() => t.classList.add("hidden"), 2800);
    };

    const setCloudIndicator = (mode) => {
      const pill = document.getElementById("cloudStatusPill");
      const badge = document.getElementById("frontCloudBadge");
      if (mode === "realtime") {
        pill.innerHTML = `<span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> <span class="text-emerald-600">Cloud Realtime Aktif</span>`;
        badge.className = "font-bold text-emerald-600";
        badge.textContent = "● Cloud Realtime Aktif";
      } else if (mode === "rest") {
        pill.innerHTML = `<span class="w-2 h-2 rounded-full bg-emerald-500"></span> <span class="text-emerald-600">Cloud Sync Aktif</span>`;
        badge.className = "font-bold text-emerald-600";
        badge.textContent = "● Cloud Sync Aktif";
      } else {
        pill.innerHTML = `<span class="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span> <span class="text-amber-600">Menghubungkan Cloud...</span>`;
        badge.className = "font-bold text-amber-600";
        badge.textContent = "● Menghubungkan Cloud...";
      }
    };

    // Parse Firestore REST document fields cleanly
    const parseRestDoc = (json) => {
      const f = json?.fields || {};
      return {
        id: f.id?.stringValue || "booth1",
        name: f.name?.stringValue || "Booth 1",
        username: f.username?.stringValue || "booth1",
        locked: typeof f.locked?.booleanValue === "boolean" ? f.locked.booleanValue : true,
        online: typeof f.online?.booleanValue === "boolean" ? f.online.booleanValue : false,
        updatedAt: Number(f.updatedAt?.integerValue || f.updatedAt?.doubleValue || 0),
        updatedBy: f.updatedBy?.stringValue || "cloud"
      };
    };

    // Write to Cloud via both Firestore REST API & SDK for guaranteed realtime delivery
    const persistBooth1Cloud = async (patch) => {
      const now = Date.now();
      lastLocalWriteAt = now;
      booth1State = {
        ...booth1State,
        ...patch,
        updatedAt: now,
        updatedBy: currentSession?.username || "system"
      };
      try {
        localStorage.setItem(DEVICE_STORAGE_KEY, JSON.stringify(booth1State));
      } catch (_) {}

      const restBody = {
        fields: {
          id: { stringValue: String(booth1State.id) },
          name: { stringValue: String(booth1State.name) },
          username: { stringValue: String(booth1State.username) },
          locked: { booleanValue: Boolean(booth1State.locked) },
          online: { booleanValue: Boolean(booth1State.online) },
          updatedAt: { integerValue: String(booth1State.updatedAt) },
          updatedBy: { stringValue: String(booth1State.updatedBy) }
        }
      };

      const tasks = [
        fetch(REST_DOC_URL, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(restBody)
        }).then((r) => {
          if (r.ok && !sdkSnapshotActive) setCloudIndicator("rest");
          return r.ok;
        }).catch(() => false)
      ];

      if (db) {
        tasks.push(
          setDoc(doc(db, CLOUD_COLLECTION, CLOUD_DOC_ID), booth1State, { merge: true })
            .then(() => true)
            .catch(() => false)
        );
      }
      await Promise.allSettled(tasks);
    };

    // Apply incoming cloud state & react immediately on Booth or Admin UI
    const applyIncomingCloudState = (incoming) => {
      if (!incoming || typeof incoming.locked !== "boolean") return;
      // Ignore stale snapshot older than our own recent write
      if (incoming.updatedAt && incoming.updatedAt < lastLocalWriteAt) return;

      const prevLocked = booth1State.locked;
      const prevOnline = booth1State.online;
      booth1State = { ...booth1State, ...incoming };
      try { localStorage.setItem(DEVICE_STORAGE_KEY, JSON.stringify(booth1State)); } catch (_) {}

      if (currentSession?.role === "booth") {
        renderFrontView();
        if (prevLocked !== booth1State.locked) {
          showToast(booth1State.locked
            ? "🔒 Admin mengunci kembali layar perangkat ini."
            : "🔓 Admin membuka kunci layar! Tombol Keluar kini aktif.");
        }
      } else if (currentSession?.role === "admin") {
        const adminVisible = !document.getElementById("viewAdminConsole").classList.contains("hidden");
        if (adminVisible) renderAdminConsole();
        if (prevOnline !== booth1State.online) {
          showToast(booth1State.online ? "● Booth 1 baru saja Online." : "○ Booth 1 keluar (Offline).");
        }
      }
    };

    // Pull latest state via Cloud REST API
    const pullCloudStateRest = async () => {
      try {
        const resp = await fetch(REST_DOC_URL, { cache: "no-store" });
        if (resp.status === 404) {
          // Seed initial cloud doc if not created yet
          await persistBooth1Cloud({ locked: true, online: currentSession?.role === "booth" });
          if (!sdkSnapshotActive) setCloudIndicator("rest");
          return;
        }
        if (!resp.ok) return;
        const json = await resp.json();
        if (!sdkSnapshotActive) setCloudIndicator("rest");
        applyIncomingCloudState(parseRestDoc(json));
      } catch (_) {}
    };

    const showView = (id) => {
      ["viewLogin", "viewKioskFront", "viewAdminConsole"].forEach(v => {
        const el = document.getElementById(v);
        el.classList.toggle("hidden", v !== id);
        if (v === id && el.tagName === "SECTION") el.classList.add("flex");
      });
    };

    const setFrontStage = (stage) => {
      const welcome = document.getElementById("frontStageWelcome");
      const trial = document.getElementById("frontStageTrial");
      welcome.classList.toggle("hidden", stage !== "welcome");
      trial.classList.toggle("hidden", stage !== "trial");
      if (stage === "trial") trial.classList.add("flex");
    };

    const renderFrontView = () => {
      if (!currentSession) return;
      const isAdmin = currentSession.role === "admin";
      const titleEl = document.getElementById("frontAccountTitle");
      const subEl = document.getElementById("frontAccountSub");
      const badge = document.getElementById("frontStatusBadge");
      const adminBtn = document.getElementById("btnOpenAdminConsole");
      const exitBtn = document.getElementById("btnFrontExit");
      const notice = document.getElementById("boothLockNotice");
      const desc = document.getElementById("frontWelcomeDesc");
      const footer = document.getElementById("frontSyncFooter");

      notice.classList.add("hidden");

      if (isAdmin) {
        titleEl.textContent = "Admin";
        subEl.textContent = "Akses Penuh • Uji Fitur Booth & Kendali Admin";
        badge.className = "px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-[11px] font-extrabold flex items-center gap-1.5";
        badge.innerHTML = `<i data-lucide="unlock" class="w-3.5 h-3.5"></i> Mode Admin`;
        adminBtn.classList.remove("hidden");
        adminBtn.classList.add("flex");
        exitBtn.className = "px-5 py-3 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold flex items-center gap-1.5 shadow cursor-pointer transition";
        desc.textContent = "Kamu login sebagai Admin. Mulai sesi untuk uji coba fitur booth, atau klik Panel Admin di kanan atas untuk mengendalikan kunci Booth 1 via Cloud.";
        footer.textContent = "Admin dapat memantau dan membuka/mengunci Booth 1 secara realtime via Cloud.";
      } else {
        titleEl.textContent = booth1State.name;
        subEl.textContent = "Mode Photobooth • Tanpa Akses Admin";
        adminBtn.classList.add("hidden");
        adminBtn.classList.remove("flex");
        desc.textContent = "Perangkat berjalan sebagai Photobooth. Menu Admin disembunyikan dan tombol keluar hanya aktif jika dibuka oleh Admin dari Cloud.";

        if (booth1State.locked) {
          badge.className = "px-3 py-1.5 rounded-full bg-rose-100 text-rose-700 text-[11px] font-extrabold flex items-center gap-1.5";
          badge.innerHTML = `<i data-lucide="lock" class="w-3.5 h-3.5"></i> Layar Terkunci`;
          exitBtn.className = "px-5 py-3 rounded-full bg-zinc-200 text-zinc-400 text-xs font-extrabold flex items-center gap-1.5 cursor-not-allowed transition";
          footer.textContent = "Terkunci penuh — menunggu perintah buka kunci realtime dari Admin.";
        } else {
          badge.className = "px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-[11px] font-extrabold flex items-center gap-1.5";
          badge.innerHTML = `<i data-lucide="unlock" class="w-3.5 h-3.5"></i> Kunci Dibuka Admin`;
          exitBtn.className = "px-5 py-3 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold flex items-center gap-1.5 shadow cursor-pointer transition";
          footer.textContent = "Kunci sudah dibuka oleh Admin via Cloud — tombol Keluar kini aktif.";
        }
      }
      lucide.createIcons();
    };

    const renderAdminConsole = () => {
      const wrap = document.getElementById("adminBoothList");
      const b = booth1State;
      const lastTime = b.updatedAt ? new Date(b.updatedAt).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit" }) : "-";
      wrap.innerHTML = `
        <div class="p-5 rounded-2xl bg-white border border-zinc-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
          <div class="flex items-start gap-3">
            <div class="w-11 h-11 rounded-2xl ${b.locked ? "bg-rose-50 text-rose-600" : "bg-emerald-50 text-emerald-600"} flex items-center justify-center shrink-0">
              <i data-lucide="${b.locked ? "lock" : "unlock"}" class="w-5 h-5"></i>
            </div>
            <div>
              <div class="flex items-center gap-2 flex-wrap">
                <span class="font-display font-extrabold text-base text-zinc-900">${b.name}</span>
                <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold ${b.online ? "bg-emerald-100 text-emerald-700" : "bg-zinc-100 text-zinc-500"}">
                  ${b.online ? "● Online" : "○ Offline"}
                </span>
                <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold ${b.locked ? "bg-rose-100 text-rose-700" : "bg-indigo-100 text-indigo-700"}">
                  ${b.locked ? "Terkunci" : "Terbuka"}
                </span>
              </div>
              <div class="text-xs text-zinc-500 font-medium mt-1">Akun: <code class="font-mono font-bold text-zinc-700">booth1</code> • Sinkron Cloud: ${lastTime}</div>
            </div>
          </div>
          <button type="button" id="btnToggleBooth1Lock" class="px-5 py-2.5 rounded-xl text-xs font-extrabold transition active:scale-95 shrink-0 ${
            b.locked ? "bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm" : "bg-[#4c35f5] hover:bg-[#3f29e0] text-white shadow-sm"
          }">
            ${b.locked ? "🔓 Buka Kunci Layar Booth 1" : "🔒 Kunci Kembali Booth 1"}
          </button>
        </div>
      `;
      document.getElementById("btnToggleBooth1Lock").addEventListener("click", async () => {
        const btn = document.getElementById("btnToggleBooth1Lock");
        btn.disabled = true;
        btn.textContent = "Menyinkronkan Cloud...";
        const nextLocked = !booth1State.locked;
        await persistBooth1Cloud({ locked: nextLocked });
        renderAdminConsole();
        showToast(nextLocked ? "Booth 1 berhasil DIKUNCI via Cloud." : "Kunci Booth 1 berhasil DIBUKA via Cloud!");
      });
      lucide.createIcons();
    };

    // Start Dual-Engine Cloud Realtime Sync (Firestore Long-Polling SDK + Cloud REST Realtime Poller)
    try {
      const app = initializeApp(firebaseConfig);
      db = initializeFirestore(app, {
        experimentalAutoDetectLongPolling: true,
        useFetchStreams: false
      });
      onSnapshot(doc(db, CLOUD_COLLECTION, CLOUD_DOC_ID), (snap) => {
        sdkSnapshotActive = true;
        setCloudIndicator("realtime");
        if (snap.exists()) {
          applyIncomingCloudState(snap.data());
        }
      }, (err) => {
        console.warn("SDK snapshot fallback to REST realtime:", err);
      });
    } catch (err) {
      console.warn("Firebase SDK init fallback to REST realtime:", err);
    }

    // Immediate Cloud REST sync + lightweight 2.5s realtime loop if SDK WebChannel is unavailable
    pullCloudStateRest();
    setInterval(() => {
      if (!sdkSnapshotActive) pullCloudStateRest();
    }, 2500);

    // Cross-tab instant sync alongside Cloud
    window.addEventListener("storage", (e) => {
      if (e.key === DEVICE_STORAGE_KEY && e.newValue) {
        try { applyIncomingCloudState(JSON.parse(e.newValue)); } catch (_) {}
      }
    });

    // Block right-click & escape shortcuts while Booth 1 is locked
    window.addEventListener("contextmenu", (e) => {
      if (currentSession?.role === "booth" && booth1State.locked) e.preventDefault();
    });
    window.addEventListener("keydown", (e) => {
      if (currentSession?.role === "booth" && booth1State.locked) {
        if (e.key === "Escape" || e.key === "F11" || (e.altKey && e.key === "ArrowLeft")) {
          e.preventDefault();
          document.getElementById("boothLockNotice").classList.remove("hidden");
        }
      }
    });

    // Password Visibility Toggle
    document.getElementById("btnTogglePass").addEventListener("click", () => {
      const inp = document.getElementById("inputPassword");
      const show = inp.type === "password";
      inp.type = show ? "text" : "password";
      document.getElementById("btnTogglePass").innerHTML = `<i data-lucide="${show ? "eye-off" : "eye"}" class="w-4 h-4"></i>`;
      lucide.createIcons();
    });

    // Real Login Submit (Auto-Redirect + Cloud Lock Sync)
    document.getElementById("loginForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const u = document.getElementById("inputUsername").value.trim().toLowerCase();
      const p = document.getElementById("inputPassword").value.trim();
      const errBox = document.getElementById("loginErrorBox");
      const errTxt = document.getElementById("loginErrorText");
      const acc = ACCOUNTS.find(a => a.username === u && a.password === p);
      if (!acc) {
        errTxt.textContent = "Username atau kata sandi salah. Silakan periksa kembali.";
        errBox.classList.remove("hidden");
        const card = document.getElementById("loginCard");
        card.classList.remove("shake"); void card.offsetWidth; card.classList.add("shake");
        return;
      }
      errBox.classList.add("hidden");
      currentSession = { username: acc.username, role: acc.role, boothId: acc.boothId, label: acc.label };
      try { localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(currentSession)); } catch (_) {}

      document.getElementById("inputUsername").value = "";
      document.getElementById("inputPassword").value = "";

      if (acc.role === "booth") {
        await persistBooth1Cloud({ locked: true, online: true });
        setFrontStage("welcome");
        renderFrontView();
        showView("viewKioskFront");
        showToast("Masuk sebagai Booth 1 — Layar otomatis terkunci di Cloud.");
      } else {
        await pullCloudStateRest();
        setFrontStage("welcome");
        renderFrontView();
        showView("viewKioskFront");
        showToast("Masuk sebagai Admin — Mulai dari layar depan dengan akses penuh.");
      }
    });

    // Front View Interactions
    document.getElementById("btnStartBoothTrial").addEventListener("click", () => setFrontStage("trial"));
    document.getElementById("btnBackToWelcome").addEventListener("click", () => setFrontStage("welcome"));
    document.getElementById("btnFinishTrial").addEventListener("click", () => {
      setFrontStage("welcome");
      showToast("Uji coba sesi foto selesai!");
    });

    document.querySelectorAll(".trial-frame-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const strip = document.getElementById("trialStripPreview");
        const cap = document.getElementById("trialStripCaption");
        strip.style.backgroundColor = btn.dataset.trialFrame;
        cap.style.color = btn.dataset.trialDark === "true" ? "#f4f4f5" : "#3f3f46";
      });
    });

    document.querySelectorAll(".trial-filter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const flt = btn.dataset.trialFilter;
        document.querySelectorAll(".trial-photo").forEach(el => { el.style.filter = flt; });
      });
    });

    document.getElementById("btnOpenAdminConsole").addEventListener("click", async () => {
      if (!currentSession || currentSession.role !== "admin") return;
      await pullCloudStateRest();
      renderAdminConsole();
      showView("viewAdminConsole");
    });

    document.getElementById("btnFrontExit").addEventListener("click", async () => {
      if (!currentSession) return;
      if (currentSession.role === "booth") {
        if (booth1State.locked) {
          document.getElementById("boothLockNotice").classList.remove("hidden");
          showToast("🔒 Akses ditolak! Buka kunci Booth 1 dari akun Admin terlebih dahulu.");
          return;
        }
        await persistBooth1Cloud({ online: false });
      }
      currentSession = null;
      try { localStorage.removeItem(SESSION_STORAGE_KEY); } catch (_) {}
      showView("viewLogin");
      showToast("Berhasil keluar ke halaman login.");
    });

    document.getElementById("btnAdminToFront").addEventListener("click", () => {
      setFrontStage("welcome");
      renderFrontView();
      showView("viewKioskFront");
    });

    document.getElementById("btnAdminLogout").addEventListener("click", () => {
      currentSession = null;
      try { localStorage.removeItem(SESSION_STORAGE_KEY); } catch (_) {}
      showView("viewLogin");
      showToast("Berhasil keluar dari akun Admin.");
    });

    // Restore persistent session on refresh
    try {
      const savedSession = JSON.parse(localStorage.getItem(SESSION_STORAGE_KEY) || "null");
      if (savedSession && (savedSession.role === "admin" || savedSession.role === "booth")) {
        currentSession = savedSession;
        setFrontStage("welcome");
        renderFrontView();
        showView("viewKioskFront");
      }
    } catch (_) {}

    lucide.createIcons();
