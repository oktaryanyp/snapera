let LAYOUTS = JSON.parse(JSON.stringify(DEFAULT_LAYOUTS));
const overlayImgCache = {};

const FILTERS = [
  { id: "none", name: "Asli", css: "none" },
  { id: "bw", name: "B&W Classic", css: "grayscale(100%) contrast(1.12)" },
  { id: "pink", name: "Soft Pink", css: "saturate(1.18) brightness(1.04) hue-rotate(-8deg)" },
  { id: "vintage", name: "Old Times", css: "sepia(0.35) contrast(1.06) brightness(0.98)" },
  { id: "warm", name: "Warm Sun", css: "sepia(0.2) saturate(1.3) brightness(1.05)" },
  { id: "cool", name: "Cool Cyan", css: "hue-rotate(14deg) saturate(1.1) brightness(1.03)" },
  { id: "dreamy", name: "Dreamy", css: "brightness(1.08) contrast(0.92) saturate(1.15)" },
  { id: "sepium", name: "Sepium", css: "sepia(0.65) contrast(1.08)" }
];

const BACKGROUNDS = [
  { id: "frameDefault", name: "Bawaan Frame", type: "theme", preview: "linear-gradient(135deg,#0024c3 0%,#a855f7 50%,#fde047 100%)", textCol: "#12121a" },
  { id: "white", name: "Pure White", type: "solid", value: "#ffffff", textCol: "#12121a" },
  { id: "pastelPink", name: "Pastel Blush", type: "solid", value: "#ffd6e7", textCol: "#591c37" },
  { id: "lavender", name: "Soft Lavender", type: "solid", value: "#e9d8fd", textCol: "#3c1e66" },
  { id: "cream", name: "Warm Cream", type: "solid", value: "#fff3d6", textCol: "#5c4014" },
  { id: "noir", name: "Midnight Noir", type: "solid", value: "#16161c", textCol: "#ffffff" },
  { id: "royalBlue", name: "Snapera Blue", type: "solid", value: "#0024c3", textCol: "#ffffff" },
  { id: "gradAura", name: "Aura Gradient", type: "gradient", colors: ["#ffc8dd", "#cdb4db", "#bde0fe"], textCol: "#2b1d3d" },
  { id: "gradSunset", name: "Peach Sunset", type: "gradient", colors: ["#ffcdb2", "#ffb4a2", "#e5989b"], textCol: "#4a1c24" },
  { id: "checker", name: "Y2K Checker", type: "checker", c1: "#fff0f6", c2: "#ffc2dc", textCol: "#4a1530" },
  { id: "polka", name: "Sky Polka", type: "polka", c1: "#e0f2fe", c2: "#93c5fd", textCol: "#1e3a8a" },
  { id: "hearts", name: "Mini Hearts", type: "hearts", c1: "#fff5f7", c2: "#f472b6", textCol: "#831843" }
];

const STICKERS = ["✨", "💖", "🎀", "⭐", "🕶️", "👑", "🍒", "🦋", "🌸", "💋", "🎞️", "🧸", "🌈", "🫶", "⚡"];
const TEXT_COLORS = ["#12121a", "#ffffff", "#0024c3", "#ec4899", "#7c3aed", "#f59e0b", "#0ea5e9", "#10b981"];

const state = {
  mode: "kiosk",
  screen: "welcome",
  isPureStandby: true,
  soundOn: true,
  admin: {
    brandName: "snapera",
    startBtnText: "Mulai",
    startBtnPos: "bottom-center",
    animatedLogo: true,
    customLogoUrl: null,
    customBgUrl: null,
    primaryColor: "#12121a",
    secondaryColor: "#ffffff",
    buttonColor: "#12121a",
    borderColor: "#12121a",
    paperStock: 48,
    paperThreshold: 10,
    totalRevenue: 207515000,
    totalTx: 6125,
    flowMode: "hybrid",
    facingModeDefault: "user",
    mirrorDefault: true,
    standbyTime: 10,
    paymentTime: 90,
    frameTime: 180,
    photoTimer: 300,
    initialCountdown: 3,
    editorTimer: 240,
    endScreenTime: 180,
    emailConfig: {
      provider: "share",
      webhookUrl: "",
      emailjsService: "",
      emailjsTemplate: "",
      emailjsPublicKey: ""
    },
    vouchers: [
      { code: "FREE", type: "free", value: 100 },
      { code: "DISKON10", type: "nominal", value: 10000 },
      { code: "PROMO20", type: "percent", value: 20 }
    ],
    transactions: [
      { id: "SNP-8941", time: "19:52", method: "QRIS", qty: 2, amount: 35000, status: "PAID" },
      { id: "SNP-8940", time: "19:38", method: "Voucher (PROMO20)", qty: 1, amount: 20000, status: "PAID" },
      { id: "SNP-8939", time: "19:15", method: "QRIS", qty: 1, amount: 25000, status: "PAID" },
      { id: "SNP-8938", time: "18:54", method: "Scan Ticket", qty: 1, amount: 0, status: "REDEEMED" }
    ],
    gallery: []
  },
  payment: {
    basePrice: 25000,
    extraPrintPrice: 10000,
    printQty: 1,
    voucherCode: null,
    discountAmount: 0,
    methodUsed: "QRIS",
    paid: false
  },
  selectedCategory: "Editorial Minimal",
  selectedLayoutId: "ed_moments2",
  camera: {
    stream: null,
    ready: false,
    facingMode: "user",
    mirror: true,
    isCapturing: false,
    activeSlotIdx: -1,
    countdownInterval: null,
    sessionToken: 0
  },
  capturedPhotos: [],
  editor: {
    activeWizTab: "photos",
    slotAssignments: [],
    slotTransforms: [],
    selectedType: "slot",
    selectedSlotIdx: 0,
    selectedOverlayId: null,
    filterId: "none",
    bgId: "frameDefault",
    showDateStamp: true,
    overlays: []
  },
  review: {
    activeTab: "photo",
    printInterval: null,
    pngDataUrl: null,
    pngBlob: null,
    gifDataUrl: null,
    gifBlob: null,
    gifObjectUrl: null,
    sheetDataUrl: null
  },
  timer: {
    interval: null,
    remaining: 0,
    standbyTick: null
  },
  builder: {
    mode: "list", // 'list' | 'editor'
    editingId: null,
    name: "Custom Frame Baru",
    category: "Custom Event",
    bgColor: "#0024c3",
    textColor: "#ffffff",
    footerText: "snapera",
    overlayDataUrl: null,
    overlayImg: null,
    printSecondary: false,
    selectedKind: "slot",
    selectedIdx: 0,
    selectedDecorIdx: -1,
    dragging: false,
    dragOffsetX: 0,
    dragOffsetY: 0,
    decorations: [],
    slots: [
      { x: 30, y: 58, w: 192, h: 250, shape: "round", r: 14 },
      { x: 238, y: 58, w: 192, h: 250, shape: "round", r: 14 },
      { x: 30, y: 326, w: 192, h: 250, shape: "round", r: 14 },
      { x: 238, y: 326, w: 192, h: 250, shape: "round", r: 14 }
    ]
  },
  kbTargetInput: null,
  dragging: { active: false, overlayId: null, offsetX: 0, offsetY: 0 }
};

let revenueChartInstance = null;

function savePersistentState() {
  try {
    const payload = {
      admin: {
        ...state.admin,
        gallery: [] // avoid quota overflow with large base64 galleries
      },
      payment: {
        basePrice: state.payment.basePrice,
        extraPrintPrice: state.payment.extraPrintPrice
      },
      layouts: LAYOUTS
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch (e) {}
}

function loadPersistentState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (parsed.admin) {
      Object.assign(state.admin, parsed.admin);
      if (parsed.admin.emailConfig) {
        Object.assign(state.admin.emailConfig, parsed.admin.emailConfig);
      }
    }
    if (parsed.payment) {
      if (typeof parsed.payment.basePrice === "number") state.payment.basePrice = parsed.payment.basePrice;
      if (typeof parsed.payment.extraPrintPrice === "number") state.payment.extraPrintPrice = parsed.payment.extraPrintPrice;
    }
    if (Array.isArray(parsed.layouts) && parsed.layouts.length > 0) {
      LAYOUTS = parsed.layouts;
    }
  } catch (e) {}
}

/* ================================================================
   2. WEB AUDIO SYNTHESIZED SFX (UI, SHUTTER & LOGO RIBBON)
   ================================================================ */
let audioCtx = null;
let logoNoiseBuf = null;

function getAudioCtx() {
  if (!state.soundOn) return null;
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  if (audioCtx && audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
  return audioCtx;
}

function playTone(freq, dur = 0.08, type = "sine", vol = 0.1) {
  const ctx = getAudioCtx();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime);
  gain.gain.setValueAtTime(vol, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + dur);
}

function playShutterSound() {
  const ctx = getAudioCtx();
  if (!ctx) return;
  const bufferSize = Math.floor(ctx.sampleRate * 0.11);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
  }
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.22, ctx.currentTime);
  noise.connect(gain);
  gain.connect(ctx.destination);
  noise.start();
}

function playSuccessChime() {
  playTone(523.25, 0.11, "triangle", 0.11);
  setTimeout(() => playTone(659.25, 0.11, "triangle", 0.11), 90);
  setTimeout(() => playTone(783.99, 0.22, "triangle", 0.12), 180);
}

function playLogoWhoosh(dir = "in") {
  const ctx = getAudioCtx();
  if (!ctx || ctx.state !== "running") return;
  if (!logoNoiseBuf) {
    const sr = ctx.sampleRate;
    logoNoiseBuf = ctx.createBuffer(1, sr * 4, sr);
    const d = logoNoiseBuf.getChannelData(0);
    let b0 = 0, b1 = 0;
    for (let i = 0; i < d.length; i++) {
      const w = Math.random() * 2 - 1;
      b0 = 0.995 * b0 + w * 0.03;
      b1 = 0.975 * b1 + w * 0.04;
      d[i] = (b0 + b1) * 1.2;
    }
  }
  const now = ctx.currentTime;
  const src = ctx.createBufferSource();
  src.buffer = logoNoiseBuf;
  const flt = ctx.createBiquadFilter();
  flt.type = "bandpass";
  flt.Q.value = 2.5;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, now);
  if (dir === "in") {
    flt.frequency.setValueAtTime(260, now);
    flt.frequency.exponentialRampToValueAtTime(1150, now + 3.2);
    g.gain.linearRampToValueAtTime(0.045, now + 1.1);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 3.8);
  } else {
    flt.frequency.setValueAtTime(1000, now);
    flt.frequency.exponentialRampToValueAtTime(220, now + 3.4);
    g.gain.linearRampToValueAtTime(0.04, now + 0.8);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 3.5);
  }
  src.connect(flt); flt.connect(g); g.connect(ctx.destination);
  src.start(now); src.stop(now + 3.9);
}

/* ================================================================
   3. SILKY SNAPERA LOOPING SVG RIBBON ANIMATION (WELCOME SCREEN)
   ================================================================ */
const standbySvgAnim = {
  rafId: null, elapsed: 0, lastTs: null, lastPhase: -1,
  totalLen: 0, lLeft: 0, lWord: 0,
  baseD: null, baseBody: null, origLen: 0, resizeBound: false
};

function syncStandbySvgBounds() {
  const path = document.getElementById("snaperaStandbyPath");
  if (!path) return;
  if (!standbySvgAnim.baseD) {
    standbySvgAnim.baseD = path.getAttribute("d");
    standbySvgAnim.baseBody = standbySvgAnim.baseD.replace(/^M\s*-40\.0\s+149\.0\s*/, "");
    standbySvgAnim.origLen = path.getTotalLength();
  }
  const svg = path.ownerSVGElement;
  const rect = svg ? svg.getBoundingClientRect() : null;
  let xLeft = -1400;
  let xRight = 2744;
  if (rect && rect.width > 10) {
    const pxPerUnit = rect.width / 1344;
    const leftUnits = Math.ceil(Math.max(40, rect.left / pxPerUnit + 60));
    const rightPx = Math.max(0, window.innerWidth - rect.right);
    const rightUnits = Math.ceil(Math.max(40, rightPx / pxPerUnit + 60));
    xLeft = -leftUnits;
    xRight = 1344 + rightUnits;
  }
  const fullD = `M ${xLeft.toFixed(1)} 149.0 L -40.0 149.0 ${standbySvgAnim.baseBody} C 1398.0 151.4 1412.0 151.0 1430.0 151.0 L ${xRight.toFixed(1)} 151.0`;
  path.setAttribute("d", fullD);

  const extraLeft = Math.max(0, -40 - xLeft);
  standbySvgAnim.totalLen = path.getTotalLength();
  standbySvgAnim.lLeft = extraLeft + standbySvgAnim.origLen * 0.044781;
  standbySvgAnim.lWord = standbySvgAnim.origLen * 0.911370;
  path.style.strokeDasharray = `${standbySvgAnim.lWord} ${standbySvgAnim.totalLen + 400}`;
}

function startStandbySvgAnim() {
  const path = document.getElementById("snaperaStandbyPath");
  if (!path) return;
  syncStandbySvgBounds();
  if (!standbySvgAnim.resizeBound) {
    standbySvgAnim.resizeBound = true;
    window.addEventListener("resize", () => {
      if (state.mode === "kiosk" && state.screen === "welcome") {
        syncStandbySvgBounds();
      }
    });
  }
  stopStandbySvgAnim();
  standbySvgAnim.lastTs = null;

  const DURATION = 13500;
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  const frame = (ts) => {
    if (state.mode !== "kiosk" || state.screen !== "welcome" || !state.admin.animatedLogo || state.admin.customLogoUrl) {
      standbySvgAnim.rafId = null;
      return;
    }
    if (standbySvgAnim.lastTs === null) standbySvgAnim.lastTs = ts;
    const dt = Math.min(100, ts - standbySvgAnim.lastTs);
    standbySvgAnim.lastTs = ts;
    standbySvgAnim.elapsed = (standbySvgAnim.elapsed + dt) % DURATION;

    const t = standbySvgAnim.elapsed;
    const { totalLen, lLeft, lWord } = standbySvgAnim;
    let offset = lWord;
    let phase = 0;

    if (t < 500) {
      offset = lWord; phase = 0;
    } else if (t < 5300) {
      const p = ease((t - 500) / 4800);
      offset = lWord - (lWord + lLeft) * p;
      phase = 1;
    } else if (t < 8400) {
      offset = -lLeft; phase = 2;
    } else if (t < 12900) {
      const p = ease((t - 8400) / 4500);
      offset = -lLeft - (totalLen - lLeft) * p;
      phase = 3;
    } else {
      offset = -totalLen; phase = 4;
    }

    if (phase !== standbySvgAnim.lastPhase) {
      if (phase === 1) playLogoWhoosh("in");
      else if (phase === 2) playTone(783.99, 0.35, "sine", 0.035);
      else if (phase === 3) playLogoWhoosh("out");
      standbySvgAnim.lastPhase = phase;
    }

    path.style.strokeDashoffset = `${offset}`;
    standbySvgAnim.rafId = requestAnimationFrame(frame);
  };
  standbySvgAnim.rafId = requestAnimationFrame(frame);
}

function stopStandbySvgAnim() {
  if (standbySvgAnim.rafId) {
    cancelAnimationFrame(standbySvgAnim.rafId);
    standbySvgAnim.rafId = null;
  }
}

/* ================================================================
   4. REAL BINARY GIF89a ENCODER (PURE JS — REAL .GIF FILE!)
   ================================================================ */
function encodeGif89a(canvases, delayCs = 65) {
  if (!canvases || !canvases.length) return null;
  const w = canvases[0].width;
  const h = canvases[0].height;
  const bytes = [];

  const pushStr = (s) => { for (let i = 0; i < s.length; i++) bytes.push(s.charCodeAt(i)); };
  const pushU16 = (v) => { bytes.push(v & 0xff, (v >> 8) & 0xff); };

  // Build uniform 6x6x6 RGB cube (216 colors) + 40 grays = 256-color Global Color Table
  const palette = new Uint8Array(256 * 3);
  let pi = 0;
  for (let r = 0; r < 6; r++) {
    for (let g = 0; g < 6; g++) {
      for (let b = 0; b < 6; b++) {
        palette[pi++] = Math.round(r * 51);
        palette[pi++] = Math.round(g * 51);
        palette[pi++] = Math.round(b * 51);
      }
    }
  }
  for (let k = 0; k < 40; k++) {
    const v = Math.round((k / 39) * 255);
    palette[pi++] = v; palette[pi++] = v; palette[pi++] = v;
  }

  // Header + Logical Screen Descriptor
  pushStr("GIF89a");
  pushU16(w); pushU16(h);
  bytes.push(0xf7, 0x00, 0x00); // GCT flag=1, color res=7, sort=0, size=7 (256 colors)
  for (let i = 0; i < palette.length; i++) bytes.push(palette[i]);

  // NETSCAPE2.0 Infinite Loop Extension
  bytes.push(0x21, 0xff, 0x0b);
  pushStr("NETSCAPE2.0");
  bytes.push(0x03, 0x01, 0x00, 0x00, 0x00);

  // LZW encoder for 8-bit indexed pixel array
  const writeLZW = (indices) => {
    const minCodeSize = 8;
    bytes.push(minCodeSize);
    const clearCode = 256;
    const eoiCode = 257;
    let codeSize = 9;
    let nextCode = 258;
    let dict = new Map();

    const sub = [];
    let bitBuf = 0, bitCnt = 0;
    const emit = (code) => {
      bitBuf |= (code << bitCnt);
      bitCnt += codeSize;
      while (bitCnt >= 8) {
        sub.push(bitBuf & 0xff);
        bitBuf >>= 8;
        bitCnt -= 8;
        if (sub.length === 255) {
          bytes.push(255);
          for (let i = 0; i < 255; i++) bytes.push(sub[i]);
          sub.length = 0;
        }
      }
    };

    emit(clearCode);
    let prefix = indices[0];
    for (let i = 1; i < indices.length; i++) {
      const k = indices[i];
      const key = (prefix << 8) | k;
      const found = dict.get(key);
      if (found !== undefined) {
        prefix = found;
      } else {
        emit(prefix);
        if (nextCode < 4096) {
          dict.set(key, nextCode++);
          if (nextCode > (1 << codeSize) && codeSize < 12) codeSize++;
        } else {
          emit(clearCode);
          dict = new Map();
          codeSize = 9;
          nextCode = 258;
        }
        prefix = k;
      }
    }
    emit(prefix);
    emit(eoiCode);
    if (bitCnt > 0) sub.push(bitBuf & 0xff);
    if (sub.length > 0) {
      bytes.push(sub.length);
      for (let i = 0; i < sub.length; i++) bytes.push(sub[i]);
    }
    bytes.push(0x00); // Block terminator
  };

  // Encode each canvas frame
  for (const cvs of canvases) {
    const ctx = cvs.getContext("2d", { willReadFrequently: true });
    const imgData = ctx.getImageData(0, 0, w, h).data;
    const indices = new Uint8Array(w * h);
    for (let i = 0, p = 0; i < imgData.length; i += 4, p++) {
      const r = imgData[i], g = imgData[i + 1], b = imgData[i + 2];
      if (Math.abs(r - g) < 8 && Math.abs(g - b) < 8) {
        indices[p] = 216 + Math.min(39, Math.round((r / 255) * 39));
      } else {
        const ri = Math.round(r / 51);
        const gi = Math.round(g / 51);
        const bi = Math.round(b / 51);
        indices[p] = ri * 36 + gi * 6 + bi;
      }
    }
    // Graphic Control Extension
    bytes.push(0x21, 0xf9, 0x04, 0x04);
    pushU16(delayCs);
    bytes.push(0x00, 0x00);
    // Image Descriptor
    bytes.push(0x2c);
    pushU16(0); pushU16(0); pushU16(w); pushU16(h);
    bytes.push(0x00);
    writeLZW(indices);
  }

  bytes.push(0x3b); // GIF Trailer
  return new Blob([new Uint8Array(bytes)], { type: "image/gif" });
}

function blobToDataUrl(blob) {
  return new Promise((resolve) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.readAsDataURL(blob);
  });
}

function triggerRealDownload(blobOrUrl, filename) {
  const a = document.createElement("a");
  let objUrl = null;
  if (blobOrUrl instanceof Blob) {
    objUrl = URL.createObjectURL(blobOrUrl);
    a.href = objUrl;
  } else {
    a.href = blobOrUrl;
  }
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  if (objUrl) setTimeout(() => URL.revokeObjectURL(objUrl), 4000);
}

/* ================================================================
   5. HELPERS & TOAST
   ================================================================ */
function formatRp(num) {
  return "Rp " + Math.max(0, Math.round(num)).toLocaleString("id-ID");
}

function getActiveLayouts() {
  const active = LAYOUTS.filter(l => l.enabled !== false);
  return active.length ? active : [LAYOUTS[0]];
}

function getCurrentLayout() {
  return LAYOUTS.find(l => l.id === state.selectedLayoutId) || getActiveLayouts()[0];
}

function getRequiredShotCount() {
  const layout = getCurrentLayout();
  if (layout.isTwin) return 3;
  return layout.slots.length;
}

function showToast(msg, type = "info") {
  const container = document.getElementById("toastContainer");
  const el = document.createElement("div");
  const colors = {
    info: "bg-[#12121a] text-white",
    success: "bg-emerald-600 text-white",
    warn: "bg-amber-500 text-zinc-950",
    error: "bg-rose-600 text-white"
  };
  el.className = `px-4 py-2.5 rounded-full text-xs font-extrabold shadow-xl ${colors[type] || colors.info} animate-[springEnter_0.22s_ease]`;
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3000);
}

function loadImageObj(src) {
  return new Promise((resolve) => {
    if (!src) return resolve(null);
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function openModal(id) { const el = document.getElementById(id); if (el) el.classList.remove("hidden"); }
function closeModal(id) { const el = document.getElementById(id); if (el) el.classList.add("hidden"); }

/* ================================================================
   6. MODE SWITCHING (KIOSK <-> FULL ADMIN SUITE)
   ================================================================ */
function switchAppMode(targetMode) {
  clearAllTimers();
  closeVirtualKeyboard();
  state.mode = targetMode;

  const kioskEl = document.getElementById("kioskAppWrapper");
  const adminEl = document.getElementById("adminAppWrapper");

  if (targetMode === "admin") {
    stopStandbySvgAnim();
    stopWebcam();
    kioskEl.classList.add("hidden");
    adminEl.classList.remove("hidden");
    adminEl.classList.add("flex");
    setAdminPage("dashboard");
  } else {
    adminEl.classList.add("hidden");
    adminEl.classList.remove("flex");
    kioskEl.classList.remove("hidden");
    applyBrandingToUI();
    setScreen("welcome", { postSession: false });
  }
}

function applyBrandingToUI() {
  const root = document.documentElement;
  root.style.setProperty("--brand-primary", state.admin.primaryColor);
  root.style.setProperty("--brand-secondary", state.admin.secondaryColor);
  root.style.setProperty("--brand-btn", state.admin.buttonColor);
  root.style.setProperty("--brand-border", state.admin.borderColor);

  const bName = state.admin.brandName || "snapera";
  document.getElementById("standbyBrandWordmark").textContent = bName;
  document.getElementById("headerBrandTitle").textContent = bName;
  document.getElementById("adminSidebarBrand").textContent = bName;
  document.getElementById("btnStartText").textContent = state.admin.startBtnText || "Mulai";

  // Logo mode: Custom Uploaded Logo > Animated Silky SVG > Static Wordmark
  const logoImg = document.getElementById("standbyLogoImg");
  const svgWrap = document.getElementById("standbyAnimatedSvgWrap");
  const wordmark = document.getElementById("standbyBrandWordmark");

  if (state.admin.customLogoUrl) {
    logoImg.src = state.admin.customLogoUrl;
    logoImg.classList.remove("hidden");
    svgWrap.classList.add("hidden");
    wordmark.classList.add("hidden");
    stopStandbySvgAnim();
  } else if (state.admin.animatedLogo && bName.toLowerCase() === "snapera") {
    logoImg.classList.add("hidden");
    svgWrap.classList.remove("hidden");
    wordmark.classList.add("hidden");
    if (state.mode === "kiosk" && state.screen === "welcome") startStandbySvgAnim();
  } else {
    logoImg.classList.add("hidden");
    svgWrap.classList.add("hidden");
    wordmark.classList.remove("hidden");
    stopStandbySvgAnim();
  }

  // Custom Background vs Living Grainy Aura
  const aura = document.querySelector(".aura-backdrop");
  if (state.admin.customBgUrl) {
    aura.style.backgroundImage = `url(${state.admin.customBgUrl})`;
    aura.style.backgroundSize = "cover";
    aura.style.backgroundPosition = "center";
    aura.style.animation = "none";
  } else {
    aura.style.backgroundImage = "";
    aura.style.backgroundSize = "";
    aura.style.backgroundPosition = "";
    aura.style.animation = "";
  }

  const posMap = {
    "top-left": "items-start justify-start",
    "top-center": "items-start justify-center",
    "top-right": "items-start justify-end",
    "center-left": "items-center justify-start",
    "center": "items-center justify-center",
    "center-right": "items-center justify-end",
    "bottom-left": "items-end justify-start",
    "bottom-center": "items-end justify-center",
    "bottom-right": "items-end justify-end"
  };
  const zone = document.getElementById("startButtonZone");
  zone.className = `absolute inset-0 p-4 sm:p-8 flex pointer-events-none z-20 ${posMap[state.admin.startBtnPos] || posMap["bottom-center"]}`;
}

/* ================================================================
   7. KIOSK STATE MACHINE & WATCHDOG TIMER
   ================================================================ */
function clearAllTimers() {
  if (state.timer.interval) { clearInterval(state.timer.interval); state.timer.interval = null; }
  if (state.timer.standbyTick) { clearInterval(state.timer.standbyTick); state.timer.standbyTick = null; }
  if (state.review.printInterval) { clearInterval(state.review.printInterval); state.review.printInterval = null; }
  cancelCaptureCountdown();
}

function setPureStandbyVisual(pure) {
  state.isPureStandby = pure;
  const notice = document.getElementById("standbyNoticePill");
  const sub = document.getElementById("welcomeSubtagline");
  const headerBrand = document.getElementById("headerBrand");
  const soundBtn = document.getElementById("btnToggleSound");

  if (pure) {
    notice.classList.add("standby-hidden");
    sub.classList.add("standby-hidden");
    headerBrand.classList.add("opacity-0", "pointer-events-none");
    soundBtn.classList.add("opacity-0", "pointer-events-none");
  } else {
    notice.classList.remove("standby-hidden");
    sub.classList.remove("standby-hidden");
    headerBrand.classList.remove("opacity-0", "pointer-events-none");
    soundBtn.classList.remove("opacity-0", "pointer-events-none");
  }
}

function startWatchdogTimer(seconds, onExpire) {
  if (state.timer.interval) clearInterval(state.timer.interval);
  state.timer.remaining = seconds;
  const pill = document.getElementById("timerPill");
  const text = document.getElementById("timerText");
  const layoutBadge = document.getElementById("layoutTimerHighlight");
  const layoutVal = document.getElementById("layoutTimerValue");
  pill.classList.remove("hidden", "timer-warn", "timer-danger");
  pill.classList.add("flex", "timer-active-glow");

  const updateDisplay = () => {
    const m = Math.floor(state.timer.remaining / 60);
    const s = state.timer.remaining % 60;
    const formatted = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    text.textContent = formatted;
    if (layoutVal) layoutVal.textContent = formatted;

    const targets = layoutBadge ? [pill, layoutBadge] : [pill];
    targets.forEach(el => {
      el.classList.remove("timer-active-glow", "timer-warn", "timer-danger");
      if (state.timer.remaining <= 10) el.classList.add("timer-danger");
      else if (state.timer.remaining <= 30) el.classList.add("timer-warn");
      else el.classList.add("timer-active-glow");
    });
  };

  updateDisplay();
  state.timer.interval = setInterval(() => {
    state.timer.remaining--;
    updateDisplay();
    if (state.timer.remaining <= 0) {
      clearInterval(state.timer.interval);
      state.timer.interval = null;
      onExpire();
    }
  }, 1000);
}

function setScreen(target, opts = {}) {
  clearAllTimers();
  closeVirtualKeyboard();
  if (state.screen === "capture" && target !== "capture") stopWebcam();
  if (state.screen === "welcome" && target !== "welcome") stopStandbySvgAnim();
  state.screen = target;

  document.querySelectorAll(".screen-view").forEach(s => s.classList.remove("active"));
  const activeEl = document.getElementById(`screen-${target}`);
  if (activeEl) activeEl.classList.add("active");

  const btnBack = document.getElementById("btnGlobalBack");
  const stepper = document.getElementById("progressStepper");
  const mobileBadge = document.getElementById("mobileStepBadge");
  const timerPill = document.getElementById("timerPill");
  const adminLock = document.getElementById("btnAdminLock");
  const headerBrand = document.getElementById("headerBrand");
  const soundBtn = document.getElementById("btnToggleSound");

  if (target === "welcome") {
    btnBack.classList.add("hidden");
    stepper.classList.add("hidden");
    stepper.classList.remove("md:flex");
    mobileBadge.classList.add("hidden");
    mobileBadge.classList.remove("flex");
    timerPill.classList.add("hidden");
    timerPill.classList.remove("flex");
    adminLock.classList.remove("hidden");

    if (opts.postSession) {
      setPureStandbyVisual(false);
      let left = state.admin.standbyTime;
      document.getElementById("standbyCountdownLabel").textContent = `Terima kasih! Layar masuk mode standby kosong dalam ${left} detik...`;
      state.timer.standbyTick = setInterval(() => {
        left--;
        if (left > 0) {
          document.getElementById("standbyCountdownLabel").textContent = `Terima kasih! Layar masuk mode standby kosong dalam ${left} detik...`;
        } else {
          clearInterval(state.timer.standbyTick);
          state.timer.standbyTick = null;
          setPureStandbyVisual(true);
        }
      }, 1000);
    } else {
      setPureStandbyVisual(true);
    }
    applyBrandingToUI();
  } else {
    headerBrand.classList.remove("opacity-0", "pointer-events-none");
    soundBtn.classList.remove("opacity-0", "pointer-events-none");
    adminLock.classList.add("hidden");
    stepper.classList.add("hidden", "md:flex");
    mobileBadge.classList.remove("hidden");
    mobileBadge.classList.add("flex", "md:hidden");
    if (target === "paywall" || target === "layout" || target === "editor") {
      btnBack.classList.remove("hidden");
    } else {
      btnBack.classList.add("hidden");
    }
  }

  const order = ["paywall", "layout", "capture", "editor", "review"];
  const labels = ["Bayar", "Layout", "Foto", "Edit", "Cetak"];
  const idx = order.indexOf(target);
  if (idx >= 0) {
    document.getElementById("mobileStepText").textContent = `Langkah ${idx + 1}/5 • ${labels[idx]}`;
  }
  document.querySelectorAll(".step-pill").forEach((el, i) => {
    el.className = "step-pill text-xs font-bold px-3 py-1 rounded-full transition whitespace-nowrap";
    if (i === idx) el.classList.add("bg-[#12121a]", "text-white", "shadow-sm");
    else if (i < idx) el.classList.add("text-emerald-700", "bg-emerald-100/70");
    else el.classList.add("text-zinc-400");
  });

  if (target === "paywall") {
    showPaywallSub("method");
    updatePaywallSummary();
    startWatchdogTimer(state.admin.paymentTime, () => {
      showToast("Waktu pembayaran habis, kembali ke layar awal.", "warn");
      resetAndGoWelcome(false);
    });
  } else if (target === "layout") {
    renderLayoutPicker();
    startWatchdogTimer(state.admin.frameTime, () => {
      showToast("Melanjutkan otomatis dengan layout terpilih.", "info");
      setScreen("capture");
    });
  } else if (target === "capture") {
    initCaptureScreen();
    startWatchdogTimer(state.admin.photoTimer, () => {
      showToast("Waktu sesi foto habis.", "warn");
      if (state.capturedPhotos.some(Boolean)) {
        prepareDefaultEditorStateAndGo(state.admin.flowMode === "express" ? "review" : "editor");
      } else {
        resetAndGoWelcome(false);
      }
    });
  } else if (target === "editor") {
    initEditorScreen();
    startWatchdogTimer(state.admin.editorTimer, () => {
      showToast("Waktu editing selesai — melanjutkan ke Review & Cetak!", "info");
      setScreen("review");
    });
  } else if (target === "review") {
    initReviewScreen();
    startWatchdogTimer(state.admin.endScreenTime, () => {
      showToast("Sesi selesai. Data foto telah dihapus otomatis.", "info");
      resetAndGoWelcome(true);
    });
  }
}

function resetAndGoWelcome(postSession = true) {
  stopWebcam();
  if (state.review.gifObjectUrl) {
    URL.revokeObjectURL(state.review.gifObjectUrl);
    state.review.gifObjectUrl = null;
  }
  state.payment.printQty = 1;
  state.payment.voucherCode = null;
  state.payment.discountAmount = 0;
  state.payment.paid = false;
  state.capturedPhotos = [];
  state.editor.overlays = [];
  state.editor.filterId = "none";
  state.editor.selectedOverlayId = null;
  state.editor.selectedType = "slot";
  state.editor.selectedSlotIdx = 0;
  setScreen("welcome", { postSession });
}

/* ================================================================
   8. PAYWALL, VOUCHER & PROCEDURAL QRIS
   ================================================================ */
function calcTotalPrice() {
  const base = state.payment.basePrice + (state.payment.printQty - 1) * state.payment.extraPrintPrice;
  return Math.max(0, base - state.payment.discountAmount);
}

function updatePaywallSummary() {
  document.getElementById("printQtyDisplay").textContent = state.payment.printQty;
  document.getElementById("paywallPriceHint").textContent =
    `Harga dasar ${formatRp(state.payment.basePrice)} • Tambahan +${formatRp(state.payment.extraPrintPrice)} / lembar`;
  const total = calcTotalPrice();
  document.getElementById("paywallTotalPrice").textContent = formatRp(total);
  document.getElementById("qrisAmountDisplay").textContent = formatRp(total);

  const note = document.getElementById("paywallDiscountNote");
  if (state.payment.voucherCode && state.payment.discountAmount > 0) {
    note.textContent = `Voucher ${state.payment.voucherCode}: -${formatRp(state.payment.discountAmount)}`;
    note.classList.remove("hidden");
  } else {
    note.classList.add("hidden");
  }
}

function showPaywallSub(sub) {
  document.getElementById("paywallMethodView").classList.toggle("hidden", sub !== "method");
  document.getElementById("paywallQrisView").classList.toggle("hidden", sub !== "qris");
  document.getElementById("paywallTicketView").classList.toggle("hidden", sub !== "ticket");
  if (sub === "qris") {
    drawProceduralQR("qrisCanvas", "QRIS-SNAPERA-" + calcTotalPrice() + "-" + Date.now());
  }
}

function drawProceduralQR(canvasId, seedStr) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const size = canvas.width;
  const cells = 21;
  const cell = Math.floor(size / (cells + 2));
  const pad = Math.floor((size - cells * cell) / 2);

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, size, size);

  let h = 2166136261;
  for (let i = 0; i < seedStr.length; i++) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }

  const drawFinder = (gx, gy) => {
    ctx.fillStyle = "#12121a";
    ctx.fillRect(pad + gx * cell, pad + gy * cell, 7 * cell, 7 * cell);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(pad + (gx + 1) * cell, pad + (gy + 1) * cell, 5 * cell, 5 * cell);
    ctx.fillStyle = "#12121a";
    ctx.fillRect(pad + (gx + 2) * cell, pad + (gy + 2) * cell, 3 * cell, 3 * cell);
  };
  drawFinder(0, 0);
  drawFinder(cells - 7, 0);
  drawFinder(0, cells - 7);

  ctx.fillStyle = "#12121a";
  for (let y = 0; y < cells; y++) {
    for (let x = 0; x < cells; x++) {
      const inFinder = (x < 8 && y < 8) || (x >= cells - 8 && y < 8) || (x < 8 && y >= cells - 8);
      if (inFinder) continue;
      h ^= (x * 37 + y * 91);
      h = Math.imul(h, 16777619);
      if ((h >>> 0) % 2 === 0) ctx.fillRect(pad + x * cell, pad + y * cell, cell, cell);
    }
  }
}

function completePayment(label, methodName = "QRIS") {
  playSuccessChime();
  state.payment.paid = true;
  state.payment.methodUsed = methodName;
  const amt = calcTotalPrice();
  state.admin.totalRevenue += amt;
  state.admin.totalTx += 1;
  const now = new Date();
  const timeStr = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  state.admin.transactions.unshift({
    id: "SNP-" + (8942 + state.admin.transactions.length),
    time: timeStr,
    method: methodName,
    qty: state.payment.printQty,
    amount: amt,
    status: amt === 0 ? "REDEEMED" : "PAID"
  });
  savePersistentState();
  showToast(label, "success");
  setScreen("layout");
}

/* ================================================================
   9. LAYOUT PICKER (ONLY ENABLED TEMPLATES)
   ================================================================ */
function renderLayoutPicker() {
  const activeList = getActiveLayouts();
  if (!activeList.some(l => l.id === state.selectedLayoutId)) {
    state.selectedLayoutId = activeList[0].id;
    state.selectedCategory = activeList[0].category;
  }
  const categories = [...new Set(activeList.map(l => l.category))];
  if (!categories.includes(state.selectedCategory)) state.selectedCategory = categories[0];

  const catEl = document.getElementById("layoutCategoryList");
  catEl.innerHTML = "";
  categories.forEach(cat => {
    const isActive = state.selectedCategory === cat;
    const sample = activeList.find(l => l.category === cat);
    const btn = document.createElement("button");
    btn.className = `p-3.5 rounded-2xl text-left flex items-center justify-between transition ${
      isActive ? "bg-[#12121a] text-white shadow-md" : "bg-white/75 hover:bg-white text-zinc-800 border border-white"
    }`;
    btn.innerHTML = `
      <div>
        <div class="font-display font-bold text-sm">${cat}</div>
        <div class="text-[11px] ${isActive ? "text-emerald-300" : "text-emerald-600"} font-semibold">Gratis • Semua Frame</div>
      </div>
      ${isActive ? '<span class="w-5 h-5 rounded-full bg-emerald-400 text-zinc-950 flex items-center justify-center text-[11px] font-black">✓</span>' : ''}
    `;
    btn.addEventListener("click", () => {
      playTone(440, 0.05);
      state.selectedCategory = cat;
      const first = activeList.find(l => l.category === cat);
      if (first) state.selectedLayoutId = first.id;
      renderLayoutPicker();
    });
    catEl.appendChild(btn);
  });

  const filtered = activeList.filter(l => l.category === state.selectedCategory);
  const gridEl = document.getElementById("layoutGridList");
  gridEl.innerHTML = "";
  document.getElementById("activeCategorySubtitle").textContent = state.selectedCategory;

  filtered.forEach(layout => {
    const isSel = state.selectedLayoutId === layout.id;
    const card = document.createElement("button");
    card.className = `p-3 rounded-2xl border-2 flex flex-col items-center gap-2 transition ${
      isSel ? "border-[#12121a] bg-white shadow-lg scale-[1.01]" : "border-transparent bg-white/70 hover:bg-white"
    }`;
    const miniCanvas = document.createElement("canvas");
    miniCanvas.width = 150;
    miniCanvas.height = 400;
    miniCanvas.className = "h-44 w-auto rounded-none shadow-sm ring-1 ring-black/10 bg-white";
    drawLayoutSchematic(miniCanvas, layout);

    const label = document.createElement("div");
    label.className = "text-center";
    label.innerHTML = `<div class="font-display font-bold text-xs text-zinc-900">${layout.name}</div><div class="text-[10px] text-zinc-500">${layout.isTwin ? "3 Pose Ganda" : layout.slots.length + " Pose"}</div>`;

    card.appendChild(miniCanvas);
    card.appendChild(label);
    card.addEventListener("click", () => {
      playTone(520, 0.05);
      state.selectedLayoutId = layout.id;
      renderLayoutPicker();
    });
    gridEl.appendChild(card);
  });

  const current = getCurrentLayout();
  document.getElementById("layoutSlotCountBadge").textContent = `${getRequiredShotCount()} Pose`;
  document.getElementById("layoutPreviewMeta").innerHTML = `
    <div class="font-display font-extrabold text-base text-zinc-900">${current.name}</div>
    <div class="text-xs text-zinc-500 font-medium">${current.desc}</div>
  `;
  drawLayoutSchematic(document.getElementById("layoutPreviewCanvas"), current);
}

function clipSlotShape(ctx, slot, sx = 1, sy = 1) {
  const x = slot.x * sx, y = slot.y * sy, w = slot.w * sx, h = slot.h * sy;
  ctx.beginPath();
  if (slot.shape === "circle") {
    const rad = Math.min(w, h) / 2;
    ctx.arc(x + w / 2, y + h / 2, rad, 0, Math.PI * 2);
  } else if (slot.shape === "scallop") {
    const cx = x + w / 2, cy = y + h / 2;
    const baseR = Math.min(w, h) * 0.455;
    const amp = Math.min(w, h) * 0.045;
    const lobes = 16;
    const steps = 160;
    for (let i = 0; i <= steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      const r = baseR + amp * Math.cos(lobes * a);
      const px = cx + Math.cos(a) * r;
      const py = cy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
  } else if (slot.shape === "clover") {
    const cx = x + w / 2, cy = y + h / 2;
    const s = Math.min(w, h) * 0.5;
    const steps = 160;
    for (let i = 0; i <= steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      // Plump 4-leaf clover silhouette rotated 45 deg
      const r = s * (0.76 + 0.22 * Math.cos(4 * (a - Math.PI / 4)));
      const px = cx + Math.cos(a) * r;
      const py = cy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
  } else if (slot.shape === "wavyrect") {
    // Wavy scalloped rectangular perimeter
    const pad = 7 * Math.min(sx, sy);
    const rx = x + pad, ry = y + pad, rw = w - pad * 2, rh = h - pad * 2;
    const amp = 6.5 * Math.min(sx, sy);
    const waveLen = 22 * Math.min(sx, sy);
    const pts = [];
    const addEdge = (x0, y0, x1, y1, nx, ny) => {
      const dist = Math.hypot(x1 - x0, y1 - y0);
      const nWaves = Math.max(4, Math.round(dist / waveLen));
      const steps = nWaves * 10;
      for (let i = 0; i < steps; i++) {
        const t = i / steps;
        const wave = Math.sin(t * nWaves * Math.PI * 2) * amp;
        pts.push([x0 + (x1 - x0) * t + nx * wave, y0 + (y1 - y0) * t + ny * wave]);
      }
    };
    addEdge(rx, ry, rx + rw, ry, 0, -1);
    addEdge(rx + rw, ry, rx + rw, ry + rh, 1, 0);
    addEdge(rx + rw, ry + rh, rx, ry + rh, 0, 1);
    addEdge(rx, ry + rh, rx, ry, -1, 0);
    pts.forEach((p, idx) => idx === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]));
  } else if (slot.shape === "archTop") {
    const rad = w / 2;
    ctx.moveTo(x, y + h);
    ctx.lineTo(x, y + rad);
    ctx.arc(x + rad, y + rad, rad, Math.PI, 0, false);
    ctx.lineTo(x + w, y + h);
  } else if (slot.shape === "archBottom") {
    const rad = w / 2;
    ctx.moveTo(x, y);
    ctx.lineTo(x + w, y);
    ctx.lineTo(x + w, y + h - rad);
    ctx.arc(x + rad, y + h - rad, rad, 0, Math.PI, false);
  } else if (slot.shape === "heart") {
    const topCurveHeight = h * 0.3;
    ctx.moveTo(x + w / 2, y + h * 0.92);
    ctx.bezierCurveTo(x + w * 0.04, y + h * 0.62, x, y + topCurveHeight, x + w * 0.25, y + h * 0.08);
    ctx.bezierCurveTo(x + w * 0.42, y - h * 0.02, x + w / 2, y + h * 0.16, x + w / 2, y + h * 0.26);
    ctx.bezierCurveTo(x + w / 2, y + h * 0.16, x + w * 0.58, y - h * 0.02, x + w * 0.75, y + h * 0.08);
    ctx.bezierCurveTo(x + w, y + topCurveHeight, x + w * 0.96, y + h * 0.62, x + w / 2, y + h * 0.92);
  } else if (slot.shape === "sharp") {
    ctx.rect(x, y, w, h);
  } else {
    const r = (slot.r !== undefined ? slot.r : 12) * Math.min(sx, sy);
    if (ctx.roundRect) ctx.roundRect(x, y, w, h, r);
    else ctx.rect(x, y, w, h);
  }
  ctx.closePath();
}

function drawStarPolygon(ctx, cx, cy, spikes, outerR, innerR) {
  let rot = -Math.PI / 2;
  const step = Math.PI / spikes;
  ctx.beginPath();
  ctx.moveTo(cx, cy - outerR);
  for (let i = 0; i < spikes; i++) {
    ctx.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
    rot += step;
    ctx.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR);
    rot += step;
  }
  ctx.closePath();
}

function drawCloudShape(ctx, cx, cy, s) {
  ctx.beginPath();
  ctx.arc(cx - s * 0.65, cy + s * 0.12, s * 0.42, 0, Math.PI * 2);
  ctx.arc(cx - s * 0.15, cy - s * 0.15, s * 0.54, 0, Math.PI * 2);
  ctx.arc(cx + s * 0.45, cy - s * 0.05, s * 0.46, 0, Math.PI * 2);
  ctx.arc(cx + s * 0.85, cy + s * 0.18, s * 0.34, 0, Math.PI * 2);
  ctx.fill();
}

function drawSmiley(ctx, cx, cy, r) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = "#fde047";
  ctx.fill();
  ctx.lineWidth = Math.max(1.5, r * 0.1);
  ctx.strokeStyle = "#18181b";
  ctx.stroke();
  ctx.fillStyle = "#18181b";
  ctx.beginPath();
  ctx.arc(cx - r * 0.32, cy - r * 0.16, r * 0.11, 0, Math.PI * 2);
  ctx.arc(cx + r * 0.32, cy - r * 0.16, r * 0.11, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx, cy + r * 0.06, r * 0.44, 0.18 * Math.PI, 0.82 * Math.PI);
  ctx.stroke();
  ctx.restore();
}

function drawThemeBackdrop(ctx, layout, w, h) {
  const sx = w / layout.canvasW;
  const sy = h / layout.canvasH;
  const t = layout.themeId || "cl_classic";

  if (t.startsWith("ed_")) {
    ctx.fillStyle = layout.darkMode ? "#0e0e12" : "#ffffff";
    ctx.fillRect(0, 0, w, h);
    return;
  }

  if (t === "th_blue_check") {
    const cell = 24 * sx;
    for (let y = 0; y < h; y += cell) {
      for (let x = 0; x < w; x += cell) {
        const ix = Math.floor(x / cell), iy = Math.floor(y / cell);
        ctx.fillStyle = ((ix + iy) % 2 === 0) ? "#2e368f" : "#ffffff";
        ctx.fillRect(x, y, cell + 1, cell + 1);
      }
    }
    return;
  }

  if (t === "th_bw_wave") {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, w, h);
    const cols = 10, rows = 28;
    const cw = w / cols, ch = h / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if ((r + c) % 2 === 0) {
          const waveX = Math.sin(r * 0.55) * cw * 0.28;
          const waveY = Math.cos(c * 0.65) * ch * 0.18;
          ctx.fillStyle = "#111115";
          ctx.fillRect(c * cw + waveX, r * ch + waveY, cw + 1.5, ch + 1.5);
        }
      }
    }
    return;
  }

  if (t === "th_floral_scallop") {
    ctx.fillStyle = "#fffdf8";
    ctx.fillRect(0, 0, w, h);
    const petals = ["#f472b6", "#facc15", "#60a5fa", "#a78bfa", "#fb923c", "#4ade80"];
    const centers = ["#fef08a", "#ffffff", "#fde047"];
    // Deterministic cute daisy scatter
    for (let i = 0; i < 68; i++) {
      const fx = ((i * 73 + 19) % 340 + 10) * sx;
      const fy = ((i * 137 + 23) % 940 + 10) * sy;
      const fr = (10 + (i % 5) * 3) * sx;
      const col = petals[i % petals.length];
      ctx.fillStyle = col;
      for (let p = 0; p < 6; p++) {
        const a = (p / 6) * Math.PI * 2 + (i * 0.3);
        ctx.beginPath();
        ctx.arc(fx + Math.cos(a) * fr * 0.62, fy + Math.sin(a) * fr * 0.62, fr * 0.42, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = centers[i % centers.length];
      ctx.beginPath();
      ctx.arc(fx, fy, fr * 0.32, 0, Math.PI * 2);
      ctx.fill();
    }
    return;
  }

  if (t === "th_midnight_sky") {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#312e81");
    g.addColorStop(0.5, "#3b389c");
    g.addColorStop(1, "#272472");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    return;
  }

  if (t === "th_star_circle") {
    const cols = 7, rows = 19;
    const cw = w / cols, ch = h / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        ctx.fillStyle = ((r + c) % 2 === 0) ? "#fef08a" : "#c7d2fe";
        ctx.fillRect(c * cw, r * ch, cw + 1, ch + 1);
      }
    }
    return;
  }

  if (t === "th_purple_clover") {
    ctx.fillStyle = "#e9d5ff";
    ctx.fillRect(0, 0, w, h);
    // Organic lavender & deep plum blobs
    const blobs = [
      { x: 40, y: 80, rx: 120, ry: 90, col: "#7e22ce" },
      { x: 320, y: 240, rx: 110, ry: 130, col: "#581c87" },
      { x: 60, y: 470, rx: 130, ry: 115, col: "#a855f7" },
      { x: 310, y: 690, rx: 125, ry: 120, col: "#6b21a8" },
      { x: 90, y: 890, rx: 150, ry: 100, col: "#581c87" }
    ];
    blobs.forEach(b => {
      ctx.save();
      ctx.fillStyle = b.col;
      ctx.beginPath();
      ctx.ellipse(b.x * sx, b.y * sy, b.rx * sx, b.ry * sy, 0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
    return;
  }

  if (t === "cl_maroon3") {
    ctx.fillStyle = layout.customBg || "#6d0c19";
    ctx.fillRect(0, 0, w, h);
    return;
  }

  if (t === "th_maroon_heart") {
    ctx.fillStyle = "#f5efe6";
    ctx.fillRect(0, 0, w, h);
    const unit = 32 * sx;
    for (let x = 0; x < w; x += unit) {
      ctx.fillStyle = "#7f141d";
      ctx.fillRect(x + 4 * sx, 0, 12 * sx, h);
      ctx.fillStyle = "#334155";
      ctx.fillRect(x + 21 * sx, 0, 2.2 * sx, h);
    }
    return;
  }

  if (t === "film_sideband4") {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, 256 * sx, h);
    ctx.fillStyle = "#ebeae2";
    ctx.fillRect(256 * sx, 0, w - 256 * sx, h);
    return;
  }

  if (t === "film_portrait3" || t === "film_hello4" || t === "film_sprocket_check3" || t === "film_clapper3") {
    ctx.fillStyle = "#0a0a0d";
    ctx.fillRect(0, 0, w, h);
    return;
  }

  if (t === "film_kodak4") {
    ctx.fillStyle = "#1c1410";
    ctx.fillRect(0, 0, w, h);
    return;
  }

  if (t === "tkt_daily3") {
    ctx.fillStyle = "#f8f4eb";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#d92b2b";
    ctx.fillRect(14 * sx, 16 * sy, w - 28 * sx, h - 32 * sy);
    return;
  }

  if (t === "tkt_movie3") {
    ctx.fillStyle = "#0c0c0f";
    ctx.fillRect(0, 0, w, h);
    // Cream ticket card with scalloped side edges
    ctx.fillStyle = "#f8eedc";
    ctx.fillRect(20 * sx, 22 * sy, w - 40 * sx, h - 44 * sy);
    ctx.fillStyle = "#0c0c0f";
    for (let y = 34; y < 936; y += 22) {
      ctx.beginPath(); ctx.arc(20 * sx, y * sy, 5.5 * sx, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(340 * sx, y * sy, 5.5 * sx, 0, Math.PI * 2); ctx.fill();
    }
    return;
  }

  if (t === "tkt_airmail3") {
    ctx.fillStyle = "#fbfaf6";
    ctx.fillRect(0, 0, w, h);
    // Classic Par Avion diagonal red/blue border stripes
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, w, h);
    ctx.rect(24 * sx, 24 * sy, w - 48 * sx, h - 48 * sy);
    ctx.clip("evenodd");
    const step = 36 * sx;
    for (let d = -h; d < w + h; d += step) {
      const idx = Math.round(d / step);
      ctx.fillStyle = (idx % 2 === 0) ? "#b91c1c" : "#1e3a5f";
      ctx.beginPath();
      ctx.moveTo(d, 0);
      ctx.lineTo(d + step * 0.45, 0);
      ctx.lineTo(d + step * 0.45 - h * 0.4, h);
      ctx.lineTo(d - h * 0.4, h);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    return;
  }

  if (t === "social_insta2") {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, w, h);
    return;
  }

  if (t === "film_cute_sparkle3") {
    ctx.fillStyle = "#0a0a0d";
    ctx.fillRect(0, 0, w, h);
    // White backing cards behind each mixed-shape slot
    ctx.fillStyle = "#ffffff";
    const cards = [
      { x: 40, y: 30, w: 280, h: 248 },
      { x: 40, y: 292, w: 280, h: 260 },
      { x: 40, y: 564, w: 280, h: 248 }
    ];
    cards.forEach(c => {
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(c.x * sx, c.y * sy, c.w * sx, c.h * sy, 14 * sx);
      else ctx.rect(c.x * sx, c.y * sy, c.w * sx, c.h * sy);
      ctx.fill();
    });
    return;
  }

  if (t === "social_music3" || t === "ed_dark_date2") {
    ctx.fillStyle = "#09090c";
    ctx.fillRect(0, 0, w, h);
    return;
  }

  if (t === "tkt_receipt3" || t === "tkt_nutrition2") {
    ctx.fillStyle = "#f4f4f1";
    ctx.fillRect(0, 0, w, h);
    return;
  }

  if (t === "cl_navy_gold3") {
    ctx.fillStyle = "#16325b";
    ctx.fillRect(0, 0, w, h);
    return;
  }

  if (t === "news_story3") {
    ctx.fillStyle = "#f7f5f0";
    ctx.fillRect(0, 0, w, h);
    return;
  }

  if (t === "news_breaking4") {
    ctx.fillStyle = "#eceae3";
    ctx.fillRect(0, 0, w, h);
    return;
  }

  if (t === "tkt_kraft_cinema3") {
    ctx.fillStyle = "#efe0c6";
    ctx.fillRect(0, 0, w, h);
    return;
  }

  if (t === "tkt_blue_movie4") {
    ctx.fillStyle = "#1e4e8c";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#f8f3e8";
    ctx.fillRect(20 * sx, 20 * sy, w - 40 * sx, h - 40 * sy);
    // Scalloped royal-blue stamp notches down left & right edges
    ctx.fillStyle = "#1e4e8c";
    for (let y = 32; y < 940; y += 22) {
      ctx.beginPath(); ctx.arc(20 * sx, y * sy, 5.5 * sx, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(340 * sx, y * sy, 5.5 * sx, 0, Math.PI * 2); ctx.fill();
    }
    return;
  }

  if (t === "th_diner_checker4") {
    ctx.fillStyle = "#fbf6ec";
    ctx.fillRect(0, 0, w, h);
    // Red & white diner checker strips at top and bottom
    const cell = 18 * sx;
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < Math.ceil(w / cell); c++) {
        ctx.fillStyle = ((r + c) % 2 === 0) ? "#dc2626" : "#ffffff";
        ctx.fillRect(c * cell, r * cell, cell + 0.5, cell + 0.5);
        ctx.fillRect(c * cell, h - (2 - r) * cell, cell + 0.5, cell + 0.5);
      }
    }
    return;
  }

  if (t === "th_ocean_scrap4") {
    ctx.fillStyle = "#f4f6fa";
    ctx.fillRect(0, 0, w, h);
    // Cobalt blue scrapbook accent strips on edges
    ctx.fillStyle = "#1d4ed8";
    ctx.fillRect(0, 120 * sy, 12 * sx, 160 * sy);
    ctx.fillRect(w - 12 * sx, 520 * sy, 12 * sx, 180 * sy);
    return;
  }

  if (t === "film_retro_tv4") {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "#b19679");
    g.addColorStop(0.5, "#9c8064");
    g.addColorStop(1, "#8c7054");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    // Draw 4 vintage CRT TV housings behind slots
    [72, 288, 504, 720].forEach(ty => {
      ctx.save();
      // Outer TV cabinet
      ctx.fillStyle = "#262320";
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(14 * sx, ty * sy, 332 * sx, 202 * sy, 12 * sx);
      else ctx.rect(14 * sx, ty * sy, 332 * sx, 202 * sy);
      ctx.fill();
      ctx.strokeStyle = "#443d36";
      ctx.lineWidth = 3 * sx;
      ctx.stroke();

      // Right speaker wood panel + grille + 2 rotary knobs
      ctx.fillStyle = "#3b3228";
      ctx.fillRect(272 * sx, (ty + 14) * sy, 62 * sx, 84 * sy);
      ctx.strokeStyle = "#1f1a15";
      ctx.lineWidth = 1.5 * sx;
      for (let gy = ty + 20; gy < ty + 94; gy += 6) {
        ctx.beginPath(); ctx.moveTo(276 * sx, gy * sy); ctx.lineTo(330 * sx, gy * sy); ctx.stroke();
      }
      // Silver control bezel
      ctx.fillStyle = "#c4beb5";
      ctx.fillRect(272 * sx, (ty + 106) * sy, 62 * sx, 82 * sy);
      // 2 tuning dials
      [ty + 128, ty + 164].forEach(ky => {
        ctx.fillStyle = "#1c1917";
        ctx.beginPath(); ctx.arc(308 * sx, ky * sy, 15 * sx, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#a8a29e"; ctx.lineWidth = 2 * sx; ctx.stroke();
        ctx.fillStyle = "#d6d3d1";
        ctx.fillRect(306 * sx, (ky - 8) * sy, 4 * sx, 16 * sy);
      });
      // Small buttons column
      ctx.fillStyle = "#292524";
      for (let by = ty + 114; by < ty + 180; by += 14) {
        ctx.beginPath(); ctx.arc(282 * sx, by * sy, 3.5 * sx, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    });
    return;
  }

  if (t === "th_blue_doodle3") {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, w, h);
    return;
  }

  if (t === "th_wavy_white3") {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, w, h);
    return;
  }

  if (t === "th_wavy_navy3") {
    ctx.fillStyle = "#222f78";
    ctx.fillRect(0, 0, w, h);
    return;
  }

  if (t === "tkt_red_stamp3") {
    ctx.fillStyle = "#b91c1c";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#f7ede0";
    ctx.fillRect(22 * sx, 28 * sy, w - 44 * sx, h - 56 * sy);
    // Postage stamp scalloped notches on all 4 sides
    ctx.fillStyle = "#b91c1c";
    for (let y = 28; y <= 932; y += 30) {
      ctx.beginPath(); ctx.arc(22 * sx, y * sy, 9 * sx, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(338 * sx, y * sy, 9 * sx, 0, Math.PI * 2); ctx.fill();
    }
    for (let x = 22; x <= 338; x += 32) {
      ctx.beginPath(); ctx.arc(x * sx, 28 * sy, 9 * sx, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(x * sx, 932 * sy, 9 * sx, 0, Math.PI * 2); ctx.fill();
    }
    return;
  }

  if (t === "th_ruby_arch3") {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "#7f0c1d");
    g.addColorStop(0.5, "#991225");
    g.addColorStop(1, "#660916");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    // Subtle ruby sparkle speckles
    ctx.fillStyle = "rgba(255,228,230,0.22)";
    for (let i = 0; i < 42; i++) {
      const px = ((i * 89 + 17) % 344 + 8) * sx;
      const py = ((i * 151 + 11) % 944 + 8) * sy;
      ctx.beginPath(); ctx.arc(px, py, (1.5 + (i % 3)) * sx, 0, Math.PI * 2); ctx.fill();
    }
    return;
  }

  if (t === "social_playlist_dark3") {
    ctx.fillStyle = "#ececef";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#4b4b4f";
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(22 * sx, 84 * sy, 316 * sx, 826 * sy, 28 * sx);
    else ctx.rect(22 * sx, 84 * sy, 316 * sx, 826 * sy);
    ctx.fill();
    return;
  }

  if (t === "social_playlist_light3") {
    ctx.fillStyle = "#525257";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(22 * sx, 84 * sy, 316 * sx, 826 * sy, 28 * sx);
    else ctx.rect(22 * sx, 84 * sy, 316 * sx, 826 * sy);
    ctx.fill();
    return;
  }

  if (t === "ed_cobalt_grad3") {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#f1f5f9");
    g.addColorStop(0.28, "#dbeafe");
    g.addColorStop(0.68, "#60a5fa");
    g.addColorStop(1, "#1d4ed8");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    return;
  }

  if (t === "th_kpop_scrap3") {
    ctx.fillStyle = "#111115";
    ctx.fillRect(0, 0, w, h);
    return;
  }

  if (t === "th_hangtag3") {
    ctx.fillStyle = "#1e40af";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#faf8f2";
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(14 * sx, 14 * sy, w - 28 * sx, h - 28 * sy, 24 * sx);
    else ctx.rect(14 * sx, 14 * sy, w - 28 * sx, h - 28 * sy);
    ctx.fill();
    // Hangtag slot cutout at top
    ctx.fillStyle = "#1e40af";
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(136 * sx, 38 * sy, 88 * sx, 18 * sy, 9 * sx);
    else ctx.rect(136 * sx, 38 * sy, 88 * sx, 18 * sy);
    ctx.fill();
    ctx.beginPath(); ctx.arc(180 * sx, 38 * sy, 10 * sx, 0, Math.PI * 2); ctx.fill();
    return;
  }

  // Default classic strip
  ctx.fillStyle = layout.customBg || "#ffffff";
  ctx.fillRect(0, 0, w, h);
}

function drawThemeForeground(ctx, layout, w, h, isCustomBgOverride = false) {
  const sx = w / layout.canvasW;
  const sy = h / layout.canvasH;
  const t = layout.themeId || "cl_classic";
  const ink = layout.darkMode ? "#ffffff" : (isCustomBgOverride ? "#18181b" : "#12121a");

  // Optional slot stroke (e.g. yellow rings on Y2K Star Circle, white outline on Purple Clover)
  layout.slots.forEach(slot => {
    if (slot.stroke) {
      ctx.save();
      clipSlotShape(ctx, slot, sx, sy);
      ctx.strokeStyle = slot.stroke;
      ctx.lineWidth = (slot.strokeW || 5) * sx;
      ctx.stroke();
      ctx.restore();
    }
  });

  if (t === "ed_moments2") {
    ctx.save();
    ctx.fillStyle = ink;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.font = `800 ${Math.round(32 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.fillText("Snapera", 22 * sx, 44 * sy);
    ctx.fillText("Moments //", 22 * sx, 80 * sy);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.5 * sx;
    ctx.beginPath();
    ctx.moveTo(22 * sx, 166 * sy); ctx.lineTo(338 * sx, 166 * sy);
    ctx.moveTo(22 * sx, 846 * sy); ctx.lineTo(338 * sx, 846 * sy);
    ctx.stroke();

    // Vertical micro labels
    ctx.font = `700 ${Math.round(10 * sx)}px "Plus Jakarta Sans", sans-serif`;
    ctx.save();
    ctx.translate(324 * sx, 340 * sy);
    ctx.rotate(Math.PI / 2);
    ctx.textAlign = "center";
    ctx.fillText("SNAPSHOT // NO.1  →", 0, 0);
    ctx.restore();

    ctx.save();
    ctx.translate(34 * sx, 672 * sy);
    ctx.rotate(-Math.PI / 2);
    ctx.textAlign = "center";
    ctx.fillText("SNAPSHOT // NO.2  →", 0, 0);
    ctx.restore();
    ctx.restore();
    return;
  }

  if (t === "ed_collage4") {
    ctx.save();
    ctx.fillStyle = ink;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `700 ${Math.round(11 * sx)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText("TODAY'S FAVORITE", w / 2, 54 * sy);
    ctx.font = `800 ${Math.round(34 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.fillText("WONDERFUL", w / 2, 92 * sy);
    ctx.font = `700 ${Math.round(11 * sx)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText("MOMENTS TOGETHER", w / 2, 128 * sy);
    ctx.restore();
    return;
  }

  if (t === "ed_side3") {
    ctx.save();
    ctx.fillStyle = ink;
    ctx.save();
    ctx.translate(298 * sx, 350 * sy);
    ctx.rotate(Math.PI / 2);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `800 ${Math.round(28 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.fillText("capture the moment", 0, 0);
    ctx.restore();

    // Dot matrix pattern at bottom-right
    for (let r = 0; r < 14; r++) {
      for (let c = 0; c < 6; c++) {
        ctx.beginPath();
        ctx.arc((268 + c * 13) * sx, (696 + r * 14) * sy, 2 * sx, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
    return;
  }

  if (t === "ed_grid6") {
    ctx.save();
    ctx.fillStyle = ink;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `700 ${Math.round(11 * sx)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText("DAILY", w / 2, 650 * sy);
    ctx.font = `800 ${Math.round(36 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.fillText("✦ favorites ✦", w / 2, 686 * sy);

    // Journal lines 1..4
    ctx.textAlign = "left";
    ctx.font = `700 ${Math.round(12 * sx)}px "Plus Jakarta Sans", sans-serif`;
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 1.2 * sx;
    for (let i = 0; i < 4; i++) {
      const ly = (746 + i * 44) * sy;
      ctx.fillText(`${i + 1}.`, 28 * sx, ly - 6 * sy);
      ctx.beginPath();
      ctx.moveTo(50 * sx, ly);
      ctx.lineTo(332 * sx, ly);
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  if (t === "ed_split4") {
    ctx.save();
    ctx.fillStyle = ink;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.5 * sx;
    ctx.beginPath();
    ctx.moveTo(28 * sx, 434 * sy); ctx.lineTo(332 * sx, 434 * sy);
    ctx.moveTo(28 * sx, 526 * sy); ctx.lineTo(332 * sx, 526 * sy);
    ctx.stroke();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `700 ${Math.round(10 * sx)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText("KEEP EVERY MOMENT", w / 2, 456 * sy);
    ctx.font = `800 ${Math.round(27 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.fillText("GOOD VIBES + JOY", w / 2, 492 * sy);
    ctx.restore();
    return;
  }

  if (t === "ed_tags3") {
    ctx.save();
    ctx.strokeStyle = "#71717a";
    ctx.lineWidth = 1.5 * sx;
    ctx.strokeRect(24 * sx, 24 * sy, 312 * sx, 912 * sy);

    const tags = [
      { x: 18, y: 244, w: 122, text: "morning //" },
      { x: 204, y: 546, w: 138, text: "// afternoon" },
      { x: 18, y: 842, w: 122, text: "evening //" }
    ];
    tags.forEach(tag => {
      ctx.fillStyle = layout.darkMode ? "#ffffff" : "#111115";
      ctx.fillRect(tag.x * sx, tag.y * sy, tag.w * sx, 30 * sy);
      ctx.fillStyle = layout.darkMode ? "#111115" : "#ffffff";
      ctx.font = `italic 700 ${Math.round(13 * sx)}px "Plus Jakarta Sans", sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(tag.text, (tag.x + tag.w / 2) * sx, (tag.y + 15) * sy);
    });
    ctx.restore();
    return;
  }

  if (t === "ed_details3") {
    ctx.save();
    ctx.fillStyle = ink;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.font = `800 ${Math.round(32 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.fillText("Details //", 24 * sx, 76 * sy);
    ctx.strokeStyle = "#d4d4d8";
    ctx.lineWidth = 1.2 * sx;
    for (let i = 0; i < 3; i++) {
      const ly = (812 + i * 32) * sy;
      ctx.beginPath();
      ctx.moveTo(24 * sx, ly);
      ctx.lineTo(336 * sx, ly);
      ctx.stroke();
    }
    ctx.font = `600 ${Math.round(11 * sx)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillStyle = "#71717a";
    ctx.fillText("snapera • little moments worth keeping", 24 * sx, 922 * sy);
    ctx.restore();
    return;
  }

  if (t === "th_blue_check") {
    drawSmiley(ctx, 42 * sx, 314 * sy, 26 * sx);
    drawSmiley(ctx, 316 * sx, 874 * sy, 26 * sx);
    ctx.save();
    ctx.fillStyle = "#fde047";
    ctx.beginPath();
    ctx.ellipse(w / 2, 916 * sy, 76 * sx, 22 * sy, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#111115";
    ctx.font = `800 ${Math.round(22 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("happy", w / 2, 917 * sy);
    ctx.restore();
    return;
  }

  if (t === "th_bw_wave") {
    ctx.save();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(96 * sx, 898 * sy, 168 * sx, 36 * sy, 18 * sx);
    else ctx.rect(96 * sx, 898 * sy, 168 * sx, 36 * sy);
    ctx.fill();
    ctx.fillStyle = "#111115";
    ctx.font = `800 ${Math.round(18 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("love you", w / 2, 917 * sy);
    ctx.restore();
    return;
  }

  if (t === "th_midnight_sky") {
    ctx.save();
    ctx.fillStyle = "#ffffff";
    drawCloudShape(ctx, 300 * sx, 44 * sy, 32 * sx);
    drawCloudShape(ctx, 56 * sx, 606 * sy, 30 * sx);
    // Golden twinkling stars
    ctx.fillStyle = "#facc15";
    drawStarPolygon(ctx, 306 * sx, 560 * sy, 5, 16 * sx, 7 * sx);
    ctx.fill();
    drawStarPolygon(ctx, 322 * sx, 530 * sy, 5, 10 * sx, 4.5 * sx);
    ctx.fill();
    // Little spiral accent
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 2.5 * sx;
    ctx.beginPath();
    for (let a = 0; a < Math.PI * 5; a += 0.25) {
      const r = a * 1.4 * sx;
      const px = 54 * sx + Math.cos(a) * r;
      const py = 294 * sy + Math.sin(a) * r;
      if (a === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    ctx.fillStyle = "#fde047";
    ctx.font = `800 ${Math.round(22 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("happiness", w / 2, 922 * sy);
    ctx.restore();
    return;
  }

  if (t === "th_star_circle") {
    ctx.save();
    // Top white pill "smile"
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(116 * sx, 22 * sy, 128 * sx, 34 * sy, 17 * sx);
    else ctx.rect(116 * sx, 22 * sy, 128 * sx, 34 * sy);
    ctx.fill();
    ctx.fillStyle = "#111115";
    ctx.font = `800 ${Math.round(18 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("smile", w / 2, 40 * sy);

    // Y2K bold outlined white stars overlapping rings
    const stars = [
      { x: 292, y: 318, r: 30 },
      { x: 64, y: 616, r: 28 },
      { x: 274, y: 896, r: 38 }
    ];
    stars.forEach(st => {
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = "#111115";
      ctx.lineWidth = 3 * sx;
      drawStarPolygon(ctx, st.x * sx, st.y * sy, 5, st.r * sx, st.r * 0.42 * sx);
      ctx.fill();
      ctx.stroke();
    });
    ctx.restore();
    return;
  }

  if (t === "th_maroon_heart") {
    // Double metallic silver bevel around each heart
    layout.slots.forEach(slot => {
      ctx.save();
      clipSlotShape(ctx, slot, sx, sy);
      ctx.strokeStyle = "#71717a";
      ctx.lineWidth = 13 * sx;
      ctx.stroke();
      ctx.strokeStyle = "#f4f4f5";
      ctx.lineWidth = 7 * sx;
      ctx.stroke();
      ctx.strokeStyle = "#a1a1aa";
      ctx.lineWidth = 2.5 * sx;
      ctx.stroke();
      ctx.restore();
    });
    return;
  }

  if (t === "film_sideband4") {
    ctx.save();
    // Vertical rotated SNAPERA classics branding on the warm ivory right band
    ctx.translate(296 * sx, 155 * sy);
    ctx.rotate(-Math.PI / 2);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#18181b";
    ctx.font = `800 ${Math.round(25 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.fillText("SNAPERA", 0, 0);
    ctx.fillStyle = "#92400e";
    ctx.font = `italic 600 ${Math.round(14 * sx)}px Georgia, serif`;
    ctx.fillText("classics", 0, 22 * sx);
    ctx.restore();

    ctx.save();
    ctx.translate(332 * sx, 155 * sy);
    ctx.rotate(-Math.PI / 2);
    ctx.textAlign = "center";
    ctx.fillStyle = "#71717a";
    ctx.font = `600 ${Math.round(7.5 * sx)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText("ORIGINAL PHOTOBOOTH • EST. 2026", 0, 0);
    ctx.restore();

    // Bottom subtle repeat
    ctx.save();
    ctx.translate(296 * sx, 820 * sy);
    ctx.rotate(-Math.PI / 2);
    ctx.textAlign = "center";
    ctx.fillStyle = "#18181b";
    ctx.font = `800 ${Math.round(20 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.fillText("SNAPERA", 0, 0);
    ctx.restore();
    return;
  }

  if (t === "film_portrait3") {
    ctx.save();
    ctx.fillStyle = "#d4d4d8";
    const labels = ["49", "48", "47"];
    labels.forEach((num, idx) => {
      const yMid = (160 + idx * 294) * sy;
      ctx.save();
      ctx.translate(12 * sx, yMid);
      ctx.rotate(-Math.PI / 2);
      ctx.textAlign = "center";
      ctx.font = `700 ${Math.round(9 * sx)}px monospace`;
      ctx.fillText(`SNAPERA PORTRAIT 400`, 0, 0);
      ctx.restore();

      ctx.save();
      ctx.translate(12 * sx, (302 + idx * 294) * sy);
      ctx.rotate(-Math.PI / 2);
      ctx.textAlign = "center";
      ctx.font = `800 ${Math.round(10 * sx)}px monospace`;
      ctx.fillText(num, 0, 0);
      ctx.restore();

      // Tiny white triangle on right border
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      const ty = (260 + idx * 294) * sy;
      ctx.moveTo(348 * sx, ty - 5 * sy);
      ctx.lineTo(354 * sx, ty + 5 * sy);
      ctx.lineTo(342 * sx, ty + 5 * sy);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#d4d4d8";
    });
    ctx.fillStyle = "#ffffff";
    ctx.font = `800 ${Math.round(26 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("snapera", w / 2, 926 * sy);
    ctx.restore();
    return;
  }

  if (t === "film_hello4") {
    ctx.save();
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `800 ${Math.round(44 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.fillText("snapera", w / 2, 52 * sy);
    ctx.font = `700 ${Math.round(9 * sx)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillStyle = "#a1a1aa";
    ctx.fillText("PHOTO", w / 2 + 88 * sx, 34 * sy);

    // Side numbers 01..03 & micro labels
    ctx.fillStyle = "#e4e4e7";
    ["01 ▼", "02 ▼", "03 ▼"].forEach((lbl, idx) => {
      ctx.save();
      ctx.translate(12 * sx, (380 + idx * 212) * sy);
      ctx.rotate(Math.PI / 2);
      ctx.font = `700 ${Math.round(9 * sx)}px monospace`;
      ctx.fillText(lbl, 0, 0);
      ctx.restore();
    });
    ctx.save();
    ctx.translate(348 * sx, 300 * sy);
    ctx.rotate(Math.PI / 2);
    ctx.font = `700 ${Math.round(8.5 * sx)}px monospace`;
    ctx.fillText("1 DAY 1 SNAPERA PHOTO", 0, 0);
    ctx.restore();
    ctx.save();
    ctx.translate(348 * sx, 720 * sy);
    ctx.rotate(Math.PI / 2);
    ctx.font = `700 ${Math.round(8.5 * sx)}px monospace`;
    ctx.fillText("100% PURE SNAPERA STUDIO", 0, 0);
    ctx.restore();
    ctx.restore();
    return;
  }

  if (t === "film_sprocket_check3") {
    ctx.save();
    // White film sprocket holes on left & right edges
    ctx.fillStyle = "#ffffff";
    for (let y = 18; y < 785; y += 32) {
      if (ctx.roundRect) {
        ctx.beginPath(); ctx.roundRect(10 * sx, y * sy, 18 * sx, 16 * sy, 4 * sx); ctx.fill();
        ctx.beginPath(); ctx.roundRect(332 * sx, y * sy, 18 * sx, 16 * sy, 4 * sx); ctx.fill();
      } else {
        ctx.fillRect(10 * sx, y * sy, 18 * sx, 16 * sy);
        ctx.fillRect(332 * sx, y * sy, 18 * sx, 16 * sy);
      }
    }
    // 4-point sparkles + bold SNAPERA studio badge
    drawStarPolygon(ctx, 48 * sx, 824 * sy, 4, 20 * sx, 5 * sx); ctx.fill();
    drawStarPolygon(ctx, 316 * sx, 868 * sy, 4, 16 * sx, 4 * sx); ctx.fill();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `800 ${Math.round(32 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.fillText("SNAPERA", w / 2, 830 * sy);
    ctx.font = `700 ${Math.round(10 * sx)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillStyle = "#a1a1aa";
    ctx.fillText("PHOTOBOX • MOMENTS", w / 2, 862 * sy);

    // 3-row B&W checkered border at bottom
    const cell = 15 * sx;
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < Math.ceil(w / cell); c++) {
        ctx.fillStyle = ((r + c) % 2 === 0) ? "#ffffff" : "#0a0a0d";
        ctx.fillRect(c * cell, (912 + r * 16) * sy, cell + 0.5, 16 * sy);
      }
    }
    ctx.restore();
    return;
  }

  if (t === "film_clapper3") {
    ctx.save();
    // Fine sprocket holes down both sides
    ctx.fillStyle = "#ffffff";
    for (let y = 12; y < 710; y += 22) {
      ctx.fillRect(10 * sx, y * sy, 14 * sx, 11 * sy);
      ctx.fillRect(336 * sx, y * sy, 14 * sx, 11 * sy);
    }
    // Cinema Clapperboard at bottom (y = 724..942)
    const cx0 = 24 * sx, cy0 = 726 * sy, cw = 312 * sx, ch = 216 * sy;
    ctx.fillStyle = "#141418";
    ctx.strokeStyle = "#3f3f46";
    ctx.lineWidth = 1.5 * sx;
    ctx.fillRect(cx0, cy0, cw, ch);
    ctx.strokeRect(cx0, cy0, cw, ch);

    // Top chevron stripes of clapperboard
    ctx.save();
    ctx.beginPath(); ctx.rect(cx0, cy0, cw, 34 * sy); ctx.clip();
    ctx.fillStyle = "#18181b"; ctx.fillRect(cx0, cy0, cw, 34 * sy);
    ctx.fillStyle = "#e4e4e7";
    for (let i = 0; i < 8; i++) {
      const sx0 = cx0 + (i * 48 - 10) * sx;
      ctx.beginPath();
      ctx.moveTo(sx0, cy0);
      ctx.lineTo(sx0 + 22 * sx, cy0);
      ctx.lineTo(sx0 + 38 * sx, cy0 + 17 * sy);
      ctx.lineTo(sx0 + 22 * sx, cy0 + 34 * sy);
      ctx.lineTo(sx0, cy0 + 34 * sy);
      ctx.lineTo(sx0 + 16 * sx, cy0 + 17 * sy);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // Slate fields
    ctx.fillStyle = "#e4e4e7";
    ctx.strokeStyle = "#52525b";
    ctx.lineWidth = 1.2 * sx;
    ctx.textAlign = "left";
    ctx.textBaseline = "bottom";
    const rows = [
      { lbl: "PRODUCTION", val: "SNAPERA STUDIO", y: 794 },
      { lbl: "DIRECTOR", val: "PHOTOBOOTH", y: 828 },
      { lbl: "CAMERA", val: "HD LENS 35MM", y: 862 }
    ];
    rows.forEach(r => {
      ctx.font = `800 ${Math.round(10 * sx)}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillStyle = "#a1a1aa";
      ctx.fillText(r.lbl, 38 * sx, r.y * sy);
      ctx.fillStyle = "#ffffff";
      ctx.font = `700 ${Math.round(11 * sx)}px monospace`;
      ctx.fillText(r.val, 146 * sx, r.y * sy);
      ctx.beginPath(); ctx.moveTo(138 * sx, (r.y + 4) * sy); ctx.lineTo(322 * sx, (r.y + 4) * sy); ctx.stroke();
    });

    // Bottom DATE | SCENE | TAKE row
    ctx.beginPath();
    ctx.moveTo(38 * sx, 898 * sy); ctx.lineTo(322 * sx, 898 * sy);
    ctx.moveTo(134 * sx, 898 * sy); ctx.lineTo(134 * sx, 934 * sy);
    ctx.moveTo(228 * sx, 898 * sy); ctx.lineTo(228 * sx, 934 * sy);
    ctx.stroke();
    ctx.textAlign = "center";
    ctx.fillStyle = "#a1a1aa";
    ctx.font = `800 ${Math.round(9.5 * sx)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText("DATE", 86 * sx, 892 * sy);
    ctx.fillText("SCENE", 181 * sx, 892 * sy);
    ctx.fillText("TAKE", 275 * sx, 892 * sy);
    ctx.fillStyle = "#ffffff";
    ctx.font = `700 ${Math.round(12 * sx)}px monospace`;
    const now = new Date();
    ctx.fillText(`${String(now.getDate()).padStart(2,"0")}/${String(now.getMonth()+1).padStart(2,"0")}`, 86 * sx, 922 * sy);
    ctx.fillText("09", 181 * sx, 922 * sy);
    ctx.fillText("03", 275 * sx, 922 * sy);
    ctx.restore();
    return;
  }

  if (t === "film_kodak4") {
    ctx.save();
    ctx.fillStyle = "#ffffff";
    for (let y = 16; y < 944; y += 50) {
      if (ctx.roundRect) {
        ctx.beginPath(); ctx.roundRect(14 * sx, y * sy, 26 * sx, 24 * sy, 6 * sx); ctx.fill();
        ctx.beginPath(); ctx.roundRect(320 * sx, y * sy, 26 * sx, 24 * sy, 6 * sx); ctx.fill();
      } else {
        ctx.fillRect(14 * sx, y * sy, 26 * sx, 24 * sy);
        ctx.fillRect(320 * sx, y * sy, 26 * sx, 24 * sy);
      }
    }
    // Golden Kodak-style edge numbers
    ctx.fillStyle = "#eab308";
    const marks = [
      { x: 10, y: 120, txt: "4" },
      { x: 350, y: 120, txt: "4" },
      { x: 350, y: 380, txt: "◀ 3A" },
      { x: 10, y: 560, txt: "3" },
      { x: 350, y: 560, txt: "3" },
      { x: 350, y: 800, txt: "◀ 2A" }
    ];
    marks.forEach(m => {
      ctx.save();
      ctx.translate(m.x * sx, m.y * sy);
      ctx.rotate(-Math.PI / 2);
      ctx.textAlign = "center";
      ctx.font = `800 ${Math.round(11 * sx)}px monospace`;
      ctx.fillText(m.txt, 0, 0);
      ctx.restore();
    });
    ctx.restore();
    return;
  }

  if (t === "tkt_daily3") {
    ctx.save();
    ctx.fillStyle = "#f8f4eb";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `800 ${Math.round(33 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.fillText("DAILY TICKET", w / 2, 56 * sy);

    // Ticket info boxes
    ctx.fillStyle = "#f8f4eb";
    ctx.fillRect(32 * sx, 84 * sy, 180 * sx, 74 * sy);
    ctx.fillRect(220 * sx, 84 * sy, 50 * sx, 74 * sy);
    ctx.fillRect(278 * sx, 84 * sy, 50 * sx, 74 * sy);

    ctx.fillStyle = "#1d4ed8";
    ctx.font = `800 ${Math.round(11 * sx)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText("SNAPERA STUDIO", 122 * sx, 104 * sy);
    ctx.font = `800 ${Math.round(17 * sx)}px monospace`;
    ctx.fillText("12.00 PM", 122 * sx, 136 * sy);
    ctx.font = `800 ${Math.round(9 * sx)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText("ROW", 245 * sx, 102 * sy);
    ctx.fillText("SEAT", 303 * sx, 102 * sy);
    ctx.font = `800 ${Math.round(22 * sx)}px monospace`;
    ctx.fillText("28", 245 * sx, 134 * sy);
    ctx.fillText("08", 303 * sx, 134 * sy);

    // Barcode at bottom
    ctx.fillStyle = "#f8f4eb";
    ctx.fillRect(32 * sx, 838 * sy, 296 * sx, 64 * sy);
    ctx.fillStyle = "#18181b";
    for (let bx = 46; bx < 312; bx += 6) {
      const bw = ((bx * 7) % 3 === 0) ? 3.8 : 1.8;
      ctx.fillRect(bx * sx, 846 * sy, bw * sx, 48 * sy);
    }
    ctx.fillStyle = "#f8f4eb";
    ctx.font = `800 ${Math.round(11 * sx)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText("★ SCAN YOUR TICKET ★", w / 2, 922 * sy);
    ctx.restore();
    return;
  }

  if (t === "tkt_movie3") {
    ctx.save();
    // Crimson inner double frame
    ctx.strokeStyle = "#b91c1c";
    ctx.lineWidth = 3 * sx;
    ctx.strokeRect(34 * sx, 38 * sy, 292 * sx, 884 * sy);
    ctx.lineWidth = 1.2 * sx;
    ctx.strokeRect(40 * sx, 44 * sy, 280 * sx, 872 * sy);

    ctx.fillStyle = "#b91c1c";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `italic 800 ${Math.round(42 * sx)}px Georgia, serif`;
    ctx.fillText("Movie", w / 2, 86 * sy);
    ctx.font = `700 ${Math.round(15 * sx)}px sans-serif`;
    ctx.fillText("★ ★ ★ ★ ★", w / 2, 120 * sy);

    // Grid line for ROW / SEAT
    ctx.strokeStyle = "#b91c1c";
    ctx.lineWidth = 1.5 * sx;
    ctx.strokeRect(46 * sx, 136 * sy, 268 * sx, 48 * sy);
    ctx.beginPath();
    ctx.moveTo(196 * sx, 136 * sy); ctx.lineTo(196 * sx, 184 * sy);
    ctx.moveTo(256 * sx, 136 * sy); ctx.lineTo(256 * sx, 184 * sy);
    ctx.stroke();

    ctx.font = `700 ${Math.round(11 * sx)}px monospace`;
    ctx.fillText("SNAPERA • 19:30", 121 * sx, 160 * sy);
    ctx.font = `700 ${Math.round(9 * sx)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText("ROW", 226 * sx, 148 * sy);
    ctx.fillText("SEAT", 285 * sx, 148 * sy);
    ctx.font = `800 ${Math.round(16 * sx)}px monospace`;
    ctx.fillText("08", 226 * sx, 170 * sy);
    ctx.fillText("28", 285 * sx, 170 * sy);

    // Bold retro footer
    ctx.font = `800 ${Math.round(30 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.fillText("snapera", w / 2, 874 * sy);
    ctx.restore();
    return;
  }

  if (t === "tkt_airmail3") {
    ctx.save();
    // Vintage red stamp & signature at bottom
    ctx.strokeStyle = "#b91c1c";
    ctx.lineWidth = 2.5 * sx;
    ctx.save();
    ctx.translate(106 * sx, 882 * sy);
    ctx.rotate(-0.08);
    ctx.strokeRect(-54 * sx, -18 * sy, 108 * sx, 36 * sy);
    ctx.fillStyle = "#b91c1c";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `800 ${Math.round(14 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.fillText("APPROVED", 0, 0);
    ctx.restore();

    ctx.fillStyle = "#1e3a5f";
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.font = `italic 700 ${Math.round(22 * sx)}px Georgia, serif`;
    ctx.fillText("snapera", 316 * sx, 878 * sy);
    ctx.font = `700 ${Math.round(9 * sx)}px monospace`;
    ctx.fillStyle = "#64748b";
    ctx.fillText("PAR AVION • AIR MAIL", 316 * sx, 902 * sy);
    ctx.restore();
    return;
  }

  if (t === "social_insta2") {
    ctx.save();
    const drawPostChrome = (yTop) => {
      // Header bar
      ctx.fillStyle = "#18181b";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.font = `italic 800 ${Math.round(18 * sx)}px Georgia, serif`;
      ctx.fillText("snapera", 26 * sx, (yTop + 26) * sy);

      // Profile row
      ctx.strokeStyle = "#ec4899";
      ctx.lineWidth = 2.2 * sx;
      ctx.beginPath(); ctx.arc(38 * sx, (yTop + 62) * sy, 13 * sx, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = "#18181b";
      ctx.font = `700 ${Math.round(12 * sx)}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillText("snapera.studio", 60 * sx, (yTop + 62) * sy);
      ctx.textAlign = "right";
      ctx.fillText("•••", 336 * sx, (yTop + 62) * sy);

      // Action icons below photo
      const yAct = (yTop + 422) * sy;
      ctx.textAlign = "left";
      ctx.font = `${Math.round(18 * sx)}px sans-serif`;
      ctx.fillStyle = "#ef4444";
      ctx.fillText("♥", 26 * sx, yAct);
      ctx.fillStyle = "#18181b";
      ctx.fillText("💬  ➤", 52 * sx, yAct);
      ctx.textAlign = "right";
      ctx.fillText("🔖", 336 * sx, yAct);

      // Subtle divider
      ctx.strokeStyle = "#e4e4e7";
      ctx.lineWidth = 1.2 * sx;
      ctx.beginPath();
      ctx.moveTo(24 * sx, (yTop + 446) * sy);
      ctx.lineTo(336 * sx, (yTop + 446) * sy);
      ctx.stroke();
    };
    drawPostChrome(12);
    drawPostChrome(450);

    // Bottom app nav bar
    ctx.fillStyle = "#18181b";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `${Math.round(16 * sx)}px sans-serif`;
    const navs = ["⌂", "⌕", "⊕", "♡", "☺"];
    navs.forEach((ic, idx) => {
      ctx.fillText(ic, (54 + idx * 63) * sx, 932 * sy);
    });
    ctx.restore();
    return;
  }

  if (t === "film_cute_sparkle3") {
    ctx.save();
    // Film sprocket holes on left & right
    ctx.fillStyle = "#ffffff";
    for (let y = 18; y < 860; y += 30) {
      if (ctx.roundRect) {
        ctx.beginPath(); ctx.roundRect(10 * sx, y * sy, 16 * sx, 14 * sy, 3 * sx); ctx.fill();
        ctx.beginPath(); ctx.roundRect(334 * sx, y * sy, 16 * sx, 14 * sy, 3 * sx); ctx.fill();
      } else {
        ctx.fillRect(10 * sx, y * sy, 16 * sx, 14 * sy);
        ctx.fillRect(334 * sx, y * sy, 16 * sx, 14 * sy);
      }
    }
    // Delicate thin black accent borders + mini sparkles on each white card
    ctx.strokeStyle = "#18181b";
    ctx.lineWidth = 1.5 * sx;
    ctx.beginPath(); ctx.arc(180 * sx, 422 * sy, 126 * sx, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = "#18181b";
    [
      { x: 52, y: 74, r: 8 }, { x: 52, y: 90, r: 6 },
      { x: 308, y: 214, r: 8 }, { x: 308, y: 230, r: 6 },
      { x: 298, y: 344, r: 9 }, { x: 64, y: 500, r: 9 },
      { x: 112, y: 576, r: 8 }, { x: 248, y: 576, r: 8 }
    ].forEach(sp => {
      drawStarPolygon(ctx, sp.x * sx, sp.y * sy, 4, sp.r * sx, sp.r * 0.28 * sx);
      ctx.fill();
    });
    // White sparkles & bottom 2-row checker
    ctx.fillStyle = "#ffffff";
    drawStarPolygon(ctx, 56 * sx, 858 * sy, 4, 18 * sx, 5 * sx); ctx.fill();
    drawStarPolygon(ctx, 304 * sx, 872 * sy, 4, 15 * sx, 4 * sx); ctx.fill();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `800 ${Math.round(22 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.fillText("snapera", w / 2, 864 * sy);
    const cell = 15 * sx;
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < Math.ceil(w / cell); c++) {
        ctx.fillStyle = ((r + c) % 2 === 0) ? "#ffffff" : "#0a0a0d";
        ctx.fillRect(c * cell, (922 + r * 18) * sy, cell + 0.5, 19 * sy);
      }
    }
    ctx.restore();
    return;
  }

  if (t === "social_music3") {
    ctx.save();
    // Top minimal player chrome
    ctx.fillStyle = "#d4d4d8";
    ctx.font = `700 ${Math.round(14 * sx)}px sans-serif`;
    ctx.textAlign = "left"; ctx.fillText("⌄", 24 * sx, 26 * sy);
    ctx.textAlign = "right"; ctx.fillText("•••", 336 * sx, 26 * sy);

    // Song title + artist + green heart
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#ffffff";
    ctx.font = `800 ${Math.round(20 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.fillText("GOLDEN HOUR", 26 * sx, 796 * sy);
    ctx.fillStyle = "#a1a1aa";
    ctx.font = `600 ${Math.round(13 * sx)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText("snapera studio", 26 * sx, 820 * sy);
    ctx.fillStyle = "#22c55e";
    ctx.textAlign = "right";
    ctx.font = `${Math.round(22 * sx)}px sans-serif`;
    ctx.fillText("♥", 334 * sx, 808 * sy);

    // Progress bar
    ctx.fillStyle = "#3f3f46";
    ctx.fillRect(26 * sx, 846 * sy, 308 * sx, 4 * sy);
    ctx.fillStyle = "#22c55e";
    ctx.fillRect(26 * sx, 846 * sy, 146 * sx, 4 * sy);
    ctx.beginPath(); ctx.arc(172 * sx, 848 * sy, 6 * sx, 0, Math.PI * 2); ctx.fill();

    // Transport controls
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = `700 ${Math.round(18 * sx)}px sans-serif`;
    ctx.fillStyle = "#22c55e"; ctx.fillText("⇄", 46 * sx, 902 * sy);
    ctx.fillStyle = "#ffffff"; ctx.fillText("⏮", 108 * sx, 902 * sy);
    ctx.beginPath(); ctx.arc(180 * sx, 900 * sy, 24 * sx, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#09090c";
    ctx.fillRect(172 * sx, 890 * sy, 5 * sx, 20 * sy);
    ctx.fillRect(183 * sx, 890 * sy, 5 * sx, 20 * sy);
    ctx.fillStyle = "#ffffff";
    ctx.fillText("⏭", 252 * sx, 902 * sy);
    ctx.fillText("↻", 314 * sx, 902 * sy);
    ctx.restore();
    return;
  }

  if (t === "ed_dark_date2") {
    ctx.save();
    // Top minimal X mark
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 3 * sx;
    ctx.beginPath();
    ctx.moveTo(164 * sx, 16 * sy); ctx.lineTo(196 * sx, 38 * sy);
    ctx.moveTo(196 * sx, 16 * sy); ctx.lineTo(164 * sx, 38 * sy);
    ctx.stroke();

    // Center micro quote between the 2 photos
    ctx.fillStyle = "#e4e4e7";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `700 ${Math.round(10.5 * sx)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText("WHO WOULD HAVE THOUGHT I'D GET YOU", w / 2, 460 * sy);

    // Date stamp & brand at bottom
    const now = new Date();
    const dt = `${String(now.getDate()).padStart(2,"0")} ${String(now.getMonth()+1).padStart(2,"0")} ${now.getFullYear()}`;
    ctx.fillStyle = "#a1a1aa";
    ctx.font = `700 ${Math.round(12 * sx)}px monospace`;
    ctx.fillText(`${dt}  •  snapera`, w / 2, 916 * sy);
    ctx.restore();
    return;
  }

  if (t === "tkt_receipt3") {
    ctx.save();
    ctx.fillStyle = "#18181b";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `800 ${Math.round(14 * sx)}px monospace`;
    ctx.fillText("SNAPERA", w / 2, 34 * sy);
    ctx.font = `800 ${Math.round(42 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.fillText("♥ RECEIPT ♥", w / 2, 74 * sy);

    // Dashed rules
    ctx.strokeStyle = "#71717a";
    ctx.lineWidth = 1.5 * sx;
    ctx.setLineDash([6 * sx, 5 * sx]);
    ctx.beginPath();
    ctx.moveTo(24 * sx, 108 * sy); ctx.lineTo(336 * sx, 108 * sy);
    ctx.moveTo(24 * sx, 134 * sy); ctx.lineTo(336 * sx, 134 * sy);
    ctx.moveTo(24 * sx, 204 * sy); ctx.lineTo(336 * sx, 204 * sy);
    ctx.moveTo(24 * sx, 834 * sy); ctx.lineTo(336 * sx, 834 * sy);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.textAlign = "left";
    ctx.font = `700 ${Math.round(11 * sx)}px monospace`;
    ctx.fillText("QTY      ITEMS", 28 * sx, 121 * sy);
    ctx.font = `600 ${Math.round(11 * sx)}px monospace`;
    ctx.fillText("99 ×     INSIDE JOKES", 28 * sx, 152 * sy);
    ctx.fillText("1  ×     QUALITY TIME", 28 * sx, 170 * sy);
    ctx.fillText("∞  ×     HAPPINESS", 28 * sx, 188 * sy);

    ctx.textAlign = "center";
    ctx.font = `700 ${Math.round(11 * sx)}px monospace`;
    ctx.fillText("••• SEE YOU IN THE NEXT FRAME! •••", w / 2, 854 * sy);

    // Full-width crisp barcode
    for (let bx = 28; bx < 330; bx += 5) {
      const bw = ((bx * 11) % 4 === 0) ? 3.6 : ((bx * 5) % 3 === 0 ? 2.2 : 1.2);
      ctx.fillRect(bx * sx, 872 * sy, bw * sx, 64 * sy);
    }
    ctx.restore();
    return;
  }

  if (t === "cl_navy_gold3") {
    ctx.save();
    ctx.fillStyle = "#e5d3a3";
    ctx.strokeStyle = "#e5d3a3";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `italic 700 ${Math.round(38 * sx)}px Georgia, serif`;
    ctx.fillText("Snapera", w / 2, 792 * sy);
    ctx.font = `italic 600 ${Math.round(28 * sx)}px Georgia, serif`;
    ctx.fillText("♡  &  Memories  ♡", w / 2, 842 * sy);
    const now = new Date();
    const dt = `${String(now.getDate()).padStart(2,"0")}.${String(now.getMonth()+1).padStart(2,"0")}.${now.getFullYear()}`;
    ctx.font = `600 ${Math.round(13 * sx)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText(dt, w / 2, 888 * sy);
    ctx.font = `italic 500 ${Math.round(11 * sx)}px Georgia, serif`;
    ctx.fillText("#SnaperaMoments • @snapera.studio", w / 2, 916 * sy);
    ctx.restore();
    return;
  }

  if (t === "news_story3") {
    ctx.save();
    ctx.fillStyle = "#18181b";
    ctx.strokeStyle = "#18181b";
    // Top thin masthead strip
    ctx.lineWidth = 2 * sx;
    ctx.beginPath();
    ctx.moveTo(22 * sx, 22 * sy); ctx.lineTo(338 * sx, 22 * sy);
    ctx.moveTo(22 * sx, 56 * sy); ctx.lineTo(338 * sx, 56 * sy);
    ctx.stroke();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `italic 700 ${Math.round(14 * sx)}px Georgia, serif`;
    ctx.fillText("✳  SNAPERA PRESS  ✳", w / 2, 39 * sy);

    // Headline
    ctx.font = `700 ${Math.round(9 * sx)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText("SPECIAL EDITION", w / 2, 72 * sy);
    ctx.textAlign = "left"; ctx.fillText("VOL. 01, NO. 4", 22 * sx, 84 * sy);
    ctx.textAlign = "right"; ctx.fillText("2026", 338 * sx, 84 * sy);
    ctx.textAlign = "center";
    ctx.font = `italic 700 ${Math.round(24 * sx)}px Georgia, serif`;
    ctx.fillText("Capture your", w / 2, 88 * sy);
    ctx.font = `900 ${Math.round(35 * sx)}px Georgia, serif`;
    ctx.fillText("STORY TODAY", w / 2, 122 * sy);
    ctx.lineWidth = 3 * sx;
    ctx.beginPath(); ctx.moveTo(22 * sx, 142 * sy); ctx.lineTo(338 * sx, 142 * sy); ctx.stroke();

    // Mid black editorial callout box between slot 1 and slot 2
    ctx.fillStyle = "#18181b";
    ctx.fillRect(22 * sx, 354 * sy, 114 * sx, 46 * sy);
    ctx.fillStyle = "#ffffff";
    ctx.font = `800 ${Math.round(12 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.fillText("WRITE YOUR", 79 * sx, 369 * sy);
    ctx.fillText("OWN STORY", 79 * sx, 386 * sy);
    ctx.fillStyle = "#3f3f46";
    ctx.textAlign = "left";
    ctx.font = `italic 600 ${Math.round(9.5 * sx)}px Georgia, serif`;
    ctx.fillText("Every day holds moments that will", 146 * sx, 364 * sy);
    ctx.fillText("never come again. This is your canvas", 146 * sx, 377 * sy);
    ctx.fillText("to capture parts of your story.", 146 * sx, 390 * sy);

    // Bottom paragraph + black newspaper footer bar
    ctx.fillStyle = "#27272a";
    ctx.font = `italic 600 ${Math.round(10 * sx)}px Georgia, serif`;
    ctx.fillText("Time moves quickly. What feels ordinary today", 22 * sx, 832 * sy);
    ctx.fillText("becomes deeply meaningful tomorrow. Keep every", 22 * sx, 848 * sy);
    ctx.fillText("laugh, smile, and warm moment right here.", 22 * sx, 864 * sy);

    ctx.fillStyle = "#18181b";
    ctx.fillRect(22 * sx, 892 * sy, 316 * sx, 32 * sy);
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = `700 ${Math.round(11 * sx)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText("PHOTOBOOTH   ✳   SNAPERA   ✳   NEWSPAPER", w / 2, 908 * sy);
    ctx.restore();
    return;
  }

  if (t === "tkt_nutrition2") {
    ctx.save();
    ctx.fillStyle = "#18181b";
    // Top barcode
    for (let bx = 26; bx < 334; bx += 6) {
      const bw = ((bx * 9) % 4 === 0) ? 4 : 2;
      ctx.fillRect(bx * sx, 22 * sy, bw * sx, 46 * sy);
    }
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.font = `800 ${Math.round(21 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.fillText("SERVING SIZE: 1 HEART", 24 * sx, 92 * sy);
    ctx.fillRect(24 * sx, 108 * sy, 312 * sx, 4 * sy);
    ctx.font = `700 ${Math.round(10 * sx)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText("INGREDIENTS: LOVE, LAUGHTER, WARM HUGS,", 24 * sx, 128 * sy);
    ctx.fillText("HONEST COMMUNICATION, PATIENCE, SHARED", 24 * sx, 144 * sy);
    ctx.fillText("DREAMS & PURE HAPPINESS.", 24 * sx, 160 * sy);

    // Bottom nutrition block
    ctx.font = `900 ${Math.round(26 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.fillText("NUTRITION", 24 * sx, 786 * sy);
    ctx.fillRect(24 * sx, 804 * sy, 312 * sx, 6 * sy);
    ctx.font = `700 ${Math.round(12 * sx)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText("LOVE", 28 * sx, 826 * sy); ctx.textAlign = "right"; ctx.fillText("100%", 332 * sx, 826 * sy);
    ctx.textAlign = "left"; ctx.fillText("TRUST & HAPPINESS", 28 * sx, 846 * sy); ctx.textAlign = "right"; ctx.fillText("∞%", 332 * sx, 846 * sy);
    ctx.fillRect(24 * sx, 862 * sy, 312 * sx, 3 * sy);
    ctx.textAlign = "center";
    ctx.font = `800 ${Math.round(14 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.fillText("snapera", w / 2, 886 * sy);
    ctx.font = `700 ${Math.round(9.5 * sx)}px monospace`;
    ctx.fillText("BEST BEFORE: NEVER • MADE WITH 100% SINCERITY", w / 2, 910 * sy);
    ctx.fillStyle = "#dc2626";
    ctx.font = `800 ${Math.round(10 * sx)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText("KEEP STORED IN EACH OTHER'S HEART", w / 2, 932 * sy);
    ctx.restore();
    return;
  }

  if (t === "tkt_kraft_cinema3") {
    ctx.save();
    // Top distressed brown cinema ticket box
    ctx.strokeStyle = "#7c5230";
    ctx.fillStyle = "#7c5230";
    ctx.lineWidth = 2 * sx;
    ctx.strokeRect(24 * sx, 22 * sy, 312 * sx, 122 * sy);
    ctx.lineWidth = 1 * sx;
    ctx.strokeRect(30 * sx, 28 * sy, 300 * sx, 110 * sy);
    ctx.beginPath();
    ctx.moveTo(64 * sx, 28 * sy); ctx.lineTo(64 * sx, 138 * sy);
    ctx.moveTo(296 * sx, 28 * sy); ctx.lineTo(296 * sx, 138 * sy);
    ctx.moveTo(64 * sx, 112 * sy); ctx.lineTo(296 * sx, 112 * sy);
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `900 ${Math.round(33 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.fillText("CINEMA", w / 2, 56 * sy);
    ctx.fillText("TICKET", w / 2, 90 * sy);
    ctx.font = `800 ${Math.round(14 * sx)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText("ADMIT ONE", w / 2, 125 * sy);

    // Vertical serial numbers
    ctx.save(); ctx.translate(47 * sx, 83 * sy); ctx.rotate(-Math.PI / 2);
    ctx.font = `700 ${Math.round(11 * sx)}px monospace`; ctx.fillText("45612389", 0, 0); ctx.restore();
    ctx.save(); ctx.translate(313 * sx, 83 * sy); ctx.rotate(Math.PI / 2);
    ctx.font = `700 ${Math.round(11 * sx)}px monospace`; ctx.fillText("45612389", 0, 0); ctx.restore();

    // Bottom stub + vertical barcode
    const now = new Date();
    ctx.textAlign = "left";
    ctx.font = `700 ${Math.round(12 * sx)}px monospace`;
    ctx.fillText(`${String(now.getDate()).padStart(2,"0")}/${String(now.getMonth()+1).padStart(2,"0")}/${String(now.getFullYear()).slice(-2)}`, 24 * sx, 792 * sy);
    for (let by = 816; by < 932; by += 6) {
      const bh = ((by * 7) % 3 === 0) ? 3.5 : 1.8;
      ctx.fillRect(24 * sx, by * sy, 68 * sx, bh * sy);
    }

    // Right mini ticket badge
    ctx.fillStyle = "#f5ead6";
    ctx.strokeStyle = "#7c5230";
    ctx.lineWidth = 2 * sx;
    ctx.fillRect(116 * sx, 788 * sy, 220 * sx, 144 * sy);
    ctx.strokeRect(116 * sx, 788 * sy, 220 * sx, 144 * sy);
    ctx.fillStyle = "#7c5230";
    ctx.textAlign = "center";
    ctx.font = `900 ${Math.round(24 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.fillText("CINEMA TICKET", 226 * sx, 826 * sy);
    ctx.font = `700 ${Math.round(12 * sx)}px sans-serif`;
    ctx.fillText("★ ★ ★ ★ ★ ★", 226 * sx, 854 * sy);
    ctx.font = `800 ${Math.round(13 * sx)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText("ADMIT ONE • SNAPERA", 226 * sx, 882 * sy);
    ctx.fillStyle = "#991b1b";
    ctx.font = `italic 800 ${Math.round(18 * sx)}px Georgia, serif`;
    ctx.fillText("Photo Star", 226 * sx, 912 * sy);
    ctx.restore();
    return;
  }

  if (t === "news_breaking4") {
    ctx.save();
    ctx.fillStyle = "#27272a";
    ctx.strokeStyle = "#27272a";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `900 ${Math.round(40 * sx)}px Georgia, serif`;
    ctx.fillText("Breaking News", w / 2, 46 * sy);
    ctx.lineWidth = 2 * sx;
    ctx.beginPath(); ctx.moveTo(22 * sx, 74 * sy); ctx.lineTo(338 * sx, 74 * sy); ctx.stroke();

    ctx.font = `700 ${Math.round(9.5 * sx)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText("SPECIAL EDITION   ✳   SNAPERA STUDIOS   ✳   2026", w / 2, 92 * sy);

    ctx.font = `900 ${Math.round(28 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.fillText("THE MAIN CHARACTER", w / 2, 134 * sy);
    ctx.fillText("IN THIS TOWN  📍", w / 2, 168 * sy);
    ctx.restore();
    return;
  }

  if (t === "tkt_blue_movie4") {
    ctx.save();
    ctx.strokeStyle = "#b91c1c";
    ctx.lineWidth = 1.6 * sx;
    ctx.strokeRect(36 * sx, 34 * sy, 288 * sx, 892 * sy);

    ctx.fillStyle = "#b91c1c";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `italic 800 ${Math.round(40 * sx)}px Georgia, serif`;
    ctx.fillText("Movie", w / 2, 66 * sy);
    ctx.fillStyle = "#1e4e8c";
    ctx.font = `700 ${Math.round(11 * sx)}px sans-serif`;
    ctx.fillText("★  ★  ★", w / 2, 92 * sy);

    // Info table
    ctx.strokeStyle = "#b91c1c";
    ctx.lineWidth = 1.2 * sx;
    ctx.strokeRect(42 * sx, 104 * sy, 276 * sx, 44 * sy);
    ctx.beginPath();
    ctx.moveTo(186 * sx, 104 * sy); ctx.lineTo(186 * sx, 148 * sy);
    ctx.moveTo(252 * sx, 104 * sy); ctx.lineTo(252 * sx, 148 * sy);
    ctx.stroke();

    ctx.fillStyle = "#b91c1c";
    ctx.font = `700 ${Math.round(11 * sx)}px Georgia, serif`;
    ctx.fillText("Snapera • 19:30", 114 * sx, 126 * sy);
    ctx.font = `700 ${Math.round(9 * sx)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText("Row", 219 * sx, 115 * sy); ctx.fillText("Seat", 285 * sx, 115 * sy);
    ctx.font = `800 ${Math.round(17 * sx)}px monospace`;
    ctx.fillText("01", 219 * sx, 134 * sy); ctx.fillText("23", 285 * sx, 134 * sy);

    // Footer
    ctx.fillStyle = "#1e4e8c";
    ctx.font = `800 ${Math.round(8.5 * sx)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText("THANK YOU ★ SEE YOU AGAIN ★ THANK YOU ★ SEE YOU AGAIN", w / 2, 886 * sy);
    ctx.fillStyle = "#b91c1c";
    ctx.font = `900 ${Math.round(18 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.fillText("★  ADMIT MORE  ★", w / 2, 910 * sy);
    ctx.restore();
    return;
  }

  if (t === "th_diner_checker4") {
    ctx.save();
    ctx.fillStyle = "#dc2626";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.save();
    ctx.translate(w / 2, 82 * sy);
    ctx.rotate(-0.04);
    ctx.font = `900 ${Math.round(11 * sx)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillStyle = "#18181b";
    ctx.fillText("SNAPERA DINER CLUB", 0, -22 * sy);
    ctx.fillStyle = "#dc2626";
    ctx.font = `italic 900 ${Math.round(32 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.fillText("GOOD VIBES!", 0, 4 * sy);
    ctx.restore();

    // Cute retro diner yellow sparkles on corners
    ctx.fillStyle = "#fde047";
    ctx.strokeStyle = "#18181b";
    ctx.lineWidth = 2 * sx;
    [
      { x: 38, y: 74, r: 13 },
      { x: 322, y: 92, r: 14 },
      { x: 328, y: 316, r: 12 },
      { x: 32, y: 506, r: 12 },
      { x: 326, y: 702, r: 14 }
    ].forEach(sp => {
      drawStarPolygon(ctx, sp.x * sx, sp.y * sy, 4, sp.r * sx, sp.r * 0.34 * sx);
      ctx.fill();
      ctx.stroke();
    });

    ctx.fillStyle = "#dc2626";
    ctx.font = `800 ${Math.round(16 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.fillText("★  snapera  ★", w / 2, 902 * sy);
    ctx.restore();
    return;
  }

  if (t === "th_ocean_scrap4") {
    ctx.save();
    ctx.fillStyle = "#1d4ed8";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `800 ${Math.round(28 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.fillText("snapera", w / 2, 46 * sy);
    ctx.font = `italic 700 ${Math.round(17 * sx)}px Georgia, serif`;
    ctx.fillText("painted blue moments", w / 2, 78 * sy);

    // Cobalt star doodles + 2026 sticker badge
    ctx.strokeStyle = "#2563eb";
    ctx.lineWidth = 2.5 * sx;
    drawStarPolygon(ctx, 56 * sx, 118 * sy, 5, 22 * sx, 9 * sx); ctx.stroke();
    drawStarPolygon(ctx, 310 * sx, 892 * sy, 5, 26 * sx, 11 * sx);
    ctx.fillStyle = "#2563eb"; ctx.fill();
    ctx.fillStyle = "#ffffff";
    drawStarPolygon(ctx, 310 * sx, 892 * sy, 5, 13 * sx, 5 * sx); ctx.fill();

    // Cutout "2026" pills overlapping middle
    ctx.fillStyle = "#1d4ed8";
    ctx.fillRect(22 * sx, 502 * sy, 76 * sx, 28 * sy);
    ctx.fillStyle = "#ffffff";
    ctx.font = `800 ${Math.round(16 * sx)}px monospace`;
    ctx.fillText("2026", 60 * sx, 517 * sy);

    // Blue "!!" badge on right
    ctx.fillStyle = "#2563eb";
    ctx.font = `900 ${Math.round(32 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.fillText("!!", 326 * sx, 332 * sy);

    ctx.fillStyle = "#1d4ed8";
    ctx.font = `700 ${Math.round(12 * sx)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText("everyday • everynight • snapera", 150 * sx, 920 * sy);
    ctx.restore();
    return;
  }

  if (t === "film_retro_tv4") {
    ctx.save();
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `800 ${Math.round(28 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.fillText("snapera", w / 2, 38 * sy);
    // Subtle glossy CRT screen inner bezel highlight
    layout.slots.forEach(slot => {
      ctx.save();
      clipSlotShape(ctx, slot, sx, sy);
      ctx.strokeStyle = "rgba(255,255,255,0.22)";
      ctx.lineWidth = 3 * sx;
      ctx.stroke();
      ctx.restore();
    });
    ctx.restore();
    return;
  }

  if (t === "th_blue_doodle3") {
    ctx.save();
    const now = new Date();
    ctx.fillStyle = "#1e3a8a";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `700 ${Math.round(14 * sx)}px monospace`;
    ctx.fillText(`${String(now.getDate()).padStart(2,"0")}/${String(now.getMonth()+1).padStart(2,"0")}/${String(now.getFullYear()).slice(-2)}`, w / 2, 32 * sy);

    // Cute pastel stars & blue heart doodles
    ctx.fillStyle = "#fde047";
    ctx.strokeStyle = "#1e3a8a";
    ctx.lineWidth = 2.2 * sx;
    [{ x: 46, y: 66, r: 16 }, { x: 314, y: 72, r: 15 }, { x: 320, y: 368, r: 14 }, { x: 44, y: 626, r: 14 }].forEach(st => {
      drawStarPolygon(ctx, st.x * sx, st.y * sy, 5, st.r * sx, st.r * 0.48 * sx);
      ctx.fill(); ctx.stroke();
    });

    // Cute pill badges
    ctx.fillStyle = "#1d4ed8";
    ctx.font = `900 ${Math.round(22 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.fillText("★ Cute ★", 180 * sx, 76 * sy);
    ctx.fillStyle = "#1e3a8a";
    ctx.font = `900 ${Math.round(30 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.fillText("SNAPERA", w / 2, 916 * sy);
    ctx.restore();
    return;
  }

  if (t === "th_wavy_white3" || t === "th_wavy_navy3") {
    const isNavy = t === "th_wavy_navy3";
    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = isNavy ? "#facc15" : "#283593";
    ctx.font = `900 ${Math.round(24 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.fillText("SNAPERA", w / 2, 38 * sy);
    ctx.font = `800 ${Math.round(20 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.fillText("PHOTOBOX", w / 2, 66 * sy);

    // Footer LOVE YOURSELF
    ctx.fillStyle = isNavy ? "#facc15" : "#283593";
    ctx.font = `900 ${Math.round(30 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.fillText("✿ LOVE ✿", w / 2, 874 * sy);
    ctx.fillStyle = isNavy ? "#ec4899" : "#283593";
    ctx.font = `900 ${Math.round(32 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.fillText("YOURSELF", w / 2, 912 * sy);
    ctx.restore();
    return;
  }

  if (t === "tkt_red_stamp3") {
    ctx.save();
    ctx.fillStyle = "#b91c1c";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `italic 600 ${Math.round(26 * sx)}px Georgia, serif`;
    ctx.fillText("A Box Of Memories", w / 2, 114 * sy);
    ctx.fillStyle = "#451a03";
    ctx.font = `900 ${Math.round(38 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.fillText("snapera", w / 2, 868 * sy);
    ctx.restore();
    return;
  }

  if (t === "th_ruby_arch3") {
    ctx.save();
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `900 ${Math.round(34 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.fillText("SNAPERA", w / 2, 48 * sy);
    // Subtle inner white arch hairline
    layout.slots.forEach(slot => {
      ctx.save();
      clipSlotShape(ctx, slot, sx, sy);
      ctx.strokeStyle = "rgba(255,255,255,0.45)";
      ctx.lineWidth = 2.5 * sx;
      ctx.stroke();
      ctx.restore();
    });
    // Cream ribbon bow accent at bottom-right
    ctx.fillStyle = "#fef3c7";
    ctx.beginPath(); ctx.ellipse(300 * sx, 896 * sy, 24 * sx, 12 * sx, -0.35, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(326 * sx, 896 * sy, 24 * sx, 12 * sx, 0.35, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#f59e0b";
    ctx.beginPath(); ctx.arc(313 * sx, 896 * sy, 7 * sx, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    return;
  }

  if (t === "social_playlist_dark3" || t === "social_playlist_light3") {
    const isDarkCard = t === "social_playlist_dark3";
    ctx.save();
    // Top header outside card
    ctx.fillStyle = isDarkCard ? "#27272a" : "#ffffff";
    ctx.strokeStyle = isDarkCard ? "#27272a" : "#ffffff";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.font = `700 ${Math.round(16 * sx)}px Georgia, serif`;
    ctx.fillText("Snapera's Playlist", 28 * sx, 48 * sy);
    ctx.lineWidth = 1.5 * sx;
    ctx.beginPath(); ctx.moveTo(196 * sx, 48 * sy); ctx.lineTo(334 * sx, 48 * sy); ctx.stroke();

    // Song title & player controls inside card
    const txtCol = isDarkCard ? "#ffffff" : "#27272a";
    const subCol = isDarkCard ? "#d4d4d8" : "#71717a";
    ctx.fillStyle = txtCol;
    ctx.font = `700 ${Math.round(11 * sx)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText("ABOUT YOU", 44 * sx, 804 * sy);
    ctx.fillStyle = subCol;
    ctx.font = `600 ${Math.round(10 * sx)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText("Snapera Studio", 44 * sx, 820 * sy);

    // Progress bar
    ctx.fillStyle = isDarkCard ? "#71717a" : "#d4d4d8";
    ctx.fillRect(44 * sx, 838 * sy, 272 * sx, 3 * sy);
    ctx.fillStyle = txtCol;
    ctx.fillRect(44 * sx, 838 * sy, 62 * sx, 3 * sy);
    ctx.beginPath(); ctx.arc(106 * sx, 839.5 * sy, 5.5 * sx, 0, Math.PI * 2); ctx.fill();

    // Controls
    ctx.textAlign = "center";
    ctx.font = `700 ${Math.round(16 * sx)}px sans-serif`;
    ctx.fillText("⇄", 64 * sx, 876 * sy);
    ctx.fillText("⏮", 118 * sx, 876 * sy);
    ctx.beginPath(); ctx.arc(180 * sx, 876 * sy, 20 * sx, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = isDarkCard ? "#4b4b4f" : "#ffffff";
    ctx.beginPath();
    ctx.moveTo(175 * sx, 867 * sy); ctx.lineTo(190 * sx, 876 * sy); ctx.lineTo(175 * sx, 885 * sy);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = txtCol;
    ctx.fillText("⏭", 242 * sx, 876 * sy);
    ctx.fillText("↻", 296 * sx, 876 * sy);
    ctx.restore();
    return;
  }

  if (t === "ed_cobalt_grad3") {
    ctx.save();
    ctx.fillStyle = "#1d4ed8";
    ctx.strokeStyle = "#1d4ed8";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.font = `900 ${Math.round(22 * sx)}px sans-serif`;
    ctx.fillText("✳", 32 * sx, 46 * sy);
    ctx.lineWidth = 1.6 * sx;
    ctx.beginPath(); ctx.moveTo(64 * sx, 46 * sy); ctx.lineTo(278 * sx, 46 * sy); ctx.stroke();
    ctx.textAlign = "right";
    ctx.font = `900 ${Math.round(14 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.fillText("1.0", 328 * sx, 46 * sy);

    ctx.textAlign = "center";
    ctx.font = `900 ${Math.round(42 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.fillText("EVERY", w / 2, 102 * sy);
    ctx.fillText("MOMENT", w / 2, 140 * sy);
    ctx.fillStyle = "#0f172a";
    ctx.font = `italic 800 ${Math.round(26 * sx)}px Georgia, serif`;
    ctx.fillText("matters", w / 2, 120 * sy);

    // Cobalt barcode
    ctx.fillStyle = "#1d4ed8";
    ctx.strokeRect(86 * sx, 174 * sy, 188 * sx, 40 * sy);
    for (let bx = 94; bx < 268; bx += 5) {
      const bw = ((bx * 7) % 3 === 0) ? 3 : 1.5;
      ctx.fillRect(bx * sx, 180 * sy, bw * sx, 28 * sy);
    }
    ctx.restore();
    return;
  }

  if (t === "th_kpop_scrap3") {
    ctx.save();
    // Top bubbly white title + green tape
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.font = `900 ${Math.round(44 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.fillText("SNAP", 24 * sx, 48 * sy);

    ctx.save();
    ctx.translate(150 * sx, 84 * sy);
    ctx.rotate(-0.08);
    ctx.fillStyle = "#16a34a";
    ctx.fillRect(-90 * sx, -14 * sy, 180 * sx, 28 * sy);
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = `800 ${Math.round(13 * sx)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText("SPECIAL MOMENTS", 0, 1 * sy);
    ctx.restore();

    // Red 5-star row between slot 1 and slot 2
    ctx.fillStyle = "#ef4444";
    for (let i = 0; i < 5; i++) {
      drawStarPolygon(ctx, (124 + i * 38) * sx, 366 * sy, 5, 11 * sx, 5 * sx);
      ctx.fill();
    }
    // Yellow squiggle on left
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 3 * sx;
    ctx.beginPath();
    ctx.moveTo(12 * sx, 330 * sy); ctx.lineTo(54 * sx, 342 * sy);
    ctx.lineTo(14 * sx, 356 * sy); ctx.lineTo(52 * sx, 370 * sy);
    ctx.stroke();

    // White shooting sparkle + red quote strip at bottom
    ctx.fillStyle = "#ffffff";
    drawStarPolygon(ctx, 56 * sx, 634 * sy, 4, 22 * sx, 6 * sx); ctx.fill();
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(114 * sx, 892 * sy, 220 * sx, 36 * sy);
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = `italic 800 ${Math.round(15 * sx)}px Georgia, serif`;
    ctx.fillText("YOU ARE MY STAR ★", 224 * sx, 910 * sy);

    ctx.fillStyle = "#facc15";
    ctx.font = `${Math.round(28 * sx)}px sans-serif`;
    ctx.fillText("♥", 56 * sx, 910 * sy);
    ctx.restore();
    return;
  }

  if (t === "th_hangtag3") {
    ctx.save();
    // Bubbly red-outlined header "snapera"
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `900 ${Math.round(44 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.lineWidth = 9 * sx;
    ctx.strokeStyle = "#dc2626";
    ctx.strokeText("snapera", w / 2, 106 * sy);
    ctx.fillStyle = "#ffffff";
    ctx.fillText("snapera", w / 2, 106 * sy);

    ctx.fillStyle = "#3f3f46";
    ctx.textAlign = "right";
    ctx.font = `700 ${Math.round(13 * sx)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText("vol. 1", 318 * sx, 144 * sy);

    // Number badges 01 (red), 02 (amber), 03 (red) + cute star stickers
    const badges = [
      { x: 64, y: 176, col: "#dc2626", txt: "01", sx: 298, sy: 392, scol: "#facc15" },
      { x: 296, y: 636, col: "#eab308", txt: "02", sx: 306, sy: 616, scol: "#059669" },
      { x: 64, y: 880, col: "#dc2626", txt: "03", sx: 320, sy: 822, scol: "#059669" }
    ];
    badges.forEach(b => {
      ctx.fillStyle = b.scol;
      drawStarPolygon(ctx, b.sx * sx, b.sy * sy, 5, 16 * sx, 8 * sx);
      ctx.fill();
      ctx.fillStyle = b.col;
      ctx.beginPath(); ctx.arc(b.x * sx, b.y * sy, 22 * sx, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "center";
      ctx.font = `900 ${Math.round(17 * sx)}px "Bricolage Grotesque", sans-serif`;
      ctx.fillText(b.txt, b.x * sx, b.y * sy + 1 * sy);
    });

    ctx.fillStyle = "#3f3f46";
    ctx.textAlign = "center";
    ctx.font = `700 ${Math.round(11 * sx)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText("#thenewlovelanguage • snapera", w / 2, 922 * sy);
    ctx.restore();
    return;
  }
}

const decorImgCache = {};
function ensureDecorImage(src, onLoadCb) {
  if (!src) return null;
  if (decorImgCache[src]) return decorImgCache[src];
  const img = new Image();
  img.onload = () => {
    decorImgCache[src] = img;
    if (onLoadCb) onLoadCb();
  };
  img.src = src;
  return null;
}

function drawTemplateDecorations(ctx, decorations, sx = 1, sy = 1, selectedDecorIdx = -1) {
  if (!decorations || !decorations.length) return;
  decorations.forEach((d, idx) => {
    const cx = d.x * sx;
    const cy = d.y * sy;
    const rot = ((d.rotation || 0) * Math.PI) / 180;
    const sz = (d.size || 48) * sx;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);

    let boxW = sz * 1.15;
    let boxH = sz * 1.15;

    if (d.kind === "image" && d.src) {
      const img = ensureDecorImage(d.src, () => {
        if (state.mode === "admin" && state.builder.mode === "editor") renderBuilderCanvas();
      });
      if (img && img.complete && img.naturalWidth > 0) {
        const aspect = img.naturalHeight / img.naturalWidth;
        const drawW = sz;
        const drawH = sz * aspect;
        boxW = drawW + 10 * sx;
        boxH = drawH + 10 * sy;
        ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
      }
    } else if (d.kind === "text") {
      ctx.font = `800 ${Math.round(sz)}px "Bricolage Grotesque", "Plus Jakarta Sans", sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = d.color || "#ffffff";
      const txt = d.content || "SNAPERA";
      const tw = ctx.measureText(txt).width;
      boxW = tw + 16 * sx;
      boxH = sz + 12 * sy;
      ctx.fillText(txt, 0, 0);
    } else {
      ctx.font = `${Math.round(sz)}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(d.content || "✨", 0, 0);
    }

    if (idx === selectedDecorIdx) {
      ctx.strokeStyle = "#ec4899";
      ctx.lineWidth = 2 * sx;
      ctx.setLineDash([5 * sx, 4 * sx]);
      ctx.strokeRect(-boxW / 2, -boxH / 2, boxW, boxH);
    }
    ctx.restore();
  });
}

function drawLayoutSchematic(canvas, layout) {
  const ctx = canvas.getContext("2d");
  const sx = canvas.width / layout.canvasW;
  const sy = canvas.height / layout.canvasH;

  drawThemeBackdrop(ctx, layout, canvas.width, canvas.height);

  layout.slots.forEach((slot, i) => {
    ctx.save();
    clipSlotShape(ctx, slot, sx, sy);
    ctx.fillStyle = (layout.themeId && layout.themeId.startsWith("th_")) ? "#9b879a" : "#c7dcf2";
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = "#ffffff";
    ctx.font = `800 ${Math.round(28 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const num = layout.isTwin ? (slot.sourceIdx + 1) : (i + 1);
    ctx.fillText(String(num), (slot.x + slot.w / 2) * sx, (slot.y + slot.h / 2) * sy);
  });

  drawThemeForeground(ctx, layout, canvas.width, canvas.height, false);

  if (layout.overlayDataUrl && overlayImgCache[layout.id]) {
    ctx.drawImage(overlayImgCache[layout.id], 0, 0, canvas.width, canvas.height);
  }
  if (layout.decorations && layout.decorations.length) {
    drawTemplateDecorations(ctx, layout.decorations, sx, sy, -1);
  }

  if (!layout.hasBuiltInFooter) {
    ctx.fillStyle = layout.customTextCol || "#12121a";
    ctx.font = `800 ${Math.round(18 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(layout.customFooter || state.admin.brandName, canvas.width / 2, canvas.height - 40 * sy);
  }
}

/* ================================================================
   10. SINGLE REAL CAMERA & ROCK-SOLID SELECTIVE RETAKE
   ================================================================ */
function initCaptureScreen() {
  const req = getRequiredShotCount();
  if (state.capturedPhotos.length !== req) {
    state.capturedPhotos = new Array(req).fill(null);
  }
  state.camera.isCapturing = false;
  state.camera.activeSlotIdx = -1;
  state.camera.mirror = state.admin.mirrorDefault;
  state.camera.facingMode = state.admin.facingModeDefault || "user";
  state.camera.sessionToken++;
  updateCameraUI();
  renderCapturePreview();
  startWebcam();
}

async function startWebcam() {
  stopWebcam();
  const statusChip = document.getElementById("camLiveStatusChip");
  const statusText = document.getElementById("camLiveStatusText");
  const fallback = document.getElementById("cameraFallbackOverlay");
  const video = document.getElementById("webcamVideo");

  statusText.textContent = "Menghubungkan Kamera...";
  try {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      throw new Error("Browser tidak mendukung akses kamera langsung.");
    }
    const stream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: state.camera.facingMode,
        width: { ideal: 1280 },
        height: { ideal: 960 }
      },
      audio: false
    });
    state.camera.stream = stream;
    state.camera.ready = true;
    video.srcObject = stream;
    await video.play().catch(() => {});
    fallback.classList.add("hidden");
    statusChip.className = "px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold flex items-center gap-1.5";
    statusText.textContent = state.camera.facingMode === "user" ? "Kamera Depan • LIVE" : "Kamera Belakang • LIVE";
    updateCameraUI();
  } catch (err) {
    state.camera.ready = false;
    statusChip.className = "px-3 py-1.5 rounded-full bg-rose-100 text-rose-700 text-xs font-extrabold flex items-center gap-1.5";
    statusText.textContent = "Kamera Tidak Aktif";
    document.getElementById("cameraErrorMsg").textContent =
      "Akses kamera belum diizinkan atau tidak terdeteksi. Klik Aktifkan Kamera, atau unggah foto langsung dari perangkat.";
    fallback.classList.remove("hidden");
    updateCameraUI();
  }
}

function stopWebcam() {
  cancelCaptureCountdown();
  if (state.camera.stream) {
    state.camera.stream.getTracks().forEach(t => t.stop());
    state.camera.stream = null;
  }
  state.camera.ready = false;
  const video = document.getElementById("webcamVideo");
  if (video) video.srcObject = null;
}

function cancelCaptureCountdown() {
  state.camera.sessionToken++;
  if (state.camera.countdownInterval) {
    clearInterval(state.camera.countdownInterval);
    state.camera.countdownInterval = null;
  }
  state.camera.isCapturing = false;
  state.camera.activeSlotIdx = -1;
  const ov = document.getElementById("countdownOverlay");
  if (ov) ov.classList.add("hidden");
}

function updateCameraUI() {
  document.getElementById("mirrorStateText").textContent = state.camera.mirror ? "ON" : "OFF";
  const video = document.getElementById("webcamVideo");
  if (video) video.style.transform = `scaleX(${state.camera.mirror ? -1 : 1})`;

  const req = getRequiredShotCount();
  const filled = state.capturedPhotos.filter(Boolean).length;
  const nextEmpty = state.capturedPhotos.findIndex(p => !p);
  document.getElementById("captureProgressBadge").textContent = `${filled} / ${req}`;
  document.getElementById("btnRetakeAll").classList.toggle("hidden", filled === 0 || state.camera.isCapturing);

  const allDone = filled === req;
  document.getElementById("btnGoToEditor").disabled = !allDone || state.camera.isCapturing;
  document.getElementById("btnExpressSkip").disabled = !allDone || state.camera.isCapturing;
  document.getElementById("btnTriggerShutter").disabled = state.camera.isCapturing || allDone || !state.camera.ready;
  document.getElementById("btnSingleShot").disabled = state.camera.isCapturing || allDone || !state.camera.ready;

  const banner = document.getElementById("captureStatusBanner");
  if (state.camera.isCapturing && state.camera.activeSlotIdx >= 0) {
    const isRetaking = Boolean(state.capturedPhotos[state.camera.activeSlotIdx]);
    banner.textContent = isRetaking
      ? `Retake Foto #${state.camera.activeSlotIdx + 1} — Bersiap...`
      : `Bersiap untuk Foto #${state.camera.activeSlotIdx + 1} dari ${req}...`;
  } else if (allDone) {
    banner.textContent = "Semua foto lengkap! Ketuk Retake #N atau lanjut.";
    document.getElementById("btnShutterLabel").textContent = "Foto Lengkap ✓";
  } else if (!state.camera.ready) {
    banner.textContent = "Aktifkan kamera atau unggah foto untuk memulai";
    document.getElementById("btnShutterLabel").textContent = "Menunggu Kamera";
  } else {
    banner.textContent = `Siap untuk Foto ${nextEmpty + 1} dari ${req}`;
    document.getElementById("btnShutterLabel").textContent = filled === 0 ? "Ambil Semua Otomatis" : `Lanjutkan Sisa (${req - filled})`;
  }
}

function captureWebcamFrameToDataURL() {
  const video = document.getElementById("webcamVideo");
  const vw = video.videoWidth || 1280;
  const vh = video.videoHeight || 960;
  const off = document.createElement("canvas");
  off.width = 960;
  off.height = 720;
  const ctx = off.getContext("2d");

  ctx.save();
  ctx.translate(off.width / 2, off.height / 2);
  if (state.camera.mirror) ctx.scale(-1, 1);
  const scale = Math.max(off.width / vw, off.height / vh);
  ctx.drawImage(video, -(vw * scale) / 2, -(vh * scale) / 2, vw * scale, vh * scale);
  ctx.restore();
  return off.toDataURL("image/jpeg", 0.92);
}

function runSingleCountdown(slotIndex, seconds = state.admin.initialCountdown) {
  return new Promise((resolve) => {
    const token = state.camera.sessionToken;
    state.camera.activeSlotIdx = slotIndex;
    updateCameraUI();
    renderCapturePreview();

    const overlay = document.getElementById("countdownOverlay");
    const numEl = document.getElementById("countdownNumber");
    overlay.classList.remove("hidden");

    let count = Math.max(1, seconds);
    numEl.textContent = count;
    playTone(660, 0.08);

    state.camera.countdownInterval = setInterval(() => {
      if (token !== state.camera.sessionToken || state.screen !== "capture") {
        clearInterval(state.camera.countdownInterval);
        state.camera.countdownInterval = null;
        overlay.classList.add("hidden");
        resolve(false);
        return;
      }
      count--;
      if (count > 0) {
        numEl.textContent = count;
        playTone(660, 0.08);
      } else {
        clearInterval(state.camera.countdownInterval);
        state.camera.countdownInterval = null;
        overlay.classList.add("hidden");

        const flash = document.getElementById("flashOverlay");
        flash.classList.remove("hidden", "shutter-flash");
        void flash.offsetWidth;
        flash.classList.add("shutter-flash");
        playShutterSound();

        const dataUrl = captureWebcamFrameToDataURL();
        loadImageObj(dataUrl).then(imgObj => {
          if (token !== state.camera.sessionToken) return resolve(false);
          state.capturedPhotos[slotIndex] = { src: dataUrl, img: imgObj };
          renderCapturePreview();
          updateCameraUI();
          setTimeout(() => {
            flash.classList.add("hidden");
            resolve(true);
          }, 340);
        });
      }
    }, 850);
  });
}

async function runAutoCaptureSequence() {
  if (state.camera.isCapturing || !state.camera.ready) return;
  state.camera.isCapturing = true;
  const token = state.camera.sessionToken;
  updateCameraUI();
  const req = getRequiredShotCount();
  for (let i = 0; i < req; i++) {
    if (token !== state.camera.sessionToken || state.screen !== "capture") break;
    if (!state.capturedPhotos[i]) {
      const ok = await runSingleCountdown(i, state.admin.initialCountdown);
      if (!ok) break;
    }
  }
  if (token === state.camera.sessionToken) {
    state.camera.isCapturing = false;
    state.camera.activeSlotIdx = -1;
    updateCameraUI();
    renderCapturePreview();
    if (state.admin.flowMode === "express" && state.capturedPhotos.every(Boolean)) {
      showToast("Mode Express aktif — langsung menuju Review & Unduh!", "info");
      setTimeout(() => {
        if (state.screen === "capture") prepareDefaultEditorStateAndGo("review");
      }, 800);
    }
  }
}

async function runSingleNextShot() {
  if (state.camera.isCapturing || !state.camera.ready) return;
  const nextIdx = state.capturedPhotos.findIndex(p => !p);
  if (nextIdx === -1) return;
  state.camera.isCapturing = true;
  const token = state.camera.sessionToken;
  updateCameraUI();
  await runSingleCountdown(nextIdx, state.admin.initialCountdown);
  if (token === state.camera.sessionToken) {
    state.camera.isCapturing = false;
    state.camera.activeSlotIdx = -1;
    updateCameraUI();
    renderCapturePreview();
  }
}

async function retakeSpecificSlot(slotIdx) {
  if (state.camera.isCapturing) return;
  if (!state.camera.ready) {
    showToast("Aktifkan kamera terlebih dahulu untuk retake.", "warn");
    return;
  }
  state.camera.isCapturing = true;
  const token = state.camera.sessionToken;
  updateCameraUI();
  showToast(`Retake Foto #${slotIdx + 1} — bersiap di depan kamera!`, "info");
  await runSingleCountdown(slotIdx, state.admin.initialCountdown);
  if (token === state.camera.sessionToken) {
    state.camera.isCapturing = false;
    state.camera.activeSlotIdx = -1;
    updateCameraUI();
    renderCapturePreview();
    showToast(`Foto #${slotIdx + 1} berhasil diperbarui!`, "success");
  }
}

function renderCapturePreview() {
  const layout = getCurrentLayout();
  const canvas = document.getElementById("capturePreviewCanvas");
  const ctx = canvas.getContext("2d");
  const sx = canvas.width / layout.canvasW;
  const sy = canvas.height / layout.canvasH;

  drawThemeBackdrop(ctx, layout, canvas.width, canvas.height);

  layout.slots.forEach((slot, i) => {
    const photoIdx = layout.isTwin ? slot.sourceIdx : i;
    const entry = state.capturedPhotos[photoIdx];
    ctx.save();
    clipSlotShape(ctx, slot, sx, sy);
    ctx.clip();
    if (entry && entry.img) {
      drawCoverImage(ctx, entry.img, slot.x * sx, slot.y * sy, slot.w * sx, slot.h * sy);
    } else {
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.fillStyle = "#d4d4d8";
      ctx.font = `800 ${Math.round(22 * sx)}px "Bricolage Grotesque", sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(String(photoIdx + 1), (slot.x + slot.w / 2) * sx, (slot.y + slot.h / 2) * sy);
    }
    ctx.restore();

    // Highlight slot currently being captured / retaken
    if (state.camera.activeSlotIdx === photoIdx) {
      ctx.save();
      clipSlotShape(ctx, slot, sx, sy);
      ctx.strokeStyle = "#ec4899";
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.restore();
    }
  });

  drawThemeForeground(ctx, layout, canvas.width, canvas.height, false);

  const bar = document.getElementById("selectiveRetakeBar");
  bar.innerHTML = "";
  const req = getRequiredShotCount();
  for (let i = 0; i < req; i++) {
    const hasPhoto = Boolean(state.capturedPhotos[i]);
    const isActive = state.camera.activeSlotIdx === i;
    const btn = document.createElement("button");
    btn.disabled = !hasPhoto || state.camera.isCapturing;
    btn.className = `px-3 py-1.5 rounded-full text-[11px] font-extrabold transition ${
      isActive
        ? "bg-pink-600 text-white shadow retake-slot-pulse"
        : hasPhoto
          ? "bg-white shadow-sm text-[#12121a] hover:bg-pink-50 active:scale-95"
          : "bg-zinc-100 text-zinc-400 cursor-not-allowed"
    }`;
    btn.innerHTML = isActive ? `● Retake #${i + 1}...` : `↺ Retake #${i + 1}`;
    btn.addEventListener("click", () => retakeSpecificSlot(i));
    bar.appendChild(btn);
  }
}

function drawCoverImage(ctx, img, x, y, w, h, tf = null) {
  const cx = x + w / 2;
  const cy = y + h / 2;
  const baseScale = Math.max((w + 2) / img.width, (h + 2) / img.height);
  const scale = baseScale * (tf ? tf.scale : 1);
  const drawW = img.width * scale;
  const drawH = img.height * scale;

  ctx.save();
  ctx.translate(cx + (tf ? tf.offsetX : 0), cy + (tf ? tf.offsetY : 0));
  if (tf && tf.rotate) ctx.rotate((tf.rotate * Math.PI) / 180);
  if (tf && tf.flipX) ctx.scale(-1, 1);
  ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
  ctx.restore();
}

/* ================================================================
   11. STUDIO EDITOR 3-COLUMN ENGINE
   ================================================================ */
function prepareDefaultEditorStateAndGo(nextScreen) {
  const layout = getCurrentLayout();
  const validCount = Math.max(1, state.capturedPhotos.length);
  state.editor.slotAssignments = layout.slots.map((s, i) => (layout.isTwin ? s.sourceIdx : i % validCount));
  state.editor.slotTransforms = layout.slots.map(() => ({ scale: 1, rotate: 0, flipX: false, offsetX: 0, offsetY: 0 }));
  state.editor.selectedType = "slot";
  state.editor.selectedSlotIdx = 0;
  state.editor.selectedOverlayId = null;
  state.editor.activeWizTab = "photos";
  setScreen(nextScreen);
}

function initEditorScreen() {
  stopWebcam();
  setWizardTab(state.editor.activeWizTab);
  renderEditorPhotoGallery();
  renderEditorFilterGrid();
  renderEditorBgGrid();
  renderEditorStickerGrid();
  renderTextColorSwatches();
  syncLeftControls();
  renderEditorCanvas();
}

function setWizardTab(tabId) {
  state.editor.activeWizTab = tabId;
  const tabs = ["photos", "filter", "bg", "decor"];
  document.querySelectorAll(".wiz-tab").forEach(btn => {
    const active = btn.dataset.wizTab === tabId;
    btn.className = `wiz-tab py-2 px-1 rounded-xl text-[11px] font-bold transition flex flex-col items-center gap-0.5 ${
      active ? "bg-white text-[#12121a] shadow-sm" : "text-zinc-300 hover:text-white"
    }`;
  });
  document.querySelectorAll(".wiz-pane").forEach(p => p.classList.add("hidden"));
  const pane = document.getElementById(`wiz-${tabId}`);
  if (pane) pane.classList.remove("hidden");
  const idx = tabs.indexOf(tabId);
  document.getElementById("btnWizPrev").style.visibility = idx === 0 ? "hidden" : "visible";
  document.getElementById("btnWizNextLabel").textContent = idx === tabs.length - 1 ? "Review & Cetak" : "Lanjut";
}

function renderEditorPhotoGallery() {
  const gal = document.getElementById("editorPhotoGallery");
  gal.innerHTML = "";
  document.getElementById("activeSlotLabel").textContent = state.editor.selectedSlotIdx + 1;

  state.capturedPhotos.forEach((item, idx) => {
    if (!item) return;
    const card = document.createElement("div");
    card.draggable = true;
    card.className = "relative rounded-2xl overflow-hidden border-2 border-white hover:border-[#12121a] cursor-pointer transition shadow-sm";
    card.innerHTML = `
      <img src="${item.src}" alt="Foto ${idx + 1}" class="w-full aspect-[4/3] object-cover pointer-events-none" />
      <span class="absolute top-1.5 left-1.5 px-2 py-0.5 rounded-full bg-black/70 text-white text-[10px] font-bold">Foto #${idx + 1}</span>
    `;
    card.addEventListener("click", () => {
      playTone(540, 0.05);
      assignPhotoToSlot(state.editor.selectedSlotIdx, idx);
    });
    card.addEventListener("dragstart", (e) => e.dataTransfer.setData("text/plain", String(idx)));
    gal.appendChild(card);
  });
}

function assignPhotoToSlot(slotIdx, photoIdx) {
  const layout = getCurrentLayout();
  if (layout.isTwin) {
    const group = layout.slots[slotIdx].sourceIdx;
    layout.slots.forEach((s, i) => { if (s.sourceIdx === group) state.editor.slotAssignments[i] = photoIdx; });
  } else {
    state.editor.slotAssignments[slotIdx] = photoIdx;
  }
  renderEditorCanvas();
  showToast(`Foto #${photoIdx + 1} dipasang ke Slot ${slotIdx + 1}`, "info");
}

function renderEditorFilterGrid() {
  const grid = document.getElementById("editorFilterGrid");
  grid.innerHTML = "";
  const sampleSrc = state.capturedPhotos.find(Boolean)?.src || "";

  FILTERS.forEach(f => {
    const active = state.editor.filterId === f.id;
    const btn = document.createElement("button");
    btn.className = `p-1.5 rounded-2xl border-2 text-center transition relative ${
      active ? "border-[#12121a] bg-white shadow-md" : "border-transparent bg-white/70 hover:bg-white"
    }`;
    btn.innerHTML = `
      <div class="relative rounded-xl overflow-hidden aspect-[4/3] mb-1 bg-zinc-200">
        ${sampleSrc ? `<img src="${sampleSrc}" alt="${f.name}" class="w-full h-full object-cover" style="filter:${f.css}" />` : ''}
        ${active ? '<span class="absolute top-1 right-1 w-5 h-5 rounded-full bg-emerald-500 text-white text-[10px] font-black flex items-center justify-center">✓</span>' : ''}
      </div>
      <div class="text-[11px] font-bold text-zinc-800 truncate">${f.name}</div>
    `;
    btn.addEventListener("click", () => {
      playTone(580, 0.05);
      state.editor.filterId = f.id;
      renderEditorFilterGrid();
      renderEditorCanvas();
    });
    grid.appendChild(btn);
  });
}

function renderEditorBgGrid() {
  const grid = document.getElementById("editorBgGrid");
  grid.innerHTML = "";
  BACKGROUNDS.forEach(bg => {
    const active = state.editor.bgId === bg.id;
    const btn = document.createElement("button");
    btn.className = `p-2.5 rounded-2xl border-2 flex items-center gap-2.5 text-left transition ${
      active ? "border-[#12121a] bg-white shadow-sm" : "border-transparent bg-white/70 hover:bg-white"
    }`;
    let swatchStyle = `background:${bg.value || bg.c1}`;
    if (bg.type === "gradient") swatchStyle = `background:linear-gradient(135deg, ${bg.colors.join(",")})`;
    btn.innerHTML = `
      <span class="w-7 h-7 rounded-xl border border-black/10 shrink-0" style="${swatchStyle}"></span>
      <span class="text-xs font-bold text-zinc-800 truncate">${bg.name}</span>
    `;
    btn.addEventListener("click", () => {
      playTone(500, 0.05);
      state.editor.bgId = bg.id;
      renderEditorBgGrid();
      renderEditorCanvas();
    });
    grid.appendChild(btn);
  });
}

function renderEditorStickerGrid() {
  const grid = document.getElementById("editorStickerGrid");
  grid.innerHTML = "";
  STICKERS.forEach(emoji => {
    const btn = document.createElement("button");
    btn.className = "h-11 rounded-xl bg-white/80 hover:bg-white text-xl flex items-center justify-center shadow-sm transition active:scale-90";
    btn.textContent = emoji;
    btn.addEventListener("click", () => addOverlay("sticker", emoji));
    grid.appendChild(btn);
  });
}

let selectedTextColor = "#12121a";
function renderTextColorSwatches() {
  const wrap = document.getElementById("textColorSwatches");
  wrap.innerHTML = "";
  TEXT_COLORS.forEach(col => {
    const btn = document.createElement("button");
    btn.className = `w-6 h-6 rounded-full border-2 transition ${selectedTextColor === col ? "border-[#12121a] scale-110" : "border-zinc-300"}`;
    btn.style.backgroundColor = col;
    btn.addEventListener("click", () => {
      selectedTextColor = col;
      renderTextColorSwatches();
    });
    wrap.appendChild(btn);
  });
}

function addOverlay(kind, content) {
  const id = "ov_" + Date.now() + "_" + Math.floor(Math.random() * 999);
  const ov = {
    id, kind, content,
    x: 230,
    y: 260 + (state.editor.overlays.length * 18) % 140,
    size: kind === "sticker" ? 56 : 28,
    rot: 0,
    color: selectedTextColor
  };
  state.editor.overlays.push(ov);
  state.editor.selectedType = "overlay";
  state.editor.selectedOverlayId = id;
  playTone(620, 0.05);
  syncLeftControls();
  renderEditorCanvas();
}

function syncLeftControls() {
  const titleEl = document.getElementById("leftPanelTitle");
  const badge = document.getElementById("leftSelectionBadge");
  const slotBox = document.getElementById("photoControlsBox");
  const ovBox = document.getElementById("overlayControlsBox");
  const colorRow = document.getElementById("overlayColorRow");

  if (state.editor.selectedType === "overlay" && state.editor.selectedOverlayId) {
    const ov = state.editor.overlays.find(o => o.id === state.editor.selectedOverlayId);
    if (ov) {
      if (titleEl) titleEl.textContent = ov.kind === "sticker" ? `Stiker ${ov.content}` : `Teks "${ov.content.slice(0, 12)}"`;
      if (badge) badge.textContent = ov.kind === "sticker" ? "Stiker" : "Teks";
      if (slotBox) slotBox.classList.add("hidden");
      if (ovBox) { ovBox.classList.remove("hidden"); ovBox.classList.add("flex"); }
      if (colorRow) colorRow.classList.toggle("hidden", ov.kind !== "text");
      document.getElementById("sliderOverlaySize").value = ov.size;
      document.getElementById("valOverlaySize").textContent = `${ov.size}px`;
      document.getElementById("sliderOverlayRot").value = ov.rot;
      document.getElementById("valOverlayRot").textContent = `${ov.rot}°`;
      return;
    }
  }

  const idx = state.editor.selectedSlotIdx;
  const tf = state.editor.slotTransforms[idx] || { scale: 1, rotate: 0, flipX: false, offsetX: 0, offsetY: 0 };
  if (titleEl) titleEl.textContent = `Edit Foto (Slot ${idx + 1})`;
  if (badge) badge.textContent = "Foto";
  const activeSlotEl = document.getElementById("activeSlotLabel");
  if (activeSlotEl) activeSlotEl.textContent = idx + 1;
  if (slotBox) slotBox.classList.remove("hidden");
  if (ovBox) { ovBox.classList.add("hidden"); ovBox.classList.remove("flex"); }
  document.getElementById("sliderZoom").value = tf.scale;
  document.getElementById("valZoom").textContent = `${tf.scale.toFixed(2)}x`;
  document.getElementById("sliderRotate").value = tf.rotate;
  document.getElementById("valRotate").textContent = `${tf.rotate}°`;
}

function drawFrameBackground(ctx, bg, w, h, customBg) {
  if (customBg && state.editor.bgId === "pastelPink") {
    ctx.fillStyle = customBg;
    ctx.fillRect(0, 0, w, h);
    return;
  }
  if (bg.type === "solid") {
    ctx.fillStyle = bg.value;
    ctx.fillRect(0, 0, w, h);
  } else if (bg.type === "gradient") {
    const g = ctx.createLinearGradient(0, 0, w, h);
    bg.colors.forEach((c, i) => g.addColorStop(i / (bg.colors.length - 1), c));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  } else if (bg.type === "checker") {
    const cell = Math.max(18, Math.round(w / 14));
    for (let y = 0; y < h; y += cell) {
      for (let x = 0; x < w; x += cell) {
        ctx.fillStyle = ((x / cell + y / cell) % 2 === 0) ? bg.c1 : bg.c2;
        ctx.fillRect(x, y, cell, cell);
      }
    }
  } else if (bg.type === "polka") {
    ctx.fillStyle = bg.c1;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = bg.c2;
    const step = Math.round(w / 10);
    for (let y = step / 2; y < h; y += step) {
      for (let x = step / 2; x < w; x += step) {
        ctx.beginPath();
        ctx.arc(x + ((Math.floor(y / step) % 2) * step / 2), y, step * 0.16, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (bg.type === "hearts") {
    ctx.fillStyle = bg.c1;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = bg.c2;
    ctx.font = `${Math.round(w / 20)}px sans-serif`;
    const step = Math.round(w / 8);
    for (let y = step; y < h; y += step) {
      for (let x = step / 2; x < w; x += step) ctx.fillText("♥", x, y);
    }
  }
}

function renderCompositeCanvas(canvas, opts = {}) {
  const { showSelection = false, overridePhotoIdx = null } = opts;
  const layout = getCurrentLayout();
  const ctx = canvas.getContext("2d");
  const sx = canvas.width / layout.canvasW;
  const sy = canvas.height / layout.canvasH;
  const bg = BACKGROUNDS.find(b => b.id === state.editor.bgId) || BACKGROUNDS[0];
  const filterObj = FILTERS.find(f => f.id === state.editor.filterId) || FILTERS[0];

  if (bg.type === "theme") {
    drawThemeBackdrop(ctx, layout, canvas.width, canvas.height);
  } else {
    drawFrameBackground(ctx, bg, canvas.width, canvas.height, layout.customBg);
  }

  layout.slots.forEach((slot, i) => {
    const photoIdx = overridePhotoIdx !== null
      ? overridePhotoIdx
      : (state.editor.slotAssignments[i] !== undefined ? state.editor.slotAssignments[i] : (layout.isTwin ? slot.sourceIdx : i));
    const entry = state.capturedPhotos[photoIdx];
    const tf = state.editor.slotTransforms[i] || { scale: 1, rotate: 0, flipX: false, offsetX: 0, offsetY: 0 };

    ctx.save();
    clipSlotShape(ctx, slot, sx, sy);
    ctx.clip();
    if (entry && entry.img) {
      ctx.filter = filterObj.css;
      drawCoverImage(ctx, entry.img, slot.x * sx, slot.y * sy, slot.w * sx, slot.h * sy, {
        ...tf, offsetX: tf.offsetX * sx, offsetY: tf.offsetY * sy
      });
      ctx.filter = "none";
    } else {
      ctx.fillStyle = "#f4f4f5";
      ctx.fill();
    }
    ctx.restore();

    if (showSelection && state.editor.selectedType === "slot" && state.editor.selectedSlotIdx === i) {
      ctx.save();
      clipSlotShape(ctx, slot, sx, sy);
      ctx.strokeStyle = "#ec4899";
      ctx.lineWidth = 4 * sx;
      ctx.stroke();
      ctx.restore();
    }
  });

  // Built-in Editorial / Trendy Theme foreground accents
  drawThemeForeground(ctx, layout, canvas.width, canvas.height, bg.type !== "theme");

  // Optional Custom PNG Overlay uploaded in Admin Template Builder
  if (layout.overlayDataUrl && overlayImgCache[layout.id]) {
    ctx.drawImage(overlayImgCache[layout.id], 0, 0, canvas.width, canvas.height);
  }
  if (layout.decorations && layout.decorations.length) {
    drawTemplateDecorations(ctx, layout.decorations, sx, sy, -1);
  }

  if (state.editor.showDateStamp && !layout.hasBuiltInFooter) {
    ctx.fillStyle = (bg.type === "theme")
      ? (layout.customTextCol || "#12121a")
      : (bg.textCol || "#12121a");
    ctx.font = `800 ${Math.round(16 * sx)}px "Bricolage Grotesque", sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const now = new Date();
    const dateStr = `${String(now.getDate()).padStart(2, "0")}.${String(now.getMonth() + 1).padStart(2, "0")}.${now.getFullYear()}`;
    ctx.fillText(`${layout.customFooter || state.admin.brandName}  •  ${dateStr}`, canvas.width / 2, canvas.height - 38 * sy);
  }

  if (showSelection && state.dragging.active) {
    const m = 18 * sx;
    ctx.save();
    ctx.setLineDash([6 * sx, 6 * sx]);
    ctx.strokeStyle = "rgba(236, 72, 153, 0.75)";
    ctx.lineWidth = 1.5 * sx;
    ctx.strokeRect(m, m, canvas.width - m * 2, canvas.height - m * 2);
    ctx.restore();
  }

  state.editor.overlays.forEach(ov => {
    ctx.save();
    ctx.translate(ov.x * sx, ov.y * sy);
    ctx.rotate((ov.rot * Math.PI) / 180);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    if (ov.kind === "sticker") {
      ctx.font = `${Math.round(ov.size * sx)}px sans-serif`;
      ctx.fillText(ov.content, 0, 0);
    } else {
      ctx.font = `800 ${Math.round(ov.size * sx)}px "Bricolage Grotesque", sans-serif`;
      ctx.fillStyle = ov.color || "#12121a";
      ctx.fillText(ov.content, 0, 0);
    }
    if (showSelection && state.editor.selectedType === "overlay" && state.editor.selectedOverlayId === ov.id) {
      const bw = (ov.kind === "sticker" ? ov.size * 1.25 : Math.max(80, ov.content.length * ov.size * 0.62)) * sx;
      const bh = ov.size * 1.25 * sy;
      ctx.strokeStyle = "#ec4899";
      ctx.lineWidth = 2 * sx;
      ctx.setLineDash([4 * sx, 4 * sx]);
      ctx.strokeRect(-bw / 2, -bh / 2, bw, bh);
    }
    ctx.restore();
  });
}

function renderEditorCanvas() {
  renderCompositeCanvas(document.getElementById("editorCanvas"), { showSelection: true });
}

function getCanvasCoords(canvas, clientX, clientY, refW = 360, refH = 960) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * refW,
    y: ((clientY - rect.top) / rect.height) * refH
  };
}

function hitTestOverlay(x, y) {
  for (let i = state.editor.overlays.length - 1; i >= 0; i--) {
    const ov = state.editor.overlays[i];
    const rx = ov.kind === "sticker" ? ov.size * 0.7 : Math.max(45, ov.content.length * ov.size * 0.34);
    const ry = ov.size * 0.7;
    if (Math.abs(x - ov.x) <= rx && Math.abs(y - ov.y) <= ry) return ov;
  }
  return null;
}

function hitTestSlot(x, y) {
  const layout = getCurrentLayout();
  for (let i = 0; i < layout.slots.length; i++) {
    const s = layout.slots[i];
    if (x >= s.x && x <= s.x + s.w && y >= s.y && y <= s.y + s.h) return i;
  }
  return -1;
}

function bindEditorCanvasEvents() {
  const canvas = document.getElementById("editorCanvas");
  canvas.addEventListener("pointerdown", (e) => {
    const layout = getCurrentLayout();
    const { x, y } = getCanvasCoords(canvas, e.clientX, e.clientY, layout.canvasW, layout.canvasH);
    const hitOv = hitTestOverlay(x, y);
    if (hitOv) {
      state.editor.selectedType = "overlay";
      state.editor.selectedOverlayId = hitOv.id;
      state.dragging.active = true;
      state.dragging.overlayId = hitOv.id;
      state.dragging.offsetX = x - hitOv.x;
      state.dragging.offsetY = y - hitOv.y;
      canvas.setPointerCapture(e.pointerId);
      syncLeftControls();
      renderEditorCanvas();
      return;
    }
    const hitSlot = hitTestSlot(x, y);
    if (hitSlot !== -1) {
      state.editor.selectedType = "slot";
      state.editor.selectedSlotIdx = hitSlot;
      state.editor.selectedOverlayId = null;
      playTone(460, 0.04);
      syncLeftControls();
      renderEditorCanvas();
    }
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!state.dragging.active) return;
    const layout = getCurrentLayout();
    const { x, y } = getCanvasCoords(canvas, e.clientX, e.clientY, layout.canvasW, layout.canvasH);
    const ov = state.editor.overlays.find(o => o.id === state.dragging.overlayId);
    if (ov) {
      ov.x = Math.max(24, Math.min(layout.canvasW - 24, x - state.dragging.offsetX));
      ov.y = Math.max(24, Math.min(layout.canvasH - 24, y - state.dragging.offsetY));
      renderEditorCanvas();
    }
  });

  const endDrag = () => {
    if (state.dragging.active) {
      state.dragging.active = false;
      state.dragging.overlayId = null;
      renderEditorCanvas();
    }
  };
  canvas.addEventListener("pointerup", endDrag);
  canvas.addEventListener("pointercancel", endDrag);
  canvas.addEventListener("dragover", (e) => e.preventDefault());
  canvas.addEventListener("drop", (e) => {
    e.preventDefault();
    const photoIdx = parseInt(e.dataTransfer.getData("text/plain"), 10);
    if (isNaN(photoIdx)) return;
    const layout = getCurrentLayout();
    const { x, y } = getCanvasCoords(canvas, e.clientX, e.clientY, layout.canvasW, layout.canvasH);
    const slotIdx = hitTestSlot(x, y);
    assignPhotoToSlot(slotIdx !== -1 ? slotIdx : state.editor.selectedSlotIdx, photoIdx);
  });
}

/* ================================================================
   12. REVIEW SCREEN — REAL PNG, REAL GIF89a & REAL EMAIL DELIVERY
   ================================================================ */
async function buildRealSessionArtifacts() {
  // 1) High-Res Photostrip PNG (900x2400 — 300 DPI Photostrip)
  const hd = document.createElement("canvas");
  hd.width = 900; hd.height = 2400;
  renderCompositeCanvas(hd, { showSelection: false });
  state.review.pngDataUrl = hd.toDataURL("image/png");
  state.review.pngBlob = await new Promise(res => hd.toBlob(res, "image/png"));

  // 2) Twin Photostrip Print Sheet (1200x1800 — 2 strip siap potong)
  const sh = document.createElement("canvas");
  sh.width = 1200; sh.height = 1800;
  const sctx = sh.getContext("2d");
  sctx.fillStyle = "#ffffff";
  sctx.fillRect(0, 0, 1200, 1800);
  sctx.drawImage(hd, 30, 180, 540, 1440);
  sctx.drawImage(hd, 630, 180, 540, 1440);
  sctx.setLineDash([14, 12]);
  sctx.strokeStyle = "#cbd5e1";
  sctx.lineWidth = 3;
  sctx.beginPath(); sctx.moveTo(600, 40); sctx.lineTo(600, 1760); sctx.stroke();
  state.review.sheetDataUrl = sh.toDataURL("image/png");

  // 3) Real Animated GIF89a (240x640 photostrip aspect)
  const validIndices = state.capturedPhotos.map((p, idx) => (p ? idx : -1)).filter(i => i >= 0);
  const frameCanvases = (validIndices.length ? validIndices : [0]).map(idx => {
    const fc = document.createElement("canvas");
    fc.width = 240; fc.height = 640;
    renderCompositeCanvas(fc, { showSelection: false, overridePhotoIdx: idx });
    return fc;
  });
  const gifBlob = encodeGif89a(frameCanvases, 65);
  state.review.gifBlob = gifBlob;
  if (state.review.gifObjectUrl) URL.revokeObjectURL(state.review.gifObjectUrl);
  state.review.gifObjectUrl = URL.createObjectURL(gifBlob);
  state.review.gifDataUrl = await blobToDataUrl(gifBlob);

  const gifKb = Math.round(gifBlob.size / 1024);
  const pngKb = Math.round((state.review.pngBlob ? state.review.pngBlob.size : 0) / 1024);
  document.getElementById("gifReadyHint").textContent =
    `Siap diunduh: PNG HD (${pngKb} KB) & Live GIF animasi (${gifKb} KB).`;

  // Update GIF preview if currently on GIF tab
  const gifImg = document.getElementById("finalGifPreviewImg");
  gifImg.src = state.review.gifObjectUrl;

  // Save real IMG + GIF to Admin Gallery
  state.admin.gallery.unshift({
    id: "GAL-" + Date.now(),
    pngUrl: state.review.pngDataUrl,
    gifUrl: state.review.gifDataUrl,
    label: getCurrentLayout().name,
    time: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })
  });
}

function initReviewScreen() {
  state.review.activeTab = "photo";
  document.getElementById("emailDeliveryStatus").classList.add("hidden");
  updateEmailModeBadge();
  setReviewTab("photo");
  drawProceduralQR("downloadQrCanvas", `https://snapera.studio/s/${Date.now()}`);
  startAutoPrintSimulation();

  setTimeout(() => {
    buildRealSessionArtifacts();
  }, 120);

  if (typeof confetti === "function") {
    confetti({ particleCount: 55, spread: 65, origin: { y: 0.7 } });
  }
}

function updateEmailModeBadge() {
  const cfg = state.admin.emailConfig;
  const badge = document.getElementById("emailModeBadge");
  if (cfg.provider === "webhook" && cfg.webhookUrl) {
    badge.textContent = "Webhook Aktif";
    badge.className = "text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700";
  } else if (cfg.provider === "emailjs" && cfg.emailjsService && cfg.emailjsTemplate && cfg.emailjsPublicKey) {
    badge.textContent = "EmailJS Aktif";
    badge.className = "text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700";
  } else {
    badge.textContent = "Share / Mailto";
    badge.className = "text-[10px] font-bold px-2 py-0.5 rounded-full bg-zinc-100 text-zinc-600";
  }
}

function setReviewTab(tab) {
  state.review.activeTab = tab;
  document.querySelectorAll(".review-tab").forEach(b => {
    const active = b.dataset.reviewTab === tab;
    b.className = `review-tab py-2.5 rounded-xl text-xs font-extrabold transition ${
      active ? "bg-white text-[#12121a]" : "text-zinc-300 hover:text-white"
    }`;
  });

  const liveBadge = document.getElementById("liveModeBadge");
  const canvas = document.getElementById("finalOutputCanvas");
  const gifImg = document.getElementById("finalGifPreviewImg");

  if (tab === "photo") {
    liveBadge.classList.add("hidden");
    gifImg.classList.add("hidden");
    canvas.classList.remove("hidden");
    canvas.width = 360; canvas.height = 960;
    renderCompositeCanvas(canvas, { showSelection: false });
  } else if (tab === "gif") {
    liveBadge.classList.remove("hidden");
    canvas.classList.add("hidden");
    gifImg.classList.remove("hidden");
    if (state.review.gifObjectUrl) gifImg.src = state.review.gifObjectUrl;
  } else if (tab === "print") {
    liveBadge.classList.add("hidden");
    gifImg.classList.add("hidden");
    canvas.classList.remove("hidden");
    canvas.width = 460; canvas.height = 690;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#f4f4f5";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const tmp = document.createElement("canvas");
    tmp.width = 360; tmp.height = 960;
    renderCompositeCanvas(tmp, { showSelection: false });
    ctx.drawImage(tmp, 22, 36, 198, 528);
    ctx.drawImage(tmp, 240, 36, 198, 528);
    ctx.setLineDash([6, 6]);
    ctx.strokeStyle = "#a1a1aa";
    ctx.beginPath(); ctx.moveTo(230, 16); ctx.lineTo(230, 620); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "#52525b";
    ctx.font = '700 12px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = "center";
    ctx.fillText(`Siap Cetak Twin Strip (${state.payment.printQty} Lembar • 300 DPI)`, 230, 656);
  }
}

function startAutoPrintSimulation() {
  const bar = document.getElementById("printProgressBar");
  const pctEl = document.getElementById("printStatusPct");
  const title = document.getElementById("printStatusTitle");
  const sub = document.getElementById("printStatusSub");
  const iconWrap = document.getElementById("printIconWrap");

  let pct = 0;
  bar.style.width = "0%";
  pctEl.textContent = "0%";
  title.textContent = `Mencetak ${state.payment.printQty} lembar foto...`;
  sub.textContent = "Proses cetak berjalan otomatis di latar belakang";
  iconWrap.className = "w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0";

  state.review.printInterval = setInterval(() => {
    pct += 20;
    bar.style.width = `${pct}%`;
    pctEl.textContent = `${pct}%`;
    if (pct >= 100) {
      clearInterval(state.review.printInterval);
      state.review.printInterval = null;
      state.admin.paperStock = Math.max(0, state.admin.paperStock - state.payment.printQty);
      savePersistentState();
      title.textContent = `Selesai Dicetak (${state.payment.printQty} Lembar) ✓`;
      sub.textContent = "Silakan ambil hasil cetak fotomu di slot bawah booth";
      iconWrap.className = "w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0";
      playSuccessChime();
      if (state.admin.paperStock <= state.admin.paperThreshold) {
        showToast(`Notifikasi Admin: Sisa kertas ${state.admin.paperStock} lembar!`, "warn");
      }
    }
  }, 600);
}

function exportHighResPNG() {
  const name = `${(state.admin.brandName || "snapera").toLowerCase()}-foto-${Date.now()}.png`;
  if (state.review.pngBlob) {
    triggerRealDownload(state.review.pngBlob, name);
  } else {
    const hd = document.createElement("canvas");
    hd.width = 900; hd.height = 2400;
    renderCompositeCanvas(hd, { showSelection: false });
    triggerRealDownload(hd.toDataURL("image/png"), name);
  }
  showToast("Foto HD (.png) berhasil diunduh!", "success");
}

function exportRealGIF() {
  if (!state.review.gifBlob) {
    showToast("Sedang memproses Live GIF, tunggu sebentar...", "info");
    return;
  }
  const name = `${(state.admin.brandName || "snapera").toLowerCase()}-live-${Date.now()}.gif`;
  triggerRealDownload(state.review.gifBlob, name);
  showToast("Animasi Live GIF (.gif) berhasil diunduh!", "success");
}

function exportPrintSheet() {
  if (!state.review.sheetDataUrl) return;
  const name = `${(state.admin.brandName || "snapera").toLowerCase()}-sheet4r-${Date.now()}.png`;
  triggerRealDownload(state.review.sheetDataUrl, name);
  showToast("Sheet Cetak 4R berhasil diunduh!", "success");
}

async function sendSoftfileToEmail() {
  const email = document.getElementById("inputReviewEmail").value.trim();
  const statusEl = document.getElementById("emailDeliveryStatus");
  if (!email || !email.includes("@")) {
    showToast("Masukkan alamat email yang valid.", "warn");
    return;
  }
  closeVirtualKeyboard();

  if (!state.review.pngBlob || !state.review.gifBlob) {
    await buildRealSessionArtifacts();
  }

  const cfg = state.admin.emailConfig;
  const btn = document.getElementById("btnSendEmail");
  btn.disabled = true;
  statusEl.classList.remove("hidden");
  statusEl.className = "text-[11px] text-indigo-700 font-bold mt-2";
  statusEl.textContent = `Mengirim IMG & GIF ke ${email}...`;

  try {
    if (cfg.provider === "webhook" && cfg.webhookUrl) {
      const resp = await fetch(cfg.webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: email,
          subject: `Hasil Foto & Live GIF dari ${state.admin.brandName}`,
          brandName: state.admin.brandName,
          layoutName: getCurrentLayout().name,
          pngBase64: state.review.pngDataUrl,
          gifBase64: state.review.gifDataUrl,
          timestamp: new Date().toISOString()
        })
      });
      if (!resp.ok) throw new Error("Server webhook menolak permintaan (" + resp.status + ")");
      playSuccessChime();
      statusEl.className = "text-[11px] text-emerald-700 font-bold mt-2";
      statusEl.textContent = `✓ IMG & GIF berhasil dikirim ke ${email} melalui Webhook!`;
      showToast(`Email IMG & GIF terkirim ke ${email}!`, "success");
    } else if (cfg.provider === "emailjs" && cfg.emailjsService && cfg.emailjsTemplate && cfg.emailjsPublicKey) {
      const resp = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: cfg.emailjsService,
          template_id: cfg.emailjsTemplate,
          user_id: cfg.emailjsPublicKey,
          template_params: {
            to_email: email,
            brand_name: state.admin.brandName,
            layout_name: getCurrentLayout().name,
            photo_png: state.review.pngDataUrl,
            photo_gif: state.review.gifDataUrl
          }
        })
      });
      if (!resp.ok) throw new Error("EmailJS error (" + resp.status + ")");
      playSuccessChime();
      statusEl.className = "text-[11px] text-emerald-700 font-bold mt-2";
      statusEl.textContent = `✓ Terkirim ke ${email} via EmailJS!`;
      showToast(`Email terkirim ke ${email}!`, "success");
    } else {
      // Real browser-native delivery: Web Share API with actual PNG + GIF files, or download + mailto
      const pngFile = new File([state.review.pngBlob], "snapera-foto.png", { type: "image/png" });
      const gifFile = new File([state.review.gifBlob], "snapera-live.gif", { type: "image/gif" });
      if (navigator.canShare && navigator.canShare({ files: [pngFile, gifFile] })) {
        await navigator.share({
          title: `Hasil Foto ${state.admin.brandName}`,
          text: `Kirim hasil foto HD & Live GIF dari ${state.admin.brandName} ke ${email}`,
          files: [pngFile, gifFile]
        });
        playSuccessChime();
        statusEl.className = "text-[11px] text-emerald-700 font-bold mt-2";
        statusEl.textContent = `✓ File IMG & GIF dibagikan untuk ${email}!`;
      } else {
        exportHighResPNG();
        setTimeout(() => exportRealGIF(), 450);
        const subj = encodeURIComponent(`Hasil Foto & Live GIF — ${state.admin.brandName}`);
        const body = encodeURIComponent(`Halo!\n\nLampirkan file snapera-foto.png dan snapera-live.gif yang baru saja terunduh ke email ini.\n\nTerima kasih sudah berfoto di ${state.admin.brandName}!`);
        window.location.href = `mailto:${encodeURIComponent(email)}?subject=${subj}&body=${body}`;
        statusEl.className = "text-[11px] text-amber-700 font-bold mt-2";
        statusEl.textContent = "IMG & GIF telah diunduh otomatis dan aplikasi Email dibuka. Untuk kirim otomatis tanpa klik, isi Webhook/EmailJS di Admin → Pengaturan Device → Integrasi Email.";
        showToast("IMG & GIF diunduh + draft email dibuka!", "success");
      }
    }
  } catch (err) {
    statusEl.className = "text-[11px] text-rose-600 font-bold mt-2";
    statusEl.textContent = `Gagal kirim otomatis (${err.message}). Gunakan tombol Unduh IMG & GIF di atas.`;
    showToast("Pengiriman otomatis gagal — cek konfigurasi Email di Admin.", "error");
  } finally {
    btn.disabled = false;
  }
}

/* ================================================================
   13. FULL ADMIN SUITE (ZERO DUPLICATES, TEMPLATE MANAGER & BUILDER)
   ================================================================ */
function setAdminPage(page) {
  const titles = {
    dashboard: "Dashboard",
    template: "Manajemen Template",
    transactions: "Transaksi & Voucher",
    pricing: "Harga Bundle",
    gallery: "Galeri Sesi",
    settings: "Pengaturan Device"
  };
  document.getElementById("adminPageHeading").textContent = titles[page] || "Dashboard";
  document.querySelectorAll(".admin-view").forEach(v => {
    v.classList.add("hidden");
    v.classList.remove("flex");
  });
  const view = document.getElementById(`admin-view-${page}`);
  if (view) { view.classList.remove("hidden"); view.classList.add("flex"); }

  document.querySelectorAll(".admin-nav-btn").forEach(btn => {
    const active = btn.dataset.adminPage === page;
    btn.className = `admin-nav-btn flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl transition ${
      active ? "bg-white/15 text-white font-bold shadow-sm" : "text-indigo-100/75 hover:bg-white/10 hover:text-white"
    }`;
  });

  if (page === "dashboard") refreshAdminDashboard();
  if (page === "template") {
    setTemplateAdminMode("list");
    renderAdminTemplateList();
  }
  if (page === "transactions") {
    renderAdminVouchers();
    renderAdminTransactions();
  }
  if (page === "pricing") {
    document.getElementById("bundleBasePrice").value = state.payment.basePrice;
    document.getElementById("bundleExtraPrice").value = state.payment.extraPrintPrice;
    renderPricingPreview();
  }
  if (page === "gallery") renderAdminGallery();
  if (page === "settings") populateSettingsForm();
}

function refreshAdminDashboard() {
  document.getElementById("kpiTotalNominal").textContent = formatRp(state.admin.totalRevenue);
  document.getElementById("kpiTotalTx").textContent = state.admin.totalTx.toLocaleString("id-ID");
  document.getElementById("kpiTemplateCount").textContent = `${getActiveLayouts().length} / ${LAYOUTS.length} Frame`;
  document.getElementById("kpiVoucherCount").textContent = `${state.admin.vouchers.length} Kode`;
  document.getElementById("adminTopPaperPill").textContent = `Kertas: ${state.admin.paperStock} lbr`;

  const cfg = state.admin.emailConfig;
  document.getElementById("dashEmailStatusText").textContent =
    cfg.provider === "webhook" && cfg.webhookUrl ? "Webhook Aktif"
      : cfg.provider === "emailjs" && cfg.emailjsService ? "EmailJS Aktif" : "Share / Mailto";

  const alertBar = document.getElementById("adminPaperAlertBar");
  const alertText = document.getElementById("adminPaperAlertText");
  if (state.admin.paperStock <= state.admin.paperThreshold) {
    alertBar.className = "p-3 rounded-2xl bg-rose-600 text-white text-xs font-extrabold flex items-center justify-between gap-2";
    alertText.textContent = `⚠ Sisa Kertas: ${state.admin.paperStock} Lembar (Segera Isi Ulang!)`;
  } else {
    alertBar.className = "p-3 rounded-2xl bg-emerald-600 text-white text-xs font-extrabold flex items-center justify-between gap-2";
    alertText.textContent = `Sisa Kertas: ${state.admin.paperStock} Lembar (Kondisi Aman)`;
  }
  renderRevenueChart();
}

function renderRevenueChart() {
  const ctx = document.getElementById("revenueChart");
  if (!ctx || typeof Chart === "undefined") return;
  if (revenueChartInstance) revenueChartInstance.destroy();

  revenueChartInstance = new Chart(ctx, {
    type: "line",
    data: {
      labels: ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"],
      datasets: [{
        label: "Pendapatan (Rp)",
        data: [1850000, 2100000, 1950000, 2450000, 3200000, 4650000, 4120000 + Math.max(0, state.admin.totalRevenue - 207515000)],
        borderColor: "#0024c3",
        backgroundColor: "rgba(0, 36, 195, 0.12)",
        borderWidth: 3,
        tension: 0.4,
        fill: true,
        pointBackgroundColor: "#12121a",
        pointRadius: 4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: {
          grid: { color: "rgba(0,0,0,0.05)" },
          ticks: { callback: (v) => "Rp " + (v / 1000000).toFixed(1) + "jt", font: { size: 10 } }
        },
        x: { grid: { display: false }, ticks: { font: { size: 11, weight: "bold" } } }
      }
    }
  });
}

/* --- TEMPLATE MANAGER (LIST + EDIT + DUPLICATE + CREATE NEW) --- */
function setTemplateAdminMode(mode) {
  state.builder.mode = mode;
  const isList = mode === "list";
  document.getElementById("tplSubList").classList.toggle("hidden", !isList);
  document.getElementById("tplSubBuilder").classList.toggle("hidden", isList);
  document.getElementById("tplSubBuilder").classList.toggle("grid", !isList);
  document.getElementById("tplFilterWrap").classList.toggle("hidden", !isList);

  document.getElementById("btnTplModeList").className = `px-4 py-2 rounded-full text-xs font-extrabold transition flex items-center gap-1.5 ${
    isList ? "bg-[#12121a] text-white shadow" : "bg-white/80 text-zinc-700 hover:bg-white"
  }`;
  document.getElementById("btnTplModeCreate").className = `px-4 py-2 rounded-full text-xs font-extrabold transition flex items-center gap-1.5 ${
    !isList ? "bg-[#12121a] text-white shadow" : "bg-white/80 text-zinc-700 hover:bg-white"
  }`;
}

function renderAdminTemplateList() {
  const filterEl = document.getElementById("tplCategoryFilter");
  const prevVal = filterEl.value || "ALL";
  const uniqueCats = [...new Set(LAYOUTS.map(l => l.category).filter(Boolean))];
  filterEl.innerHTML = `<option value="ALL">Semua Kategori (${LAYOUTS.length})</option>` +
    uniqueCats.map(c => {
      const count = LAYOUTS.filter(l => l.category === c).length;
      return `<option value="${c.replace(/"/g, "&quot;")}">${c} (${count})</option>`;
    }).join("");
  filterEl.value = uniqueCats.includes(prevVal) ? prevVal : "ALL";

  const catFilter = filterEl.value;
  document.getElementById("tplTotalBadge").textContent = LAYOUTS.length;
  const listEl = document.getElementById("tplSubList");
  listEl.innerHTML = "";

  const items = catFilter === "ALL" ? LAYOUTS : LAYOUTS.filter(l => l.category === catFilter);
  if (!items.length) {
    listEl.innerHTML = `<div class="col-span-full glass-card p-8 text-center text-sm font-bold text-zinc-500">Belum ada template di kategori ini. Klik <strong>Buat Template Baru</strong> untuk menambah.</div>`;
    return;
  }
  items.forEach(tpl => {
    const isOn = tpl.enabled !== false;
    const card = document.createElement("div");
    card.className = `glass-card p-4 flex flex-col gap-3 transition ${isOn ? "" : "opacity-65"}`;

    const previewWrap = document.createElement("div");
    previewWrap.className = "bg-white/65 rounded-2xl p-3 flex items-center justify-center relative";
    const mini = document.createElement("canvas");
    mini.width = 150; mini.height = 400;
    mini.className = "h-44 w-auto rounded-none shadow-md ring-1 ring-black/10 bg-white";
    drawLayoutSchematic(mini, tpl);
    previewWrap.appendChild(mini);

    const statusBadge = document.createElement("span");
    statusBadge.className = `absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
      isOn ? "bg-emerald-100 text-emerald-800" : "bg-zinc-200 text-zinc-600"
    }`;
    statusBadge.textContent = isOn ? "Aktif" : "Nonaktif";
    previewWrap.appendChild(statusBadge);

    const meta = document.createElement("div");
    meta.innerHTML = `
      <div class="text-[10px] font-extrabold uppercase tracking-wider text-indigo-600">${tpl.category}</div>
      <div class="font-display font-extrabold text-sm text-[#12121a] truncate">${tpl.name}</div>
      <div class="text-[11px] text-zinc-500">${tpl.isTwin ? "3 Pose Ganda" : tpl.slots.length + " Slot Foto"}</div>
    `;

    const actions = document.createElement("div");
    actions.className = "grid grid-cols-2 gap-1.5 pt-1";

    const btnEdit = document.createElement("button");
    btnEdit.className = "py-2 px-3 rounded-xl bg-[#12121a] hover:bg-zinc-800 text-white text-[11px] font-extrabold transition";
    btnEdit.textContent = "Edit Template";
    btnEdit.addEventListener("click", () => openTemplateInBuilder(tpl));

    const btnToggle = document.createElement("button");
    btnToggle.className = `py-2 px-3 rounded-xl text-[11px] font-extrabold transition ${
      isOn ? "bg-amber-100 text-amber-900 hover:bg-amber-200" : "bg-emerald-100 text-emerald-800 hover:bg-emerald-200"
    }`;
    btnToggle.textContent = isOn ? "Nonaktifkan" : "Aktifkan";
    btnToggle.addEventListener("click", () => {
      if (isOn && getActiveLayouts().length <= 1) {
        showToast("Minimal 1 template harus tetap aktif di Kiosk.", "warn");
        return;
      }
      tpl.enabled = !isOn;
      savePersistentState();
      renderAdminTemplateList();
      showToast(`Template "${tpl.name}" ${tpl.enabled ? "diaktifkan" : "dinonaktifkan"}.`, "info");
    });

    const btnDup = document.createElement("button");
    btnDup.className = "py-1.5 px-3 rounded-xl bg-white/90 border border-zinc-200 hover:bg-white text-[11px] font-bold text-zinc-700 transition";
    btnDup.textContent = "Duplikat";
    btnDup.addEventListener("click", () => {
      const clone = JSON.parse(JSON.stringify(tpl));
      clone.id = "custom_" + Date.now();
      clone.name = tpl.name + " (Salinan)";
      clone.builtIn = false;
      clone.enabled = true;
      LAYOUTS.push(clone);
      savePersistentState();
      renderAdminTemplateList();
      showToast(`Template "${clone.name}" dibuat!`, "success");
    });

    const btnDel = document.createElement("button");
    btnDel.className = "py-1.5 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11px] font-bold transition";
    btnDel.textContent = "Hapus";
    btnDel.addEventListener("click", () => {
      if (LAYOUTS.length <= 1) {
        showToast("Tidak bisa menghapus template terakhir.", "warn");
        return;
      }
      LAYOUTS = LAYOUTS.filter(x => x.id !== tpl.id);
      savePersistentState();
      renderAdminTemplateList();
      showToast(`Template "${tpl.name}" dihapus.`, "info");
    });

    actions.append(btnEdit, btnToggle, btnDup, btnDel);
    card.append(previewWrap, meta, actions);
    listEl.appendChild(card);
  });
}

async function openTemplateInBuilder(tpl = null) {
  if (tpl) {
    state.builder.editingId = tpl.id;
    state.builder.name = tpl.name;
    state.builder.category = tpl.category || "Custom Event";
    state.builder.bgColor = tpl.customBg || "#ffe4ef";
    state.builder.textColor = tpl.customTextCol || (tpl.customBg ? "#ffffff" : "#831843");
    state.builder.footerText = tpl.customFooter || state.admin.brandName;
    state.builder.overlayDataUrl = tpl.overlayDataUrl || null;
    state.builder.overlayImg = tpl.overlayDataUrl ? await loadImageObj(tpl.overlayDataUrl) : null;
    state.builder.printSecondary = Boolean(tpl.isTwin);
    state.builder.slots = JSON.parse(JSON.stringify(tpl.slots));
    state.builder.decorations = JSON.parse(JSON.stringify(tpl.decorations || []));
    state.builder.decorations.forEach(d => { if (d.kind === "image" && d.src) ensureDecorImage(d.src, renderBuilderCanvas); });
    state.builder.selectedKind = "slot";
    state.builder.selectedIdx = 0;
    state.builder.selectedDecorIdx = -1;
    document.getElementById("builderModeHeading").textContent = `Edit Template: ${tpl.name}`;
    document.getElementById("btnSaveBuilderLabel").textContent = "Simpan Perubahan Template";
  } else {
    state.builder.editingId = null;
    state.builder.name = "Custom Frame Baru";
    state.builder.category = "Custom Event";
    state.builder.bgColor = "#0024c3";
    state.builder.textColor = "#ffffff";
    state.builder.footerText = state.admin.brandName;
    state.builder.overlayDataUrl = null;
    state.builder.overlayImg = null;
    state.builder.printSecondary = false;
    state.builder.slots = [
      { x: 26, y: 44, w: 308, h: 264, shape: "round", r: 12 },
      { x: 26, y: 326, w: 308, h: 264, shape: "round", r: 12 },
      { x: 26, y: 608, w: 308, h: 264, shape: "round", r: 12 }
    ];
    state.builder.decorations = [];
    state.builder.selectedKind = "slot";
    state.builder.selectedIdx = 0;
    state.builder.selectedDecorIdx = -1;
    document.getElementById("builderModeHeading").textContent = "Buat Template Baru";
    document.getElementById("btnSaveBuilderLabel").textContent = "Simpan Template Baru";
  }

  document.getElementById("builderTemplateName").value = state.builder.name;
  document.getElementById("builderCategory").value = state.builder.category;
  document.getElementById("builderBgColor").value = state.builder.bgColor;
  document.getElementById("builderTextColor").value = state.builder.textColor;
  document.getElementById("builderFooterText").value = state.builder.footerText;
  document.getElementById("builderPrintSecondary").checked = state.builder.printSecondary;
  document.getElementById("btnClearBuilderOverlay").classList.toggle("hidden", !state.builder.overlayDataUrl);

  setTemplateAdminMode("editor");
  syncBuilderInspector();
  renderBuilderCanvas();
}

function renderBuilderCanvas() {
  const canvas = document.getElementById("builderCanvas");
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = state.builder.bgColor;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = state.builder.textColor;
  ctx.font = '800 14px "Bricolage Grotesque", sans-serif';
  ctx.textAlign = "center";
  ctx.fillText(state.admin.brandName, canvas.width / 2, 30);

  state.builder.slots.forEach((slot, i) => {
    const isSel = state.builder.selectedKind === "slot" && i === state.builder.selectedIdx;
    ctx.save();
    clipSlotShape(ctx, slot, 1, 1);
    ctx.fillStyle = isSel ? "#f97316" : "#2563eb";
    ctx.fill();
    if (isSel) {
      ctx.setLineDash([7, 5]);
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 3;
      ctx.stroke();
    }
    ctx.restore();

    ctx.fillStyle = "#ffffff";
    ctx.font = '800 28px "Bricolage Grotesque", sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(String(i + 1), slot.x + slot.w / 2, slot.y + slot.h / 2);
  });

  if (state.builder.overlayImg) {
    ctx.drawImage(state.builder.overlayImg, 0, 0, canvas.width, canvas.height);
  }
  drawTemplateDecorations(
    ctx,
    state.builder.decorations,
    1,
    1,
    state.builder.selectedKind === "decor" ? state.builder.selectedDecorIdx : -1
  );

  ctx.fillStyle = state.builder.textColor;
  ctx.font = '800 18px "Bricolage Grotesque", sans-serif';
  ctx.textAlign = "center";
  ctx.fillText(state.builder.footerText, canvas.width / 2, canvas.height - 28);

  // Smart center snap guides while dragging
  if (state.builder.dragging && (state.builder.snapV || state.builder.snapH)) {
    ctx.save();
    ctx.strokeStyle = "#22d3ee";
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 4]);
    if (state.builder.snapV) {
      ctx.beginPath();
      ctx.moveTo(canvas.width / 2, 0);
      ctx.lineTo(canvas.width / 2, canvas.height);
      ctx.stroke();
    }
    if (state.builder.snapH) {
      ctx.beginPath();
      ctx.moveTo(0, canvas.height / 2);
      ctx.lineTo(canvas.width, canvas.height / 2);
      ctx.stroke();
    }
    ctx.restore();
  }
}

function syncBuilderInspector() {
  const isDecor = state.builder.selectedKind === "decor" && state.builder.decorations[state.builder.selectedDecorIdx];
  const slot = state.builder.slots[state.builder.selectedIdx];
  const decor = isDecor ? state.builder.decorations[state.builder.selectedDecorIdx] : null;

  if (decor) {
    document.getElementById("bSlotW").value = Math.round(decor.size || 48);
    document.getElementById("bSlotH").value = Math.round(decor.size || 48);
    document.getElementById("bSlotX").value = Math.round(decor.x);
    document.getElementById("bSlotY").value = Math.round(decor.y);
  } else if (slot) {
    document.getElementById("bSlotW").value = Math.round(slot.w);
    document.getElementById("bSlotH").value = Math.round(slot.h);
    document.getElementById("bSlotX").value = Math.round(slot.x);
    document.getElementById("bSlotY").value = Math.round(slot.y);
    document.getElementById("bSlotShape").value = slot.shape || "round";
    document.getElementById("bSlotRadius").value = slot.r !== undefined ? slot.r : 14;
  }

  const decorPanel = document.getElementById("builderDecorControls");
  if (decorPanel) {
    decorPanel.classList.toggle("hidden", !decor);
    if (decor) {
      const textRow = document.getElementById("bDecorTextRow");
      textRow.classList.toggle("hidden", decor.kind === "image");
      document.getElementById("bDecorContent").value = decor.content || "";
      document.getElementById("bDecorColor").value = decor.color || "#ffffff";
      document.getElementById("bDecorColor").classList.toggle("hidden", decor.kind !== "text");
      document.getElementById("bDecorSize").value = Math.round(decor.size || 48);
      document.getElementById("bDecorSizeVal").textContent = `${Math.round(decor.size || 48)}px`;
      document.getElementById("bDecorRot").value = Math.round(decor.rotation || 0);
      document.getElementById("bDecorRotVal").textContent = `${Math.round(decor.rotation || 0)}°`;
    }
  }

  const list = document.getElementById("builderLayerList");
  list.innerHTML = "";

  [...(state.builder.decorations || [])].reverse().forEach((d, revIdx) => {
    const idx = state.builder.decorations.length - 1 - revIdx;
    const active = state.builder.selectedKind === "decor" && idx === state.builder.selectedDecorIdx;
    const btn = document.createElement("button");
    btn.className = `w-full px-3 py-2 rounded-xl text-left text-[11px] font-extrabold transition flex items-center justify-between ${
      active ? "bg-pink-500 text-white shadow" : "bg-violet-600 text-white/95 hover:bg-violet-700"
    }`;
    const label = d.kind === "image" ? "STIKER PNG" : d.kind === "text" ? `TEKS: ${(d.content || "").slice(0, 14)}` : `STIKER ${d.content}`;
    btn.innerHTML = `<span>${label}</span><span>${Math.round(d.size || 48)}px</span>`;
    btn.addEventListener("click", () => {
      state.builder.selectedKind = "decor";
      state.builder.selectedDecorIdx = idx;
      syncBuilderInspector();
      renderBuilderCanvas();
    });
    list.appendChild(btn);
  });

  [...state.builder.slots].reverse().forEach((s, revIdx) => {
    const idx = state.builder.slots.length - 1 - revIdx;
    const active = state.builder.selectedKind === "slot" && idx === state.builder.selectedIdx;
    const btn = document.createElement("button");
    btn.className = `w-full px-3 py-2 rounded-xl text-left text-[11px] font-extrabold transition flex items-center justify-between ${
      active ? "bg-orange-500 text-white shadow" : "bg-blue-700 text-white/95 hover:bg-blue-800"
    }`;
    btn.innerHTML = `<span>PHOTO SLOT #${idx + 1}</span><span>${s.shape} (${Math.round(s.w)}×${Math.round(s.h)})</span>`;
    btn.addEventListener("click", () => {
      state.builder.selectedKind = "slot";
      state.builder.selectedIdx = idx;
      syncBuilderInspector();
      renderBuilderCanvas();
    });
    list.appendChild(btn);
  });
}

function bindBuilderCanvasEvents() {
  const canvas = document.getElementById("builderCanvas");
  canvas.addEventListener("pointerdown", (e) => {
    const { x, y } = getCanvasCoords(canvas, e.clientX, e.clientY, 360, 960);
    // Check decorations first (topmost layer)
    for (let i = (state.builder.decorations || []).length - 1; i >= 0; i--) {
      const d = state.builder.decorations[i];
      const hitR = Math.max(28, (d.size || 48) * 0.65);
      if (Math.abs(x - d.x) <= hitR && Math.abs(y - d.y) <= hitR) {
        state.builder.selectedKind = "decor";
        state.builder.selectedDecorIdx = i;
        state.builder.dragging = true;
        state.builder.dragOffsetX = x - d.x;
        state.builder.dragOffsetY = y - d.y;
        canvas.setPointerCapture(e.pointerId);
        syncBuilderInspector();
        renderBuilderCanvas();
        return;
      }
    }
    // Check photo slots
    for (let i = state.builder.slots.length - 1; i >= 0; i--) {
      const s = state.builder.slots[i];
      if (x >= s.x && x <= s.x + s.w && y >= s.y && y <= s.y + s.h) {
        state.builder.selectedKind = "slot";
        state.builder.selectedIdx = i;
        state.builder.dragging = true;
        state.builder.dragOffsetX = x - s.x;
        state.builder.dragOffsetY = y - s.y;
        canvas.setPointerCapture(e.pointerId);
        syncBuilderInspector();
        renderBuilderCanvas();
        return;
      }
    }
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!state.builder.dragging) return;
    const { x, y } = getCanvasCoords(canvas, e.clientX, e.clientY, 360, 960);
    if (state.builder.selectedKind === "decor") {
      const d = state.builder.decorations[state.builder.selectedDecorIdx];
      if (d) {
        let nx = Math.max(0, Math.min(360, Math.round(x - state.builder.dragOffsetX)));
        let ny = Math.max(0, Math.min(960, Math.round(y - state.builder.dragOffsetY)));
        state.builder.snapV = Math.abs(nx - 180) <= 7;
        state.builder.snapH = Math.abs(ny - 480) <= 7;
        if (state.builder.snapV) nx = 180;
        if (state.builder.snapH) ny = 480;
        d.x = nx;
        d.y = ny;
        syncBuilderInspector();
        renderBuilderCanvas();
      }
      return;
    }
    const s = state.builder.slots[state.builder.selectedIdx];
    if (s) {
      let nx = Math.max(0, Math.min(360 - s.w, Math.round(x - state.builder.dragOffsetX)));
      let ny = Math.max(0, Math.min(960 - s.h, Math.round(y - state.builder.dragOffsetY)));
      const centerX = Math.round((360 - s.w) / 2);
      const centerY = Math.round((960 - s.h) / 2);
      state.builder.snapV = Math.abs(nx - centerX) <= 7;
      state.builder.snapH = Math.abs(ny - centerY) <= 7;
      if (state.builder.snapV) nx = centerX;
      if (state.builder.snapH) ny = centerY;
      s.x = nx;
      s.y = ny;
      syncBuilderInspector();
      renderBuilderCanvas();
    }
  });

  const stopB = () => {
    state.builder.dragging = false;
    state.builder.snapV = false;
    state.builder.snapH = false;
    renderBuilderCanvas();
  };
  canvas.addEventListener("pointerup", stopB);
  canvas.addEventListener("pointercancel", stopB);
}

/* --- TRANSACTIONS, VOUCHERS, PRICING, GALLERY & SETTINGS --- */
function renderAdminVouchers() {
  const wrap = document.getElementById("adminVoucherList");
  wrap.innerHTML = "";
  if (!state.admin.vouchers.length) {
    wrap.innerHTML = `<div class="col-span-full text-xs text-zinc-500 py-4 text-center">Belum ada kode voucher aktif.</div>`;
    return;
  }
  state.admin.vouchers.forEach((v, idx) => {
    const desc = v.type === "free" ? "Gratis 100%" : v.type === "nominal" ? `Potongan ${formatRp(v.value)}` : `Diskon ${v.value}%`;
    const card = document.createElement("div");
    card.className = "p-3.5 rounded-2xl bg-white/85 border border-zinc-200 flex items-center justify-between gap-2";
    card.innerHTML = `
      <div>
        <div class="font-mono font-extrabold text-sm text-indigo-700">${v.code}</div>
        <div class="text-[11px] font-bold text-zinc-500">${desc}</div>
      </div>
    `;
    const del = document.createElement("button");
    del.className = "px-2.5 py-1 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11px] font-bold";
    del.textContent = "Hapus";
    del.addEventListener("click", () => {
      state.admin.vouchers.splice(idx, 1);
      savePersistentState();
      renderAdminVouchers();
      showToast(`Voucher ${v.code} dihapus.`, "info");
    });
    card.appendChild(del);
    wrap.appendChild(card);
  });
}

function renderAdminTransactions() {
  const q = (document.getElementById("txSearchInput").value || "").toLowerCase();
  const method = document.getElementById("txMethodFilter").value;
  const tbody = document.getElementById("adminTxTableBody");
  tbody.innerHTML = "";

  const rows = state.admin.transactions.filter(tx => {
    const matchM = method === "ALL" || tx.method.toLowerCase().includes(method.toLowerCase());
    const matchQ = !q || tx.id.toLowerCase().includes(q) || tx.method.toLowerCase().includes(q);
    return matchM && matchQ;
  });

  if (!rows.length) {
    tbody.innerHTML = `<tr><td colspan="6" class="py-6 text-center text-zinc-400">Tidak ada transaksi yang cocok.</td></tr>`;
    return;
  }

  rows.forEach(tx => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td class="py-3 px-3 font-mono font-bold text-indigo-700">${tx.id}</td>
      <td class="py-3 px-3 text-zinc-500">${tx.time}</td>
      <td class="py-3 px-3">${tx.method}</td>
      <td class="py-3 px-3">${tx.qty} lbr</td>
      <td class="py-3 px-3 font-bold">${formatRp(tx.amount)}</td>
      <td class="py-3 px-3"><span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-700">${tx.status}</span></td>
    `;
    tbody.appendChild(tr);
  });
}

function exportTransactionsCSV() {
  const header = ["ID Sesi", "Waktu", "Metode", "Lembar", "Nominal (Rp)", "Status"];
  const lines = [header.join(",")].concat(
    state.admin.transactions.map(t => [t.id, t.time, `"${t.method}"`, t.qty, t.amount, t.status].join(","))
  );
  const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
  triggerRealDownload(blob, `snapera-transaksi-${Date.now()}.csv`);
  showToast("Laporan transaksi (.csv) berhasil diunduh!", "success");
}

function renderPricingPreview() {
  const base = Math.max(0, parseInt(document.getElementById("bundleBasePrice").value, 10) || 0);
  const extra = Math.max(0, parseInt(document.getElementById("bundleExtraPrice").value, 10) || 0);
  const wrap = document.getElementById("pricingPreviewCards");
  wrap.innerHTML = [1, 2, 3, 4].map(qty => `
    <div class="p-3 rounded-2xl bg-white/80 border border-zinc-200 flex items-center justify-between">
      <span class="font-bold text-zinc-700">Paket ${qty} Lembar Cetak</span>
      <span class="font-mono font-extrabold text-sm text-[#12121a]">${formatRp(base + (qty - 1) * extra)}</span>
    </div>
  `).join("");
}

function renderAdminGallery() {
  const grid = document.getElementById("adminGalleryGrid");
  grid.innerHTML = "";
  if (!state.admin.gallery.length) {
    grid.innerHTML = `<div class="col-span-full text-center py-10 text-xs text-zinc-500">Belum ada sesi foto baru. Selesaikan 1 sesi di Kiosk untuk melihat arsip IMG &amp; GIF di sini.</div>`;
    return;
  }
  state.admin.gallery.forEach((item, idx) => {
    const card = document.createElement("div");
    card.className = "rounded-2xl overflow-hidden bg-white shadow-md p-2.5 flex flex-col gap-2";
    card.innerHTML = `
      <img src="${item.pngUrl}" alt="${item.label}" class="w-full rounded-xl" />
      <div>
        <div class="text-xs font-extrabold truncate">${item.label}</div>
        <div class="text-[10px] text-zinc-400">${item.time}</div>
      </div>
      <div class="grid grid-cols-3 gap-1">
        <button data-gal-png="${idx}" class="py-1.5 rounded-lg bg-[#12121a] text-white text-[10px] font-bold">PNG</button>
        <button data-gal-gif="${idx}" class="py-1.5 rounded-lg bg-pink-600 text-white text-[10px] font-bold">GIF</button>
        <button data-gal-del="${idx}" class="py-1.5 rounded-lg bg-rose-50 text-rose-700 text-[10px] font-bold">Hapus</button>
      </div>
    `;
    card.querySelector(`[data-gal-png="${idx}"]`).addEventListener("click", () => triggerRealDownload(item.pngUrl, `snapera-${item.id}.png`));
    card.querySelector(`[data-gal-gif="${idx}"]`).addEventListener("click", () => {
      if (item.gifUrl) triggerRealDownload(item.gifUrl, `snapera-${item.id}.gif`);
    });
    card.querySelector(`[data-gal-del="${idx}"]`).addEventListener("click", () => {
      state.admin.gallery.splice(idx, 1);
      renderAdminGallery();
    });
    grid.appendChild(card);
  });
}

let pendingStartBtnPos = "bottom-center";
function highlightBrandingPosBtn(pos) {
  pendingStartBtnPos = pos;
  document.querySelectorAll(".sd-pos-btn").forEach(btn => {
    const active = btn.dataset.btnPos === pos;
    btn.className = active
      ? "sd-pos-btn py-2.5 px-2 rounded-xl border-2 border-amber-400 bg-amber-50 text-xs font-extrabold text-amber-900 shadow-sm transition"
      : "sd-pos-btn py-2.5 px-2 rounded-xl border border-zinc-200 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 transition";
  });
}

function setSettingDeviceTab(tabId) {
  document.querySelectorAll(".sd-tab").forEach(t => {
    const active = t.dataset.sdTab === tabId;
    t.className = `sd-tab px-3.5 py-3 border-b-2 whitespace-nowrap ${
      active ? "border-indigo-600 text-indigo-600 font-extrabold" : "border-transparent text-zinc-500 hover:text-zinc-800"
    }`;
  });
  document.querySelectorAll(".sd-pane").forEach(p => p.classList.add("hidden"));
  const pane = document.getElementById(`sd-pane-${tabId}`);
  if (pane) pane.classList.remove("hidden");
}

function syncEmailProviderFields() {
  const val = document.getElementById("sdEmailProvider").value;
  document.getElementById("sdEmailWebhookBox").classList.toggle("hidden", val !== "webhook");
  document.getElementById("sdEmailJsBox").classList.toggle("hidden", val !== "emailjs");
}

function populateSettingsForm() {
  document.getElementById("sdFlowMode").value = state.admin.flowMode;
  document.getElementById("sdFacingMode").value = state.admin.facingModeDefault || "user";
  document.getElementById("sdMirrorDefault").checked = state.admin.mirrorDefault;
  document.getElementById("sdAnimatedLogo").checked = state.admin.animatedLogo;

  document.getElementById("sdStandbyTime").value = state.admin.standbyTime;
  document.getElementById("sdPaymentTime").value = state.admin.paymentTime;
  document.getElementById("sdFrameTime").value = state.admin.frameTime;
  document.getElementById("sdPhotoTime").value = state.admin.photoTimer;
  document.getElementById("sdInitialCountdown").value = state.admin.initialCountdown;
  document.getElementById("sdEditorTime").value = state.admin.editorTimer;
  document.getElementById("sdEndScreenTime").value = state.admin.endScreenTime;

  document.getElementById("sdPaperStock").value = state.admin.paperStock;
  document.getElementById("sdPaperThreshold").value = state.admin.paperThreshold;

  document.getElementById("sdBrandName").value = state.admin.brandName;
  document.getElementById("sdStartBtnText").value = state.admin.startBtnText;
  document.getElementById("sdColorPrimary").value = state.admin.primaryColor;
  document.getElementById("sdColorSecondary").value = state.admin.secondaryColor;
  document.getElementById("sdColorButton").value = state.admin.buttonColor;
  document.getElementById("sdColorBorder").value = state.admin.borderColor;
  document.getElementById("sdLogoPreviewText").textContent = state.admin.brandName;
  highlightBrandingPosBtn(state.admin.startBtnPos);

  document.getElementById("sdEmailProvider").value = state.admin.emailConfig.provider || "share";
  document.getElementById("sdWebhookUrl").value = state.admin.emailConfig.webhookUrl || "";
  document.getElementById("sdEmailJsService").value = state.admin.emailConfig.emailjsService || "";
  document.getElementById("sdEmailJsTemplate").value = state.admin.emailConfig.emailjsTemplate || "";
  document.getElementById("sdEmailJsKey").value = state.admin.emailConfig.emailjsPublicKey || "";
  syncEmailProviderFields();
}

/* ================================================================
   14. VIRTUAL KEYBOARD
   ================================================================ */
const KB_LAYOUT = [
  ["1","2","3","4","5","6","7","8","9","0"],
  ["Q","W","E","R","T","Y","U","I","O","P"],
  ["A","S","D","F","G","H","J","K","L","@"],
  ["Z","X","C","V","B","N","M",".","_","⌫"],
  ["SPASI", ".com", "HAPUS"]
];

function buildVirtualKeyboard() {
  const container = document.getElementById("kbRows");
  container.innerHTML = "";
  KB_LAYOUT.forEach(row => {
    const rowEl = document.createElement("div");
    rowEl.className = "flex gap-1.5 justify-center";
    row.forEach(key => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `kb-key text-xs sm:text-sm ${key === "SPASI" ? "flex-[3]" : "flex-1"}`;
      btn.textContent = key;
      btn.addEventListener("click", () => {
        playTone(420, 0.03, "sine", 0.05);
        const inp = state.kbTargetInput;
        if (!inp) return;
        if (key === "⌫") inp.value = inp.value.slice(0, -1);
        else if (key === "HAPUS") inp.value = "";
        else if (key === "SPASI") inp.value += " ";
        else inp.value += inp.type === "email" ? key.toLowerCase() : key;
        inp.dispatchEvent(new Event("input"));
      });
      rowEl.appendChild(btn);
    });
    container.appendChild(rowEl);
  });
}

function openVirtualKeyboard(inputEl, label) {
  state.kbTargetInput = inputEl;
  document.getElementById("kbTargetLabel").textContent = label;
  document.getElementById("virtualKeyboard").classList.remove("hidden");
}
function closeVirtualKeyboard() {
  document.getElementById("virtualKeyboard").classList.add("hidden");
  state.kbTargetInput = null;
}

/* ================================================================
   15. EVENT BINDING & BOOTSTRAP
   ================================================================ */
async function bootApp() {
  loadPersistentState();
  // Preload any custom template overlays saved in localStorage
  for (const tpl of LAYOUTS) {
    if (tpl.overlayDataUrl) overlayImgCache[tpl.id] = await loadImageObj(tpl.overlayDataUrl);
    if (tpl.decorations && tpl.decorations.length) {
      tpl.decorations.forEach(d => { if (d.kind === "image" && d.src) ensureDecorImage(d.src); });
    }
  }

  lucide.createIcons();
  buildVirtualKeyboard();
  bindEditorCanvasEvents();
  bindBuilderCanvasEvents();

  // Unlock Web Audio on first gesture
  window.addEventListener("pointerdown", () => { getAudioCtx(); }, { once: true, passive: true });

  // Global Kiosk controls
  document.getElementById("btnToggleSound").addEventListener("click", () => {
    state.soundOn = !state.soundOn;
    document.getElementById("iconSound").setAttribute("data-lucide", state.soundOn ? "volume-2" : "volume-x");
    lucide.createIcons();
    if (state.soundOn) playTone(520, 0.06);
  });

  document.getElementById("btnGlobalBack").addEventListener("click", () => {
    playTone(380, 0.05);
    if (state.screen === "paywall") setScreen("welcome", { postSession: false });
    else if (state.screen === "layout") setScreen("paywall");
    else if (state.screen === "editor") setScreen("capture");
  });

  document.getElementById("btnAdminLock").addEventListener("click", () => {
    playTone(540, 0.06);
    switchAppMode("admin");
  });

  document.getElementById("btnStartSession").addEventListener("click", () => {
    playTone(540, 0.07);
    setScreen("paywall");
  });

  // Paywall
  document.getElementById("btnPrintMinus").addEventListener("click", () => {
    if (state.payment.printQty > 1) { playTone(420, 0.05); state.payment.printQty--; updatePaywallSummary(); }
  });
  document.getElementById("btnPrintPlus").addEventListener("click", () => {
    if (state.payment.printQty < 6) { playTone(520, 0.05); state.payment.printQty++; updatePaywallSummary(); }
  });
  document.getElementById("btnMethodQris").addEventListener("click", () => {
    playTone(480, 0.05);
    if (calcTotalPrice() === 0) completePayment("Voucher 100% gratis aktif!", "Voucher (FREE)");
    else showPaywallSub("qris");
  });
  document.getElementById("btnMethodTicket").addEventListener("click", () => { playTone(480, 0.05); showPaywallSub("ticket"); });
  document.getElementById("btnMethodVoucher").addEventListener("click", () => {
    playTone(480, 0.05);
    const inp = document.getElementById("inputVoucherCode");
    inp.value = "";
    document.getElementById("voucherHintModal").textContent =
      "Kode tersedia: " + (state.admin.vouchers.map(v => v.code).join(", ") || "(belum ada)");
    openModal("modalVoucher");
    openVirtualKeyboard(inp, "Ketik Kode Voucher");
  });
  document.getElementById("btnCloseVoucher").addEventListener("click", () => { closeModal("modalVoucher"); closeVirtualKeyboard(); });
  document.getElementById("btnClaimVoucher").addEventListener("click", () => {
    const code = document.getElementById("inputVoucherCode").value.trim().toUpperCase();
    const found = state.admin.vouchers.find(v => v.code === code);
    if (!found) { showToast("Kode voucher tidak valid.", "error"); return; }
    const base = state.payment.basePrice + (state.payment.printQty - 1) * state.payment.extraPrintPrice;
    state.payment.voucherCode = found.code;
    if (found.type === "free") state.payment.discountAmount = base;
    else if (found.type === "nominal") state.payment.discountAmount = found.value;
    else state.payment.discountAmount = Math.round((base * found.value) / 100);
    closeModal("modalVoucher");
    closeVirtualKeyboard();
    updatePaywallSummary();
    if (calcTotalPrice() === 0) completePayment(`Voucher ${found.code} berhasil! 100% gratis.`, `Voucher (${found.code})`);
    else { showToast(`Voucher ${found.code} diterapkan!`, "success"); showPaywallSub("qris"); }
  });

  document.getElementById("btnBackToMethodsFromQris").addEventListener("click", () => showPaywallSub("method"));
  document.getElementById("btnBackToMethodsFromTicket").addEventListener("click", () => showPaywallSub("method"));
  document.getElementById("btnSimulateQrisPaid").addEventListener("click", () => completePayment("Pembayaran QRIS terverifikasi otomatis!", "QRIS"));
  document.getElementById("btnSimulateTicketValid").addEventListener("click", () => {
    state.payment.discountAmount = state.payment.basePrice + (state.payment.printQty - 1) * state.payment.extraPrintPrice;
    completePayment("Tiket QR valid! Sesi dimulai.", "Scan Ticket");
  });

  // Layout & Single-Camera Capture + Retake
  document.getElementById("btnConfirmLayout").addEventListener("click", () => {
    playTone(540, 0.06);
    state.capturedPhotos = [];
    setScreen("capture");
  });
  document.getElementById("btnToggleMirror").addEventListener("click", () => {
    state.camera.mirror = !state.camera.mirror;
    updateCameraUI();
  });
  document.getElementById("btnFlipCameraFacing").addEventListener("click", () => {
    state.camera.facingMode = state.camera.facingMode === "user" ? "environment" : "user";
    startWebcam();
  });
  document.getElementById("btnRetryWebcam").addEventListener("click", startWebcam);
  document.getElementById("inputManualUploadShot").addEventListener("change", async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      const imgObj = await loadImageObj(reader.result);
      const nextIdx = state.capturedPhotos.findIndex(p => !p);
      const targetIdx = nextIdx !== -1 ? nextIdx : state.capturedPhotos.length - 1;
      state.capturedPhotos[targetIdx] = { src: reader.result, img: imgObj };
      renderCapturePreview();
      updateCameraUI();
      showToast(`Foto #${targetIdx + 1} berhasil diunggah!`, "success");
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  });
  document.getElementById("btnCancelCountdown").addEventListener("click", () => {
    cancelCaptureCountdown();
    updateCameraUI();
    renderCapturePreview();
    showToast("Hitungan mundur dibatalkan.", "info");
  });
  document.getElementById("btnSingleShot").addEventListener("click", runSingleNextShot);
  document.getElementById("btnTriggerShutter").addEventListener("click", runAutoCaptureSequence);
  document.getElementById("btnRetakeAll").addEventListener("click", () => {
    if (state.camera.isCapturing) return;
    state.capturedPhotos = new Array(getRequiredShotCount()).fill(null);
    updateCameraUI();
    renderCapturePreview();
    showToast("Semua slot dikosongkan. Siap foto ulang!", "info");
  });
  // Click directly on a slot in capturePreviewCanvas to retake it!
  document.getElementById("capturePreviewCanvas").addEventListener("click", (e) => {
    if (state.camera.isCapturing) return;
    const layout = getCurrentLayout();
    const { x, y } = getCanvasCoords(e.currentTarget, e.clientX, e.clientY, layout.canvasW, layout.canvasH);
    const slotIdx = hitTestSlot(x, y);
    if (slotIdx !== -1) {
      const photoIdx = layout.isTwin ? layout.slots[slotIdx].sourceIdx : slotIdx;
      if (state.capturedPhotos[photoIdx]) retakeSpecificSlot(photoIdx);
    }
  });
  document.getElementById("btnGoToEditor").addEventListener("click", () => { playTone(560, 0.06); prepareDefaultEditorStateAndGo("editor"); });
  document.getElementById("btnExpressSkip").addEventListener("click", () => { playTone(560, 0.06); prepareDefaultEditorStateAndGo("review"); });

  // Editor Controls
  document.getElementById("sliderZoom").addEventListener("input", (e) => {
    const tf = state.editor.slotTransforms[state.editor.selectedSlotIdx];
    if (!tf) return;
    tf.scale = parseFloat(e.target.value);
    document.getElementById("valZoom").textContent = `${tf.scale.toFixed(2)}x`;
    renderEditorCanvas();
  });
  document.getElementById("sliderRotate").addEventListener("input", (e) => {
    const tf = state.editor.slotTransforms[state.editor.selectedSlotIdx];
    if (!tf) return;
    tf.rotate = parseInt(e.target.value, 10);
    document.getElementById("valRotate").textContent = `${tf.rotate}°`;
    renderEditorCanvas();
  });
  document.getElementById("btnFlipPhoto").addEventListener("click", () => {
    const tf = state.editor.slotTransforms[state.editor.selectedSlotIdx];
    if (tf) { tf.flipX = !tf.flipX; renderEditorCanvas(); }
  });
  document.getElementById("btnCenterPhoto").addEventListener("click", () => {
    state.editor.slotTransforms[state.editor.selectedSlotIdx] = { scale: 1, rotate: 0, flipX: false, offsetX: 0, offsetY: 0 };
    syncLeftControls();
    renderEditorCanvas();
  });
  document.getElementById("btnResetNudge").addEventListener("click", () => {
    const tf = state.editor.slotTransforms[state.editor.selectedSlotIdx];
    if (tf) { tf.offsetX = 0; tf.offsetY = 0; renderEditorCanvas(); }
  });
  document.querySelectorAll(".nudge-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const [dx, dy] = btn.dataset.nudge.split(",").map(Number);
      const tf = state.editor.slotTransforms[state.editor.selectedSlotIdx];
      if (tf) { tf.offsetX += dx; tf.offsetY += dy; renderEditorCanvas(); }
    });
  });
  document.getElementById("sliderOverlaySize").addEventListener("input", (e) => {
    const ov = state.editor.overlays.find(o => o.id === state.editor.selectedOverlayId);
    if (ov) { ov.size = parseInt(e.target.value, 10); document.getElementById("valOverlaySize").textContent = `${ov.size}px`; renderEditorCanvas(); }
  });
  document.getElementById("sliderOverlayRot").addEventListener("input", (e) => {
    const ov = state.editor.overlays.find(o => o.id === state.editor.selectedOverlayId);
    if (ov) { ov.rot = parseInt(e.target.value, 10); document.getElementById("valOverlayRot").textContent = `${ov.rot}°`; renderEditorCanvas(); }
  });
  document.getElementById("btnDeleteOverlay").addEventListener("click", () => {
    state.editor.overlays = state.editor.overlays.filter(o => o.id !== state.editor.selectedOverlayId);
    state.editor.selectedOverlayId = null;
    state.editor.selectedType = "slot";
    syncLeftControls();
    renderEditorCanvas();
  });

  const wizOrder = ["photos", "filter", "bg", "decor"];
  document.querySelectorAll(".wiz-tab").forEach(b => b.addEventListener("click", () => { playTone(480, 0.04); setWizardTab(b.dataset.wizTab); }));
  document.getElementById("btnWizPrev").addEventListener("click", () => { const i = wizOrder.indexOf(state.editor.activeWizTab); if (i > 0) setWizardTab(wizOrder[i - 1]); });
  const goNextWiz = () => { const i = wizOrder.indexOf(state.editor.activeWizTab); if (i < wizOrder.length - 1) setWizardTab(wizOrder[i + 1]); else setScreen("review"); };
  document.getElementById("btnWizNext").addEventListener("click", goNextWiz);
  document.getElementById("btnWizSkip").addEventListener("click", goNextWiz);
  document.getElementById("btnToggleDateStamp").addEventListener("click", () => {
    state.editor.showDateStamp = !state.editor.showDateStamp;
    const b = document.getElementById("btnToggleDateStamp");
    b.textContent = state.editor.showDateStamp ? "ON" : "OFF";
    b.className = `px-3.5 py-1.5 rounded-full text-xs font-extrabold ${state.editor.showDateStamp ? "bg-[#12121a] text-white" : "bg-zinc-200 text-zinc-600"}`;
    renderEditorCanvas();
  });
  document.getElementById("btnAddTextOverlay").addEventListener("click", () => {
    const inp = document.getElementById("inputCustomText");
    if (!inp.value.trim()) { showToast("Ketik teks terlebih dahulu.", "warn"); return; }
    addOverlay("text", inp.value.trim());
    inp.value = "";
    closeVirtualKeyboard();
  });
  document.getElementById("btnOpenTextKeyboard").addEventListener("click", () => openVirtualKeyboard(document.getElementById("inputCustomText"), "Ketik Caption Teks"));

  // Review Screen Downloads & Email
  document.querySelectorAll(".review-tab").forEach(b => b.addEventListener("click", () => { playTone(500, 0.04); setReviewTab(b.dataset.reviewTab); }));
  document.getElementById("btnDownloadPng").addEventListener("click", exportHighResPNG);
  document.getElementById("btnDownloadGif").addEventListener("click", exportRealGIF);
  document.getElementById("btnDownloadSheet").addEventListener("click", exportPrintSheet);
  document.getElementById("btnOpenMicrositeModal").addEventListener("click", () => {
    const mainUrl = state.review.pngDataUrl || "";
    document.getElementById("micrositeMainImg").src = mainUrl;
    const thumbRow = document.getElementById("micrositeThumbRow");
    thumbRow.innerHTML = "";
    const items = [mainUrl, state.review.gifObjectUrl, ...state.capturedPhotos.filter(Boolean).map(p => p.src)].filter(Boolean);
    items.forEach(u => {
      const im = document.createElement("img");
      im.src = u;
      im.className = "w-11 h-11 rounded-lg object-cover border-2 border-zinc-700 hover:border-pink-400 cursor-pointer shrink-0";
      im.addEventListener("click", () => { document.getElementById("micrositeMainImg").src = u; });
      thumbRow.appendChild(im);
    });
    openModal("modalMicrosite");
  });
  document.getElementById("btnCloseMicrosite").addEventListener("click", () => closeModal("modalMicrosite"));
  document.getElementById("btnMicrositeDownload").addEventListener("click", exportHighResPNG);
  const btnMicroGif = document.getElementById("btnMicrositeDownloadGif");
  if (btnMicroGif) btnMicroGif.addEventListener("click", exportRealGIF);
  document.getElementById("btnOpenEmailKeyboard").addEventListener("click", () => openVirtualKeyboard(document.getElementById("inputReviewEmail"), "Masukkan Email"));
  document.getElementById("btnSendEmail").addEventListener("click", sendSoftfileToEmail);
  document.getElementById("btnFinishSession").addEventListener("click", () => {
    showToast("Sesi selesai! Standby bersih aktif dalam " + state.admin.standbyTime + " detik.", "success");
    resetAndGoWelcome(true);
  });
  document.getElementById("btnCloseKeyboard").addEventListener("click", closeVirtualKeyboard);

  // ================================================================
  // ADMIN NAVIGATION & ACTIONS (CLEAN, ZERO DUPLICATES)
  // ================================================================
  document.querySelectorAll(".admin-nav-btn").forEach(btn => {
    btn.addEventListener("click", () => setAdminPage(btn.dataset.adminPage));
  });
  document.getElementById("btnAdminLogout").addEventListener("click", () => switchAppMode("kiosk"));
  document.getElementById("btnAdminExitMobile").addEventListener("click", () => switchAppMode("kiosk"));

  document.getElementById("btnCopyActivation").addEventListener("click", () => {
    if (navigator.clipboard) navigator.clipboard.writeText("SNP-2026-001").catch(() => {});
    showToast("Activation Code disalin: SNP-2026-001", "success");
  });

  document.getElementById("btnRefillPaper").addEventListener("click", () => {
    state.admin.paperStock = 50;
    savePersistentState();
    refreshAdminDashboard();
    showToast("Stok kertas printer diisi ulang ke 50 lembar.", "success");
  });

  const openCreateVoucherModal = () => {
    document.getElementById("newVoucherCode").value = "";
    openModal("modalAdminVoucher");
  };
  const openCreateTicketModal = () => {
    const code = "TKT-" + Math.floor(100000 + Math.random() * 900000);
    document.getElementById("adminTicketCodeText").textContent = code;
    drawProceduralQR("adminTicketQrCanvas", code);
    openModal("modalAdminTicket");
  };
  document.getElementById("btnTileCreateVoucher").addEventListener("click", openCreateVoucherModal);
  document.getElementById("btnTxCreateVoucher").addEventListener("click", openCreateVoucherModal);
  document.getElementById("btnTileCreateTicket").addEventListener("click", openCreateTicketModal);
  document.getElementById("btnTxCreateTicket").addEventListener("click", openCreateTicketModal);
  document.getElementById("btnTileExportCsv").addEventListener("click", exportTransactionsCSV);
  document.getElementById("btnExportTxCsv").addEventListener("click", exportTransactionsCSV);

  document.getElementById("btnCloseAdminVoucher").addEventListener("click", () => closeModal("modalAdminVoucher"));
  document.getElementById("btnSaveAdminVoucher").addEventListener("click", () => {
    const code = document.getElementById("newVoucherCode").value.trim().toUpperCase();
    if (!code) { showToast("Masukkan kode voucher.", "warn"); return; }
    const type = document.getElementById("newVoucherType").value;
    const val = parseInt(document.getElementById("newVoucherVal").value, 10) || 0;
    state.admin.vouchers.push({ code, type, value: val });
    savePersistentState();
    closeModal("modalAdminVoucher");
    renderAdminVouchers();
    refreshAdminDashboard();
    document.getElementById("successModalMsg").textContent = `Voucher "${code}" berhasil dibuat!`;
    openModal("modalSettingSuccess");
    playSuccessChime();
  });
  document.getElementById("btnCloseAdminTicket").addEventListener("click", () => closeModal("modalAdminTicket"));
  document.getElementById("btnCloseSettingSuccess").addEventListener("click", () => closeModal("modalSettingSuccess"));

  // Transactions filter
  document.getElementById("txSearchInput").addEventListener("input", renderAdminTransactions);
  document.getElementById("txMethodFilter").addEventListener("change", renderAdminTransactions);

  // Pricing
  document.getElementById("bundleBasePrice").addEventListener("input", renderPricingPreview);
  document.getElementById("bundleExtraPrice").addEventListener("input", renderPricingPreview);
  document.getElementById("btnSaveBundlePricing").addEventListener("click", () => {
    state.payment.basePrice = Math.max(0, parseInt(document.getElementById("bundleBasePrice").value, 10) || 25000);
    state.payment.extraPrintPrice = Math.max(0, parseInt(document.getElementById("bundleExtraPrice").value, 10) || 10000);
    savePersistentState();
    document.getElementById("successModalMsg").textContent = "Harga Bundle berhasil diperbarui!";
    openModal("modalSettingSuccess");
  });

  // Gallery
  document.getElementById("btnClearAdminGallery").addEventListener("click", () => {
    state.admin.gallery = [];
    renderAdminGallery();
    showToast("Galeri arsip dikosongkan.", "info");
  });

  // Template Manager & Builder
  document.getElementById("btnTplModeList").addEventListener("click", () => {
    setTemplateAdminMode("list");
    renderAdminTemplateList();
  });
  document.getElementById("btnTplModeCreate").addEventListener("click", () => openTemplateInBuilder(null));
  document.getElementById("btnBuilderBackToList").addEventListener("click", () => {
    setTemplateAdminMode("list");
    renderAdminTemplateList();
  });
  document.getElementById("tplCategoryFilter").addEventListener("change", renderAdminTemplateList);

  document.querySelectorAll(".tpl-preset-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const base = DEFAULT_LAYOUTS.find(l => l.id === btn.dataset.preset);
      if (!base) return;
      state.builder.slots = JSON.parse(JSON.stringify(base.slots));
      state.builder.printSecondary = Boolean(base.isTwin);
      document.getElementById("builderPrintSecondary").checked = state.builder.printSecondary;
      state.builder.selectedIdx = 0;
      syncBuilderInspector();
      renderBuilderCanvas();
    });
  });

  const updateSlotFromInputs = () => {
    if (state.builder.selectedKind === "decor") {
      const d = state.builder.decorations[state.builder.selectedDecorIdx];
      if (!d) return;
      d.size = Math.max(16, Math.min(240, parseInt(document.getElementById("bSlotW").value, 10) || d.size || 48));
      d.x = Math.max(0, Math.min(360, parseInt(document.getElementById("bSlotX").value, 10) || 0));
      d.y = Math.max(0, Math.min(960, parseInt(document.getElementById("bSlotY").value, 10) || 0));
      syncBuilderInspector();
      renderBuilderCanvas();
      return;
    }
    const s = state.builder.slots[state.builder.selectedIdx];
    if (!s) return;
    s.w = Math.max(40, parseInt(document.getElementById("bSlotW").value, 10) || 160);
    s.h = Math.max(40, parseInt(document.getElementById("bSlotH").value, 10) || 160);
    s.x = Math.max(0, parseInt(document.getElementById("bSlotX").value, 10) || 0);
    s.y = Math.max(0, parseInt(document.getElementById("bSlotY").value, 10) || 0);
    s.shape = document.getElementById("bSlotShape").value;
    s.r = Math.max(0, parseInt(document.getElementById("bSlotRadius").value, 10) || 0);
    syncBuilderInspector();
    renderBuilderCanvas();
  };
  ["bSlotW", "bSlotH", "bSlotX", "bSlotY", "bSlotShape", "bSlotRadius"].forEach(id => {
    document.getElementById(id).addEventListener("input", updateSlotFromInputs);
  });

  // Template Builder: Add Emoji Sticker, Custom Text, and PNG Sticker
  document.querySelectorAll("[data-builder-sticker]").forEach(btn => {
    btn.addEventListener("click", () => {
      const emoji = btn.dataset.builderSticker;
      state.builder.decorations.push({
        id: "dec_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
        kind: "sticker",
        content: emoji,
        x: 180,
        y: 160 + (state.builder.decorations.length % 5) * 90,
        size: 52,
        rotation: 0
      });
      state.builder.selectedKind = "decor";
      state.builder.selectedDecorIdx = state.builder.decorations.length - 1;
      playTone(620, 0.05);
      syncBuilderInspector();
      renderBuilderCanvas();
    });
  });

  document.getElementById("btnBuilderAddText").addEventListener("click", () => {
    state.builder.decorations.push({
      id: "dec_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
      kind: "text",
      content: "MEMORIES",
      color: state.builder.textColor || "#ffffff",
      x: 180,
      y: 120 + (state.builder.decorations.length % 4) * 110,
      size: 26,
      rotation: 0
    });
    state.builder.selectedKind = "decor";
    state.builder.selectedDecorIdx = state.builder.decorations.length - 1;
    playTone(640, 0.05);
    syncBuilderInspector();
    renderBuilderCanvas();
  });

  document.getElementById("builderAddImageSticker").addEventListener("change", (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      const dataUrl = r.result;
      ensureDecorImage(dataUrl, renderBuilderCanvas);
      state.builder.decorations.push({
        id: "dec_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
        kind: "image",
        src: dataUrl,
        x: 180,
        y: 220,
        size: 92,
        rotation: 0
      });
      state.builder.selectedKind = "decor";
      state.builder.selectedDecorIdx = state.builder.decorations.length - 1;
      e.target.value = "";
      playTone(680, 0.05);
      syncBuilderInspector();
      renderBuilderCanvas();
    };
    r.readAsDataURL(f);
  });

  const syncSelectedDecorFromPanel = () => {
    const d = state.builder.decorations[state.builder.selectedDecorIdx];
    if (!d) return;
    d.content = document.getElementById("bDecorContent").value;
    d.color = document.getElementById("bDecorColor").value;
    d.size = parseInt(document.getElementById("bDecorSize").value, 10) || 48;
    d.rotation = parseInt(document.getElementById("bDecorRot").value, 10) || 0;
    document.getElementById("bDecorSizeVal").textContent = `${d.size}px`;
    document.getElementById("bDecorRotVal").textContent = `${d.rotation}°`;
    renderBuilderCanvas();
  };
  ["bDecorContent", "bDecorColor", "bDecorSize", "bDecorRot"].forEach(id => {
    document.getElementById(id).addEventListener("input", syncSelectedDecorFromPanel);
  });
  document.getElementById("btnBuilderDupDecor").addEventListener("click", () => {
    const d = state.builder.decorations[state.builder.selectedDecorIdx];
    if (!d) return;
    const copy = JSON.parse(JSON.stringify(d));
    copy.id = "dec_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6);
    copy.x = Math.min(340, copy.x + 24);
    copy.y = Math.min(930, copy.y + 24);
    state.builder.decorations.push(copy);
    state.builder.selectedKind = "decor";
    state.builder.selectedDecorIdx = state.builder.decorations.length - 1;
    syncBuilderInspector();
    renderBuilderCanvas();
  });
  document.getElementById("btnBuilderDelDecor").addEventListener("click", () => {
    if (state.builder.selectedDecorIdx < 0) return;
    state.builder.decorations.splice(state.builder.selectedDecorIdx, 1);
    state.builder.selectedDecorIdx = state.builder.decorations.length - 1;
    if (state.builder.selectedDecorIdx < 0) state.builder.selectedKind = "slot";
    syncBuilderInspector();
    renderBuilderCanvas();
  });

  document.querySelectorAll("[data-align-slot]").forEach(btn => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.alignSlot;
      const W = 360, H = 960;
      playTone(540, 0.04);

      if (state.builder.selectedKind === "decor" && mode !== "distribute-v" && mode !== "fit-width") {
        const d = state.builder.decorations[state.builder.selectedDecorIdx];
        if (!d) return;
        const half = Math.round((d.size || 48) / 2);
        if (mode === "left") d.x = Math.max(16, half);
        else if (mode === "center-x") d.x = Math.round(W / 2);
        else if (mode === "right") d.x = Math.min(W - 16, W - half);
        else if (mode === "top") d.y = Math.max(20, half);
        else if (mode === "center-y") d.y = Math.round(H / 2);
        else if (mode === "bottom") d.y = Math.min(H - 20, H - half);
        else if (mode === "center-both") { d.x = Math.round(W / 2); d.y = Math.round(H / 2); }
        syncBuilderInspector();
        renderBuilderCanvas();
        return;
      }

      const slots = state.builder.slots;
      const s = slots[state.builder.selectedIdx];
      if (!s) return;

      if (mode === "left") {
        s.x = 0;
      } else if (mode === "center-x") {
        s.x = Math.round((W - s.w) / 2);
      } else if (mode === "right") {
        s.x = Math.max(0, Math.round(W - s.w));
      } else if (mode === "top") {
        s.y = 0;
      } else if (mode === "center-y") {
        s.y = Math.round((H - s.h) / 2);
      } else if (mode === "bottom") {
        s.y = Math.max(0, Math.round(H - s.h));
      } else if (mode === "center-both") {
        s.x = Math.round((W - s.w) / 2);
        s.y = Math.round((H - s.h) / 2);
      } else if (mode === "fit-width") {
        const margin = 18;
        s.w = W - margin * 2;
        s.x = margin;
      } else if (mode === "distribute-v") {
        const topPad = 56;
        const bottomPad = 68;
        const usableH = H - topPad - bottomPad;
        const totalSlotsH = slots.reduce((sum, item) => sum + item.h, 0);
        const gap = slots.length > 1 ? Math.max(10, Math.floor((usableH - totalSlotsH) / (slots.length - 1))) : 0;
        let cursorY = slots.length === 1
          ? Math.round((H - slots[0].h) / 2)
          : Math.max(topPad, Math.round(topPad + Math.max(0, (usableH - (totalSlotsH + gap * (slots.length - 1))) / 2)));
        slots.forEach(item => {
          item.x = Math.round((W - item.w) / 2);
          item.y = Math.max(0, Math.min(H - item.h, Math.round(cursorY)));
          cursorY += item.h + gap;
        });
        showToast("Semua slot diratakan ke tengah & jaraknya disejajarkan.", "success");
      }

      syncBuilderInspector();
      renderBuilderCanvas();
    });
  });
  document.getElementById("builderBgColor").addEventListener("input", (e) => { state.builder.bgColor = e.target.value; renderBuilderCanvas(); });
  document.getElementById("builderTextColor").addEventListener("input", (e) => { state.builder.textColor = e.target.value; renderBuilderCanvas(); });
  document.getElementById("builderFooterText").addEventListener("input", (e) => { state.builder.footerText = e.target.value; renderBuilderCanvas(); });
  document.getElementById("builderOverlayUpload").addEventListener("change", (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = async () => {
      state.builder.overlayDataUrl = r.result;
      state.builder.overlayImg = await loadImageObj(r.result);
      document.getElementById("btnClearBuilderOverlay").classList.remove("hidden");
      renderBuilderCanvas();
    };
    r.readAsDataURL(f);
  });
  document.getElementById("btnClearBuilderOverlay").addEventListener("click", () => {
    state.builder.overlayDataUrl = null;
    state.builder.overlayImg = null;
    document.getElementById("btnClearBuilderOverlay").classList.add("hidden");
    renderBuilderCanvas();
  });
  document.getElementById("btnBuilderAddSlot").addEventListener("click", () => {
    state.builder.slots.push({ x: 130, y: 220, w: 180, h: 180, shape: "round", r: 14 });
    state.builder.selectedIdx = state.builder.slots.length - 1;
    syncBuilderInspector();
    renderBuilderCanvas();
  });
  document.getElementById("btnBuilderDupSlot").addEventListener("click", () => {
    const cur = state.builder.slots[state.builder.selectedIdx];
    if (!cur) return;
    state.builder.slots.push({ ...cur, x: Math.min(360 - cur.w, cur.x + 20), y: Math.min(960 - cur.h, cur.y + 20) });
    state.builder.selectedIdx = state.builder.slots.length - 1;
    syncBuilderInspector();
    renderBuilderCanvas();
  });
  document.getElementById("btnBuilderDelSlot").addEventListener("click", () => {
    if (state.builder.slots.length <= 1) { showToast("Minimal harus ada 1 slot foto.", "warn"); return; }
    state.builder.slots.splice(state.builder.selectedIdx, 1);
    state.builder.selectedIdx = Math.max(0, state.builder.selectedIdx - 1);
    syncBuilderInspector();
    renderBuilderCanvas();
  });
  document.getElementById("btnSaveBuilderTemplate").addEventListener("click", () => {
    const name = document.getElementById("builderTemplateName").value.trim() || "Custom Template";
    const category = document.getElementById("builderCategory").value || "Custom Event";
    const isTwin = document.getElementById("builderPrintSecondary").checked;
    const slotsCopy = state.builder.slots.map((s, idx) => ({
      x: Math.round(s.x), y: Math.round(s.y), w: Math.round(s.w), h: Math.round(s.h),
      shape: s.shape || "round", r: s.r !== undefined ? s.r : 14,
      ...(isTwin ? { sourceIdx: idx % 3 } : {})
    }));

    if (state.builder.editingId) {
      const target = LAYOUTS.find(l => l.id === state.builder.editingId);
      if (target) {
        target.name = name;
        target.category = category;
        target.desc = `${slotsCopy.length} slot foto • ${isTwin ? "Print 2×6 Cut" : "Rasio 4R"}`;
        target.isTwin = isTwin;
        target.customBg = state.builder.bgColor;
        target.customTextCol = state.builder.textColor;
        target.customFooter = state.builder.footerText;
        target.overlayDataUrl = state.builder.overlayDataUrl;
        target.decorations = JSON.parse(JSON.stringify(state.builder.decorations || []));
        target.slots = slotsCopy;
        if (state.builder.overlayImg) overlayImgCache[target.id] = state.builder.overlayImg;
      }
      document.getElementById("successModalMsg").textContent = `Template "${name}" berhasil diperbarui!`;
    } else {
      const newId = "custom_" + Date.now();
      const newTpl = {
        id: newId,
        category,
        name,
        desc: `${slotsCopy.length} slot foto • ${isTwin ? "Print 2×6 Cut" : "Custom Frame"}`,
        priceDelta: 0,
        canvasW: 360,
        canvasH: 960,
        isTwin,
        enabled: true,
        builtIn: false,
        customBg: state.builder.bgColor,
        customTextCol: state.builder.textColor,
        customFooter: state.builder.footerText,
        overlayDataUrl: state.builder.overlayDataUrl,
        decorations: JSON.parse(JSON.stringify(state.builder.decorations || [])),
        slots: slotsCopy
      };
      LAYOUTS.push(newTpl);
      if (state.builder.overlayImg) overlayImgCache[newId] = state.builder.overlayImg;
      document.getElementById("successModalMsg").textContent = `Template baru "${name}" berhasil ditambahkan ke Kiosk!`;
    }
    savePersistentState();
    setTemplateAdminMode("list");
    renderAdminTemplateList();
    openModal("modalSettingSuccess");
    playSuccessChime();
  });

  // Settings Page 5-Tab Controls
  document.querySelectorAll(".sd-tab").forEach(t => t.addEventListener("click", () => setSettingDeviceTab(t.dataset.sdTab)));
  document.querySelectorAll(".sd-pos-btn").forEach(btn => {
    btn.addEventListener("click", () => { playTone(500, 0.04); highlightBrandingPosBtn(btn.dataset.btnPos); });
  });
  document.getElementById("sdEmailProvider").addEventListener("change", syncEmailProviderFields);
  document.getElementById("sdBrandName").addEventListener("input", (e) => {
    document.getElementById("sdLogoPreviewText").textContent = e.target.value.trim() || "snapera";
  });
  document.getElementById("sdUploadLogo").addEventListener("change", (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      state.admin.customLogoUrl = r.result;
      const img = document.getElementById("sdLogoPreviewImg");
      img.src = r.result;
      img.classList.remove("hidden");
      document.getElementById("sdLogoPreviewText").classList.add("hidden");
      document.getElementById("btnResetLogoUpload").classList.remove("hidden");
    };
    r.readAsDataURL(f);
  });
  document.getElementById("btnResetLogoUpload").addEventListener("click", () => {
    state.admin.customLogoUrl = null;
    document.getElementById("sdLogoPreviewImg").classList.add("hidden");
    document.getElementById("sdLogoPreviewText").classList.remove("hidden");
    document.getElementById("btnResetLogoUpload").classList.add("hidden");
  });
  document.getElementById("sdUploadBg").addEventListener("change", (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      state.admin.customBgUrl = r.result;
      document.getElementById("sdBgPreviewBox").style.background = `url(${r.result}) center/cover no-repeat`;
      document.getElementById("btnResetBgUpload").classList.remove("hidden");
    };
    r.readAsDataURL(f);
  });
  document.getElementById("btnResetBgUpload").addEventListener("click", () => {
    state.admin.customBgUrl = null;
    document.getElementById("sdBgPreviewBox").style.background = "radial-gradient(circle at 12% 24%, rgba(255,114,102,0.7), transparent 50%), radial-gradient(circle at 85% 75%, rgba(255,208,102,0.75), transparent 55%), #f6f4ef";
    document.getElementById("btnResetBgUpload").classList.add("hidden");
  });

  document.getElementById("btnSaveSettingDevice").addEventListener("click", () => {
    state.admin.flowMode = document.getElementById("sdFlowMode").value;
    state.admin.facingModeDefault = document.getElementById("sdFacingMode").value;
    state.admin.mirrorDefault = document.getElementById("sdMirrorDefault").checked;
    state.admin.animatedLogo = document.getElementById("sdAnimatedLogo").checked;

    state.admin.standbyTime = Math.max(3, parseInt(document.getElementById("sdStandbyTime").value, 10) || 10);
    state.admin.paymentTime = Math.max(15, parseInt(document.getElementById("sdPaymentTime").value, 10) || 90);
    state.admin.frameTime = Math.max(15, parseInt(document.getElementById("sdFrameTime").value, 10) || 180);
    state.admin.photoTimer = Math.max(60, parseInt(document.getElementById("sdPhotoTime").value, 10) || 300);
    state.admin.initialCountdown = Math.max(1, parseInt(document.getElementById("sdInitialCountdown").value, 10) || 3);
    state.admin.editorTimer = Math.max(30, parseInt(document.getElementById("sdEditorTime").value, 10) || 240);
    state.admin.endScreenTime = Math.max(30, parseInt(document.getElementById("sdEndScreenTime").value, 10) || 180);

    state.admin.paperStock = Math.max(0, parseInt(document.getElementById("sdPaperStock").value, 10) || 0);
    state.admin.paperThreshold = Math.max(1, parseInt(document.getElementById("sdPaperThreshold").value, 10) || 10);

    state.admin.brandName = document.getElementById("sdBrandName").value.trim() || "snapera";
    state.admin.startBtnText = document.getElementById("sdStartBtnText").value.trim() || "Mulai";
    state.admin.startBtnPos = pendingStartBtnPos;
    state.admin.primaryColor = document.getElementById("sdColorPrimary").value;
    state.admin.secondaryColor = document.getElementById("sdColorSecondary").value;
    state.admin.buttonColor = document.getElementById("sdColorButton").value;
    state.admin.borderColor = document.getElementById("sdColorBorder").value;

    state.admin.emailConfig = {
      provider: document.getElementById("sdEmailProvider").value,
      webhookUrl: document.getElementById("sdWebhookUrl").value.trim(),
      emailjsService: document.getElementById("sdEmailJsService").value.trim(),
      emailjsTemplate: document.getElementById("sdEmailJsTemplate").value.trim(),
      emailjsPublicKey: document.getElementById("sdEmailJsKey").value.trim()
    };

    savePersistentState();
    applyBrandingToUI();
    refreshAdminDashboard();
    document.getElementById("successModalMsg").textContent = "Semua pengaturan device berhasil disimpan!";
    openModal("modalSettingSuccess");
    playSuccessChime();
  });

  document.getElementById("btnResetAllSettings").addEventListener("click", () => {
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
    LAYOUTS = JSON.parse(JSON.stringify(DEFAULT_LAYOUTS));
    state.admin.brandName = "snapera";
    state.admin.animatedLogo = true;
    state.admin.customLogoUrl = null;
    state.admin.customBgUrl = null;
    state.admin.startBtnPos = "bottom-center";
    state.admin.primaryColor = "#12121a";
    state.admin.buttonColor = "#12121a";
    applyBrandingToUI();
    populateSettingsForm();
    showToast("Pengaturan dikembalikan ke default snapera.", "info");
  });

  // Initial Boot
  applyBrandingToUI();
  setScreen("welcome", { postSession: false });
}

window.addEventListener("DOMContentLoaded", bootApp);
