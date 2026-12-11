// Firebase: Google sign-in + saving each user's best scores to Firestore.
// If Auth or Firestore are not enabled yet, the site keeps working with local storage only.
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
  let cloudBest = null;
  if (u) {
    try {
      const { m, db } = await store();
      const snap = await m.getDoc(m.doc(db, "users", u.uid));
      cloudBest = snap.exists() ? { best: snap.data().best || {}, hist: snap.data().hist || [] } : { best: {}, hist: [] };
    } catch (e) { console.warn("load failed", e.code || e); }
  }
  window.erApp?.onUser(u ? { name: (u.displayName || "").split(" ")[0] } : null, cloudBest);
});
window.erApp?.ready();
