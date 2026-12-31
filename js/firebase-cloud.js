import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
    import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-analytics.js";
    import {
      getFirestore, doc, setDoc, getDoc, getDocs, deleteDoc, collection,
      query, orderBy, limit, onSnapshot
    } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";
    import {
      getStorage, ref as storageRef, uploadBytes, getDownloadURL, deleteObject
    } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-storage.js";

    const firebaseConfig = {
      apiKey: "AIzaSyCFk6S_WsZbfXoSjNfN1nP1DYs-vYotquI",
      authDomain: "snapera-b25e3.firebaseapp.com",
      projectId: "snapera-b25e3",
      storageBucket: "snapera-b25e3.firebasestorage.app",
      messagingSenderId: "176631010213",
      appId: "1:176631010213:web:cad05282fcc6a25945ce4c",
      measurementId: "G-GJ3NTF707V"
    };

    const app = initializeApp(firebaseConfig);
    try { getAnalytics(app); } catch (_) {}
    const db = getFirestore(app);
    const storage = getStorage(app);

    // Helper: compress large dataURL for Firestore fallback if Storage rules/billing aren't active yet
    async function compressDataUrlForFirestore(dataUrl, maxW = 420, quality = 0.78) {
      return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
          const scale = Math.min(1, maxW / img.width);
          const c = document.createElement("canvas");
          c.width = Math.round(img.width * scale);
          c.height = Math.round(img.height * scale);
          c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
          resolve(c.toDataURL("image/jpeg", quality));
        };
        img.onerror = () => resolve("");
        img.src = dataUrl;
      });
    }

    const withTimeout = (promise, ms = 12000) =>
      Promise.race([promise, new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), ms))]);

    window.SnaperaCloud = {
      ready: true,
      projectId: firebaseConfig.projectId,

      async uploadSessionFiles({ id, label, time, createdAt, pngBlob, gifBlob, pngDataUrl, gifDataUrl }) {
        // 1) Try Firebase Storage first for full-resolution HD PNG & Live GIF files
        try {
          let pngUrl = "";
          let gifUrl = "";
          if (pngBlob) {
            const pRef = storageRef(storage, `sessions/${id}/photo.png`);
            await withTimeout(uploadBytes(pRef, pngBlob, { contentType: "image/png" }), 15000);
            pngUrl = await withTimeout(getDownloadURL(pRef), 8000);
          }
          if (gifBlob) {
            const gRef = storageRef(storage, `sessions/${id}/live.gif`);
            await withTimeout(uploadBytes(gRef, gifBlob, { contentType: "image/gif" }), 15000);
            gifUrl = await withTimeout(getDownloadURL(gRef), 8000);
          }
          await withTimeout(setDoc(doc(db, "snapera_sessions", id), {
            id, label, time, createdAt, pngUrl, gifUrl, storageMode: "storage"
          }), 10000);
          return { ok: true, mode: "storage", pngUrl, gifUrl };
        } catch (storageErr) {
          // 2) Fallback: save directly to Cloud Firestore (staying safely under 1MB document limit)
          try {
            const compactPng = pngDataUrl ? await compressDataUrlForFirestore(pngDataUrl, 450, 0.8) : "";
            const compactGif = (gifDataUrl && gifDataUrl.length < 520000) ? gifDataUrl : compactPng;
            await withTimeout(setDoc(doc(db, "snapera_sessions", id), {
              id, label, time, createdAt,
              pngUrl: compactPng,
              gifUrl: compactGif,
              storageMode: "firestore"
            }), 10000);
            return { ok: true, mode: "firestore", pngUrl: compactPng, gifUrl: compactGif };
          } catch (fsErr) {
            return { ok: false, error: fsErr?.message || storageErr?.message || "cloud_error" };
          }
        }
      },

      async getSessionFromCloud(sessionId) {
        const snap = await withTimeout(getDoc(doc(db, "snapera_sessions", sessionId)), 10000);
        return snap.exists() ? snap.data() : null;
      },

      async deleteSessionFromCloud(sessionId) {
        try { await deleteDoc(doc(db, "snapera_sessions", sessionId)); } catch (_) {}
        try { await deleteObject(storageRef(storage, `sessions/${sessionId}/photo.png`)); } catch (_) {}
        try { await deleteObject(storageRef(storage, `sessions/${sessionId}/live.gif`)); } catch (_) {}
      },

      async saveStateToCloud(payload) {
        // Keep payload cleanly serializable and compact for Firestore (<1MB)
        const safePayload = JSON.parse(JSON.stringify(payload));
        if (JSON.stringify(safePayload).length > 850000) {
          delete safePayload.layouts; // preserve settings/transactions if custom PNG overlays exceed 1MB
        }
        await withTimeout(setDoc(doc(db, "snapera_state", "main"), {
          ...safePayload,
          updatedAt: Date.now()
        }, { merge: true }), 10000);
      },

      subscribeState(onState) {
        try {
          return onSnapshot(doc(db, "snapera_state", "main"), (snap) => {
            if (snap.exists()) onState(snap.data());
          }, () => {});
        } catch (_) { return () => {}; }
      },

      async fetchAllSessions() {
        try {
          const q = query(collection(db, "snapera_sessions"), orderBy("createdAt", "desc"), limit(100));
          const snap = await withTimeout(getDocs(q), 10000);
          const list = [];
          snap.forEach(d => list.push({ ...d.data(), cloudSaved: true }));
          return list;
        } catch (_) {
          const snap = await withTimeout(getDocs(collection(db, "snapera_sessions")), 10000);
          const list = [];
          snap.forEach(d => list.push({ ...d.data(), cloudSaved: true }));
          return list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)).slice(0, 100);
        }
      },

      subscribeSessions(onSessions) {
        try {
          const q = query(collection(db, "snapera_sessions"), orderBy("createdAt", "desc"), limit(100));
          return onSnapshot(q, (snap) => {
            const list = [];
            snap.forEach(d => list.push({ ...d.data(), cloudSaved: true }));
            onSessions(list);
          }, (err) => {
            console.warn("Firestore sync error:", err?.message || err);
          });
        } catch (_) { return () => {}; }
      }
    };

    window.dispatchEvent(new Event("snapera-firebase-ready"));
