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

    const withTimeout = (promise, ms = 15000) =>
      Promise.race([promise, new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), ms))]);

    async function restPatchDoc(docId, fieldsObj) {
      const url = `${REST_BASE}/snapera_sessions/${encodeURIComponent(docId)}?key=${encodeURIComponent(firebaseConfig.apiKey)}`;
      const resp = await withTimeout(fetch(url, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fields: fieldsObj })
      }), 18000);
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

    async function restSaveSession(payload) {
      return restPatchDoc(payload.id, {
        id: { stringValue: String(payload.id || "") },
        label: { stringValue: String(payload.label || "") },
        time: { stringValue: String(payload.time || "") },
        device: { stringValue: String(payload.device || "Web") },
        createdAt: { integerValue: String(payload.createdAt || Date.now()) },
        pngUrl: { stringValue: String(payload.pngUrl || "") },
        gifUrl: { stringValue: String(payload.gifUrl || "") },
        hasSeparateGif: { booleanValue: Boolean(payload.hasSeparateGif) },
        photoCount: { integerValue: String(payload.photoCount || 0) },
        storageMode: { stringValue: String(payload.storageMode || "firestore") }
      });
    }

    async function restGetRawDoc(docId) {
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
        dataUrl: f.dataUrl?.stringValue || "",
        hasSeparateGif: Boolean(f.hasSeparateGif?.booleanValue),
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
          return !docId.includes("__") && !d.fields?.isAssetDoc?.booleanValue && !d.fields?.isPhotosBundle?.booleanValue;
        })
        .map(d => {
          const f = d.fields || {};
          return {
            id: f.id?.stringValue || d.name.split("/").pop(),
            label: f.label?.stringValue || "Snapera Strip",
            date: f.date?.stringValue || "",
            time: f.time?.stringValue || "",
            booth: f.booth?.stringValue || "",
            device: f.device?.stringValue || "",
            createdAt: Number(f.createdAt?.integerValue || f.createdAt?.doubleValue || 0),
            pngUrl: f.pngUrl?.stringValue || "",
            gifUrl: f.gifUrl?.stringValue || "",
            hasSeparateGif: Boolean(f.hasSeparateGif?.booleanValue),
            photoCount: Number(f.photoCount?.integerValue || 0),
            storageMode: f.storageMode?.stringValue || "firestore",
            cloudSaved: true
          };
        })
        .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    }

    async function compressDataUrlForFirestore(dataUrl, maxW = 900, quality = 0.90) {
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

      async uploadSessionFiles({ id, label, date = "", time, booth = "Booth 1", createdAt, device = "Web", pngBlob, gifBlob, pngDataUrl, gifDataUrl, singlePhotos = [] }) {
        // Keep FULL 900x2400 HD strip inside main doc (up to ~780KB safely under 1MB Firestore limit)
        let hdStrip = pngDataUrl || "";
        if (hdStrip.length > 780000) {
          hdStrip = await compressDataUrlForFirestore(pngDataUrl, 900, 0.88);
        }
        if (hdStrip.length > 780000) {
          hdStrip = await compressDataUrlForFirestore(pngDataUrl, 720, 0.86);
        }

        // Keep FULL 360x960 HD Live GIF in its own dedicated doc `{id}__gif`
        const hasSeparateGif = Boolean(gifDataUrl && gifDataUrl.length > 0 && gifDataUrl.length <= 820000);
        const docData = {
          id, label, date, time, booth, createdAt, device,
          pngUrl: hdStrip,
          gifUrl: hasSeparateGif ? "" : hdStrip,
          hasSeparateGif,
          photoCount: 0,
          storageMode: "firestore"
        };

        // 1) Save main HD Strip session doc
        try {
          await restSaveSession(docData);
        } catch (restErr) {
          try {
            await withTimeout(setDoc(doc(db, "snapera_sessions", id), docData), 14000);
          } catch (sdkErr) {
            return { ok: false, error: restErr?.message || sdkErr?.code || sdkErr?.message || "cloud_error" };
          }
        }

        // 2) Save HD Live GIF in dedicated doc (`{id}__gif`) — original individual photos omitted
        const assetWrites = [];
        if (hasSeparateGif) {
          assetWrites.push(
            restPatchDoc(`${id}__gif`, {
              parentId: { stringValue: String(id) },
              isAssetDoc: { booleanValue: true },
              dataUrl: { stringValue: String(gifDataUrl) }
            }).catch(() =>
              setDoc(doc(db, "snapera_sessions", `${id}__gif`), { parentId: id, isAssetDoc: true, dataUrl: gifDataUrl }).catch(() => {})
            )
          );
        }
        await Promise.allSettled(assetWrites);

        // 3) Background non-blocking upgrade to Firebase Storage lossless PNG/GIF if Storage is active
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
              await restSaveSession({
                ...docData,
                ...(pngUrl ? { pngUrl } : {}),
                ...(gifUrl ? { gifUrl, hasSeparateGif: false } : {}),
                storageMode: "storage"
              });
            }
          } catch (_) {}
        })();

        return { ok: true, mode: "firestore", pngUrl: hdStrip, gifUrl: gifDataUrl || hdStrip, photos: [] };
      },

      async getSessionFromCloud(sessionId) {
        let mainDoc = await restGetRawDoc(sessionId).catch(() => null);
        if (!mainDoc) {
          try {
            const snap = await withTimeout(getDoc(doc(db, "snapera_sessions", sessionId)), 8000);
            if (snap.exists()) mainDoc = snap.data();
          } catch (_) {}
        }
        if (!mainDoc) return null;

        // Fetch dedicated HD GIF doc (original individual photos disabled)
        const needSeparateGif = Boolean(mainDoc.hasSeparateGif || !mainDoc.gifUrl);
        const gifDoc = needSeparateGif ? await restGetRawDoc(`${sessionId}__gif`).catch(() => null) : null;
        const resolvedGif = (gifDoc && gifDoc.dataUrl) ? gifDoc.dataUrl : (mainDoc.gifUrl || mainDoc.pngUrl || "");

        return {
          ...mainDoc,
          gifUrl: resolvedGif,
          photos: []
        };
      },

      async deleteSessionFromCloud(sessionId) {
        const ids = [sessionId, `${sessionId}__gif`, `${sessionId}__photos`];
        for (let i = 0; i < 8; i++) ids.push(`${sessionId}__p${i}`);
        await Promise.allSettled(ids.map(async did => {
          try { await deleteDoc(doc(db, "snapera_sessions", did)); } catch (_) {}
          try {
            await fetch(`${REST_BASE}/snapera_sessions/${encodeURIComponent(did)}?key=${encodeURIComponent(firebaseConfig.apiKey)}`, { method: "DELETE" });
          } catch (_) {}
        }));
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

      async saveDeviceState(docId, payload) {
        await withTimeout(setDoc(doc(db, "snapera_state", docId), {
          ...payload,
          updatedAt: payload.updatedAt || Date.now()
        }, { merge: true }), 10000);
      },

      subscribeDeviceState(docId, onDevice) {
        try {
          return onSnapshot(doc(db, "snapera_state", docId), (snap) => {
            if (snap.exists()) onDevice(snap.data());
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
            if (!d.id.includes("__") && !d.data()?.isAssetDoc && !d.data()?.isPhotosBundle) {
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
              if (!d.id.includes("__") && !d.data()?.isAssetDoc && !d.data()?.isPhotosBundle) {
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
