// Firebase: Google sign-in + saving each user's best scores to Firestore.
// If Auth or Firestore are not enabled yet, the site keeps working with local storage only.
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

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
const db = getFirestore(app);
let uid = null;

window.erCloud = {
  async signIn() {
    try { await signInWithPopup(auth, new GoogleAuthProvider()); }
    catch (e) { console.warn("sign-in failed", e.code || e); }
  },
  async signOut() { await signOut(auth); },
  async save(best) {
    if (!uid) return;
    try { await setDoc(doc(db, "users", uid), { best, updatedAt: serverTimestamp() }, { merge: true }); }
    catch (e) { console.warn("save failed", e.code || e); }
  }
};

onAuthStateChanged(auth, async (u) => {
  uid = u ? u.uid : null;
  let cloudBest = null;
  if (u) {
    try {
      const snap = await getDoc(doc(db, "users", u.uid));
      cloudBest = snap.exists() ? (snap.data().best || {}) : {};
    } catch (e) { console.warn("load failed", e.code || e); }
  }
  window.erApp?.onUser(u ? { name: (u.displayName || "").split(" ")[0] } : null, cloudBest);
});
window.erApp?.ready();
