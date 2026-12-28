// Firebase: sign-in, progress sync, subscriptions per track, one active session (max 3 devices),
// summary-test attempts and the admin panel. If the backend is not deployed yet, the site keeps working
// without access rules (gate stays off).
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signInWithRedirect, signOut, createUserWithEmailAndPassword, signInWithEmailAndPassword, sendPasswordResetEmail, updateProfile } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";
// Firestore is loaded only after a user signs in, so visitors don't download it.
let fs = null;
async function store() {
  if (!fs) {
    const m = await import("https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js");
    fs = { m, db: m.getFirestore(app) };
  }
  return fs;
}

const firebaseConfig = {
  apiKey: "AIzaSyCdvSpFo6fJhICNMFTVQ9TfEkLMkxG3wtU",
  authDomain: "elite-recruit-df682.firebaseapp.com",
  projectId: "elite-recruit-df682",
  storageBucket: "elite-recruit-df682.firebasestorage.app",
  messagingSenderId: "135568163796",
  appId: "1:135568163796:web:49f4367299f3bcc19d0c41"
};

const app = initializeApp(firebaseConfig);
let fnMod = null;
async function call(name, data) {
  if (!fnMod) {
    const m = await import("https://www.gstatic.com/firebasejs/11.0.2/firebase-functions.js");
    fnMod = { m, f: m.getFunctions(app, "europe-west1") };
  }
  const r = await fnMod.m.httpsCallable(fnMod.f, name)(data || {});
  return r.data;
}
const deviceId = (() => {
  try { let d = localStorage.getItem("er_dev"); if (!d) { d = crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2); localStorage.setItem("er_dev", d); } return d; }
  catch (e) { return "nostore-" + String(Math.random()).slice(2); }
})();
let mySession = null, unsubs = [];
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const fnCode = (e) => String(e?.message || e?.code || "error");
const auth = getAuth(app);
auth.languageCode = "he";
let uid = null;

window.erCloud = {
  // Returns null on success, or an error code.
  async signIn() {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    try { await signInWithPopup(auth, provider); return null; }
    catch (e) {
      if (e.code === "auth/popup-blocked" || e.code === "auth/operation-not-supported-in-this-environment") {
        try { await signInWithRedirect(auth, provider); return null; } catch (e2) { return e2.code || "error"; }
      }
      if (e.code === "auth/popup-closed-by-user" || e.code === "auth/cancelled-popup-request") return null;
      console.warn("sign-in failed", e.code || e);
      return e.code || "error";
    }
  },
  async signOut() { await signOut(auth); },
  gate: false, admin: false, sub: null, subs: {}, finalState: {},
  // one package, one course: subs/{uid} = { track, start, until, history }
  myTrack() { const s = this.sub; return s && s.track && s.until >= today() ? s.track : null; },
  hasAccess(track) {
    if (!this.gate || this.admin) return true;
    return this.myTrack() === track;
  },
  async startFinal(track) {
    try { const r = await call("startFinal", { track }); this.finalState[track] = { used: r.used }; return { ok: true, attemptId: r.attemptId, remaining: r.remaining }; }
    catch (e) {
      const c = fnCode(e);
      if (c === "limit") return { ok: false, code: "limit" };
      if (c === "no-subscription") return { ok: false, code: "nosub" };
      if (!this.gate) return { ok: true, attemptId: null };   // backend not deployed yet
      return { ok: false, code: "err" };
    }
  },
  async submitFinal(data) { try { return await call("submitFinal", data); } catch (e) { console.warn("submitFinal", e); return null; } },
  // ---- admin ----
  async adminList() {
    const { m, db } = await store();
    const [us, ss, se, fi, rq] = await Promise.all(["users", "subs", "sessions", "finals", "requests"].map((c) => m.getDocs(m.collection(db, c))));
    const rows = {};
    const row = (id) => (rows[id] = rows[id] || { uid: id, tracks: {}, devices: 0, finals: {} });
    us.forEach((d) => Object.assign(row(d.id), { email: d.data().email || "", name: d.data().name || "", lastSeen: d.data().lastSeen?.toDate?.() || null, phone: d.data().phone || "" }));
    rq.forEach((d) => { const x = d.data(); const r = row(d.id); r.req = x; if (!r.email) r.email = x.email || ""; if (!r.name) r.name = x.name || ""; if (!r.phone) r.phone = x.phone || ""; });
    ss.forEach((d) => { row(d.id).sub = d.data(); });
    se.forEach((d) => { const x = d.data(); row(d.id).devices = Object.keys(x.devices || {}).length; row(d.id).deviceList = Object.values(x.devices || {}); });
    fi.forEach((d) => { const x = d.data(); if (x.uid) row(x.uid).finals[x.track] = x.used || 0; });
    return Object.values(rows).sort((a, b) => (b.lastSeen || 0) - (a.lastSeen || 0));
  },
  async adminResults() {
    const { m, db } = await store();
    const q = m.query(m.collection(db, "results"), m.orderBy("at", "desc"), m.limit(40));
    return (await m.getDocs(q)).docs.map((d) => ({ id: d.id, ...d.data(), at: d.data().at?.toDate?.() || null }));
  },
  // action: { track, start, until } to open/extend/switch, or null to cancel
  async writeSub(targetUid, data, note) {
    const { m, db } = await store();
    const ref = m.doc(db, "subs", targetUid);
    const entry = { at: new Date().toISOString(), note, track: data?.track || null, until: data?.until || null, by: auth.currentUser?.email || "" };
    if (data) await m.setDoc(ref, { track: data.track, start: data.start, until: data.until, pkg: "zoom30", history: m.arrayUnion(entry) }, { merge: true });
    else await m.setDoc(ref, { track: null, until: null, history: m.arrayUnion(entry) }, { merge: true });
  },
  async setRequest(targetUid, status) {
    const { m, db } = await store();
    const ref = m.doc(db, "requests", targetUid);
    if (status) await m.updateDoc(ref, { status, decidedAt: new Date().toISOString() }); else await m.deleteDoc(ref);
  },
  async requestPackage(track, name, phone) {
    try { await call("requestPackage", { track, name, phone }); return null; } catch (e) { return fnCode(e) || "error"; }
  },
  async resetDevices(targetUid) { const { m, db } = await store(); await m.deleteDoc(m.doc(db, "sessions", targetUid)); },
  async resetFinals(targetUid) { const { m, db } = await store(); await Promise.all(["ips", "pol", "mgb", "fire"].map((t) => m.deleteDoc(m.doc(db, "finals", `${targetUid}_${t}`)))); },
  // Email + password. Each returns null on success, or an error code.
  async signUpEmail(name, email, password) {
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      if (name) {
        await updateProfile(cred.user, { displayName: name });
        window.erApp?.onUser({ name: name.split(" ")[0] }, null);
      }
      return null;
    } catch (e) { return e.code || "error"; }
  },
  async signInEmail(email, password) {
    try { await signInWithEmailAndPassword(auth, email, password); return null; }
    catch (e) { return e.code || "error"; }
  },
  async resetPassword(email) {
    try { await sendPasswordResetEmail(auth, email); return null; }
    catch (e) { return e.code || "error"; }
  },
  // data: { best?: {stage: pct}, hist?: [attempts] }
  async save(data) {
    if (!uid) return;
    try { const { m, db } = await store(); await m.setDoc(m.doc(db, "users", uid), { ...data, updatedAt: m.serverTimestamp() }, { merge: true }); }
    catch (e) { console.warn("save failed", e.code || e); }
  }
};

onAuthStateChanged(auth, async (u) => {
  uid = u ? u.uid : null;
  unsubs.forEach((f) => f()); unsubs = []; mySession = null;
  const C = window.erCloud;
  C.gate = false; C.admin = false; C.subs = {}; C.finalState = {}; C.req = null;
  let cloudBest = null;
  if (u) {
    try {
      const { m, db } = await store();
      const snap = await m.getDoc(m.doc(db, "users", u.uid));
      cloudBest = snap.exists() ? { best: snap.data().best || {}, hist: snap.data().hist || [] } : { best: {}, hist: [] };
    } catch (e) { console.warn("load failed", e.code || e); }
    // backend: admin flag, single session, subscriptions
    try {
      const w = await call("whoami");
      C.admin = !!w.admin;
      try { mySession = (await call("claimSession", { deviceId })).sessionId; }
      catch (e) {
        if (fnCode(e) === "device-limit") { await signOut(auth); window.erApp?.notice("deviceLimit"); return; }
        throw e;
      }
      C.gate = true;
      const { m, db } = await store();
      unsubs.push(m.onSnapshot(m.doc(db, "sessions", u.uid), (d) => {
        const a = d.data()?.active;
        if (mySession && a && a !== mySession) { signOut(auth); window.erApp?.notice("kicked"); }
      }));
      await new Promise((res) => {
        let first = true;
        unsubs.push(m.onSnapshot(m.doc(db, "subs", u.uid), (d) => { C.sub = d.data() || null; if (first) { first = false; res(); } else window.erApp?.onAccess?.(); }, () => res()));
      });
      await new Promise((res) => {
        let first = true;
        unsubs.push(m.onSnapshot(m.doc(db, "requests", u.uid), (d) => { C.req = d.data() || null; if (first) { first = false; res(); } else window.erApp?.onAccess?.(); }, () => { C.req = null; res(); }));
      });
      const fq = await m.getDocs(m.query(m.collection(db, "finals"), m.where("uid", "==", u.uid)));
      fq.forEach((d) => { C.finalState[d.data().track] = { used: d.data().used || 0 }; });
    } catch (e) { console.warn("backend not available yet", fnCode(e)); C.gate = false; }
  }
  window.erApp?.onUser(u ? { name: (u.displayName || "").split(" ")[0] } : null, cloudBest);
});
window.erApp?.ready();
