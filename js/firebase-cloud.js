import { initializeApp } from "firebase/app";
    import { getAnalytics } from "firebase/analytics";
    import {
      initializeFirestore, doc, setDoc, getDoc, getDocs, deleteDoc, collection, onSnapshot
    } from "firebase/firestore";
    import {
      getStorage, ref as storageRef, uploadBytes, getDownloadURL, deleteObject
    } from "firebase/storage";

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
    const db = initializeFirestore(app, {
      experimentalAutoDetectLongPolling: true,
      useFetchStreams: false
    });
    const storage = getStorage(app);

    const REST_BASE = `https://firestore.googleapis.com/v1/projects/${firebaseConfig.projectId}/databases/(default)/documents`;

    const withTimeout = (promise, ms = 12000) =>
      Promise.race([promise, new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), ms))]);

    async function restSaveSession(payload) {
      const url = `${REST_BASE}/snapera_sessions/${encodeURIComponent(payload.id)}?key=${encodeURIComponent(firebaseConfig.apiKey)}`;
      const body = {
        fields: {
          id: { stringValue: String(payload.id || "") },
          label: { stringValue: String(payload.label || "") },
          time: { stringValue: String(payload.time || "") },
          device: { stringValue: String(payload.device || "Web") },
          createdAt: { integerValue: String(payload.createdAt || Date.now()) },
          pngUrl: { stringValue: String(payload.pngUrl || "") },
          gifUrl: { stringValue: String(payload.gifUrl || "") },
          photoCount: { integerValue: String(payload.photoCount || 0) },
          storageMode: { stringValue: String(payload.storageMode || "firestore") }
        }
      };
      const resp = await withTimeout(fetch(url, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      }), 15000);
      if (!resp.ok) {
        let msg = `HTTP ${resp.status}`;
        try {
          const j = await resp.json();
          if (j?.error?.status) msg = j.error.status;
          else if (j?.error?.message) msg = j.error.message.slice(0, 40);
        } catch (_) {}
        throw new Error(msg);
      }
      return true;
    }

    async function restSaveSinglePhotos(sessionId, photosArr) {
      if (!Array.isArray(photosArr) || !photosArr.length) return true;
      const docId = `${sessionId}__photos`;
      const url = `${REST_BASE}/snapera_sessions/${encodeURIComponent(docId)}?key=${encodeURIComponent(firebaseConfig.apiKey)}`;
      const body = {
        fields: {
          parentId: { stringValue: String(sessionId) },
          isPhotosBundle: { booleanValue: true },
          photos: {
            arrayValue: {
              values: photosArr.map(u => ({ stringValue: String(u || "") }))
            }
          }
        }
      };
      const resp = await withTimeout(fetch(url, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      }), 15000);
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      return true;
    }

    async function restGetDoc(docId) {
      const url = `${REST_BASE}/snapera_sessions/${encodeURIComponent(docId)}?key=${encodeURIComponent(firebaseConfig.apiKey)}`;
      const resp = await withTimeout(fetch(url), 10000);
      if (!resp.ok) return null;
      const d = await resp.json();
      const f = d.fields || {};
      const arrVals = f.photos?.arrayValue?.values;
      return {
        id: f.id?.stringValue || docId,
        label: f.label?.stringValue || "Snapera Strip",
        time: f.time?.stringValue || "",
        device: f.device?.stringValue || "",
        createdAt: Number(f.createdAt?.integerValue || f.createdAt?.doubleValue || 0),
        pngUrl: f.pngUrl?.stringValue || "",
        gifUrl: f.gifUrl?.stringValue || "",
        photoCount: Number(f.photoCount?.integerValue || 0),
        storageMode: f.storageMode?.stringValue || "firestore",
        photos: Array.isArray(arrVals) ? arrVals.map(v => v.stringValue || "").filter(Boolean) : []
      };
    }

    async function restListSessions() {
      const url = `${REST_BASE}/snapera_sessions?pageSize=100&key=${encodeURIComponent(firebaseConfig.apiKey)}`;
      const resp = await withTimeout(fetch(url), 12000);
      if (!resp.ok) {
        let msg = `HTTP ${resp.status}`;
        try { const j = await resp.json(); if (j?.error?.status) msg = j.error.status; } catch (_) {}
        throw new Error(msg);
      }
      const data = await resp.json();
      const docs = Array.isArray(data.documents) ? data.documents : [];
      return docs
        .filter(d => {
          const docId = d.name.split("/").pop();
          return !docId.endsWith("__photos") && !d.fields?.isPhotosBundle?.booleanValue;
        })
        .map(d => {
          const f = d.fields || {};
          return {
            id: f.id?.stringValue || d.name.split("/").pop(),
            label: f.label?.stringValue || "Snapera Strip",
            time: f.time?.stringValue || "",
            device: f.device?.stringValue || "",
            createdAt: Number(f.createdAt?.integerValue || f.createdAt?.doubleValue || 0),
            pngUrl: f.pngUrl?.stringValue || "",
            gifUrl: f.gifUrl?.stringValue || "",
            photoCount: Number(f.photoCount?.integerValue || 0),
            storageMode: f.storageMode?.stringValue || "firestore",
            cloudSaved: true
          };
        })
        .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    }

    async function compressDataUrlForFirestore(dataUrl, maxW = 360, quality = 0.78) {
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

    window.SnaperaCloud = {
      ready: true,
      projectId: firebaseConfig.projectId,

      async uploadSessionFiles({ id, label, time, createdAt, device = "Web", pngBlob, gifBlob, pngDataUrl, gifDataUrl, singlePhotos = [] }) {
        let compactPng = pngDataUrl ? await compressDataUrlForFirestore(pngDataUrl, 420, 0.80) : "";
        if (compactPng.length > 280000) {
          compactPng = await compressDataUrlForFirestore(pngDataUrl, 320, 0.72);
        }
        const safeGifBudget = Math.max(0, 680000 - compactPng.length);
        const compactGif = (gifDataUrl && gifDataUrl.length <= safeGifBudget) ? gifDataUrl : compactPng;

        // Ensure companion single-photos bundle always fits safely under Firestore 1 MB limit
        let compactSingles = Array.isArray(singlePhotos) ? singlePhotos.filter(Boolean) : [];
        let singlesSize = compactSingles.reduce((acc, s) => acc + s.length, 0);
        if (singlesSize > 760000 && compactSingles.length > 0) {
          const recompressed = [];
          for (const s of compactSingles) {
            recompressed.push(await compressDataUrlForFirestore(s, 480, 0.70));
          }
          compactSingles = recompressed.filter(Boolean);
        }

        const docData = {
          id, label, time, createdAt, device,
          pngUrl: compactPng,
          gifUrl: compactGif,
          photoCount: compactSingles.length,
          storageMode: "firestore"
        };

        // 1) Save main session doc via instant HTTPS REST PATCH (with SDK fallback)
        try {
          await restSaveSession(docData);
        } catch (restErr) {
          try {
            await withTimeout(setDoc(doc(db, "snapera_sessions", id), docData), 12000);
          } catch (sdkErr) {
            return { ok: false, error: restErr?.message || sdkErr?.code || sdkErr?.message || "cloud_error" };
          }
        }

        // 2) Save companion Foto Satuan bundle doc `{id}__photos`
        if (compactSingles.length > 0) {
          try {
            await restSaveSinglePhotos(id, compactSingles);
          } catch (_) {
            try {
              await withTimeout(setDoc(doc(db, "snapera_sessions", `${id}__photos`), {
                parentId: id,
                isPhotosBundle: true,
                photos: compactSingles
              }), 12000);
            } catch (_) {}
          }
        }

        // 3) Background non-blocking upgrade to Firebase Storage HD URLs if Storage is enabled
        (async () => {
          try {
            let pngUrl = "";
            let gifUrl = "";
            if (pngBlob) {
              const pRef = storageRef(storage, `sessions/${id}/photo.png`);
              await withTimeout(uploadBytes(pRef, pngBlob, { contentType: "image/png" }), 12000);
              pngUrl = await withTimeout(getDownloadURL(pRef), 6000);
            }
            if (gifBlob) {
              const gRef = storageRef(storage, `sessions/${id}/live.gif`);
              await withTimeout(uploadBytes(gRef, gifBlob, { contentType: "image/gif" }), 12000);
              gifUrl = await withTimeout(getDownloadURL(gRef), 6000);
            }
            if (pngUrl || gifUrl) {
              await restSaveSession({ ...docData, ...(pngUrl ? { pngUrl } : {}), ...(gifUrl ? { gifUrl } : {}), storageMode: "storage" });
            }
          } catch (_) {}
        })();

        return { ok: true, mode: "firestore", pngUrl: compactPng, gifUrl: compactGif, photos: compactSingles };
      },

      async getSessionFromCloud(sessionId) {
        let mainDoc = null;
        let photosDoc = null;
        try {
          [mainDoc, photosDoc] = await Promise.all([
            restGetDoc(sessionId).catch(() => null),
            restGetDoc(`${sessionId}__photos`).catch(() => null)
          ]);
        } catch (_) {}

        if (!mainDoc) {
          try {
            const snap = await withTimeout(getDoc(doc(db, "snapera_sessions", sessionId)), 8000);
            if (snap.exists()) mainDoc = snap.data();
          } catch (_) {}
        }
        if (!photosDoc) {
          try {
            const psnap = await withTimeout(getDoc(doc(db, "snapera_sessions", `${sessionId}__photos`)), 8000);
            if (psnap.exists()) photosDoc = psnap.data();
          } catch (_) {}
        }

        if (!mainDoc) return null;
        return {
          ...mainDoc,
          photos: Array.isArray(photosDoc?.photos) ? photosDoc.photos : (Array.isArray(mainDoc.photos) ? mainDoc.photos : [])
        };
      },

      async deleteSessionFromCloud(sessionId) {
        const ids = [sessionId, `${sessionId}__photos`];
        for (const did of ids) {
          try { await deleteDoc(doc(db, "snapera_sessions", did)); } catch (_) {}
          try {
            await fetch(`${REST_BASE}/snapera_sessions/${encodeURIComponent(did)}?key=${encodeURIComponent(firebaseConfig.apiKey)}`, { method: "DELETE" });
          } catch (_) {}
        }
        try { await deleteObject(storageRef(storage, `sessions/${sessionId}/photo.png`)); } catch (_) {}
        try { await deleteObject(storageRef(storage, `sessions/${sessionId}/live.gif`)); } catch (_) {}
      },

      async saveStateToCloud(payload) {
        const safePayload = JSON.parse(JSON.stringify(payload));
        if (JSON.stringify(safePayload).length > 850000) delete safePayload.layouts;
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
          return await restListSessions();
        } catch (restErr) {
          const snap = await withTimeout(getDocs(collection(db, "snapera_sessions")), 10000);
          const list = [];
          snap.forEach(d => {
            if (!d.id.endsWith("__photos") && !d.data()?.isPhotosBundle) {
              list.push({ ...d.data(), cloudSaved: true });
            }
          });
          return list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)).slice(0, 100);
        }
      },

      subscribeSessions(onSessions, onError) {
        let gotRealtime = false;
        restListSessions().then(list => {
          onSessions(list);
        }).catch(err => {
          if (!gotRealtime && typeof onError === "function") onError(err);
        });

        const pollId = setInterval(() => {
          if (!gotRealtime) {
            restListSessions().then(list => onSessions(list)).catch(() => {});
          }
        }, 8000);

        let unsub = () => {};
        try {
          unsub = onSnapshot(collection(db, "snapera_sessions"), (snap) => {
            gotRealtime = true;
            const list = [];
            snap.forEach(d => {
              if (!d.id.endsWith("__photos") && !d.data()?.isPhotosBundle) {
                list.push({ ...d.data(), cloudSaved: true });
              }
            });
            list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
            onSessions(list.slice(0, 100));
          }, (err) => {
            if (typeof onError === "function") onError(err);
          });
        } catch (err) {
          if (typeof onError === "function") onError(err);
        }
        return () => { clearInterval(pollId); unsub(); };
      }
    };

    window.dispatchEvent(new Event("snapera-firebase-ready"));
