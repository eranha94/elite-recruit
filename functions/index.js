// Elite Recruit — server side
// claimSession: one active login per user, max 3 devices
// whoami:       admin bootstrap (ADMIN_EMAILS)
// startFinal / submitFinal: summary test, max 10 attempts per track, results by email
const { onCall, HttpsError } = require("firebase-functions/v2/https");
const { setGlobalOptions } = require("firebase-functions/v2");
const admin = require("firebase-admin");
const crypto = require("crypto");
const nodemailer = require("nodemailer");

admin.initializeApp();
const db = admin.firestore();
setGlobalOptions({ region: "europe-west1", maxInstances: 10 });

const MAX_DEVICES = 3;
const MAX_FINALS = 10;
const TRACKS = ["ips", "pol", "mgb", "fire"];
const TRACK_HE = { ips: "שב״ס", pol: "משטרת ישראל", mgb: "מג״ב", fire: "כבאות והצלה" };
const adminEmails = () => (process.env.ADMIN_EMAILS || "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);

function mustAuth(req) {
  if (!req.auth) throw new HttpsError("unauthenticated", "login-required");
  return req.auth;
}
async function isAdmin(uid) {
  return (await db.doc(`admins/${uid}`).get()).exists;
}
function clientIp(req) {
  const xf = req.rawRequest?.headers?.["x-forwarded-for"];
  return (xf ? String(xf).split(",")[0] : req.rawRequest?.ip || "").trim();
}
function hasTrack(sub, track) {
  // one package, one course: { track, until: 'YYYY-MM-DD' }
  const today = new Date(Date.now() + 2 * 3600e3).toISOString().slice(0, 10); // Israel date
  return !!sub && sub.track === track && !!sub.until && sub.until >= today;
}

exports.whoami = onCall(async (req) => {
  const a = mustAuth(req);
  const email = (a.token.email || "").toLowerCase();
  const ref = db.doc(`admins/${a.uid}`);
  let isAdm = (await ref.get()).exists;
  if (!isAdm && email && adminEmails().includes(email) && a.token.email_verified !== false) {
    await ref.set({ email, since: admin.firestore.FieldValue.serverTimestamp() });
    isAdm = true;
  }
  await db.doc(`users/${a.uid}`).set({ email: a.token.email || "", name: a.token.name || "", lastSeen: admin.firestore.FieldValue.serverTimestamp() }, { merge: true });
  return { admin: isAdm };
});

exports.claimSession = onCall(async (req) => {
  const a = mustAuth(req);
  const deviceId = String(req.data?.deviceId || "").slice(0, 64);
  if (!deviceId) throw new HttpsError("invalid-argument", "device");
  const ip = clientIp(req);
  const ua = String(req.rawRequest?.headers?.["user-agent"] || "").slice(0, 200);
  const adm = await isAdmin(a.uid);
  const ref = db.doc(`sessions/${a.uid}`);
  const sessionId = crypto.randomBytes(12).toString("hex");
  await db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    const d = snap.exists ? snap.data() : { devices: {} };
    const devices = d.devices || {};
    if (!devices[deviceId] && Object.keys(devices).length >= MAX_DEVICES && !adm) {
      throw new HttpsError("resource-exhausted", "device-limit");
    }
    const now = new Date().toISOString();
    devices[deviceId] = { ip, ua, first: devices[deviceId]?.first || now, last: now };
    tx.set(ref, { active: sessionId, activeDevice: deviceId, devices, updated: now });
  });
  return { sessionId };
});

exports.startFinal = onCall(async (req) => {
  const a = mustAuth(req);
  const track = String(req.data?.track || "");
  if (!TRACKS.includes(track)) throw new HttpsError("invalid-argument", "track");
  const adm = await isAdmin(a.uid);
  if (!adm) {
    const sub = (await db.doc(`subs/${a.uid}`).get()).data();
    if (!hasTrack(sub, track)) throw new HttpsError("permission-denied", "no-subscription");
  }
  const ref = db.doc(`finals/${a.uid}_${track}`);
  const attemptId = crypto.randomBytes(10).toString("hex");
  const used = await db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    const d = snap.exists ? snap.data() : { used: 0, attempts: {} };
    if (d.used >= MAX_FINALS && !adm) throw new HttpsError("resource-exhausted", "limit");
    d.used = (d.used || 0) + 1;
    d.attempts = d.attempts || {};
    d.attempts[attemptId] = { started: new Date().toISOString(), done: false };
    tx.set(ref, { uid: a.uid, track, used: d.used, attempts: d.attempts });
    return d.used;
  });
  return { attemptId, used, remaining: Math.max(0, MAX_FINALS - used) };
});

const gradeOf = (pct) => {
  const s = Math.round(pct / 10);
  return { s, label: s >= 10 ? "מצוין" : s >= 7 ? "בדרך למצוין" : s >= 4 ? "ניתן לשיפור" : "לא מוכן" };
};

function mailer() {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) return null;
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT || 465),
    secure: Number(process.env.SMTP_PORT || 465) === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
}
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

exports.submitFinal = onCall(async (req) => {
  const a = mustAuth(req);
  const { attemptId, track } = req.data || {};
  const pct = Math.max(0, Math.min(100, Math.round(Number(req.data?.pct) || 0)));
  const sections = (Array.isArray(req.data?.sections) ? req.data.sections : []).slice(0, 10).map((x) => ({
    name: String(x.name || x.s || "").slice(0, 60),
    pct: Math.max(0, Math.min(100, Math.round(Number(x.pct) || 0))),
  }));
  if (!TRACKS.includes(track)) throw new HttpsError("invalid-argument", "track");
  const ref = db.doc(`finals/${a.uid}_${track}`);
  await db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    const att = snap.data()?.attempts?.[attemptId];
    if (!att) throw new HttpsError("not-found", "attempt");
    if (att.done) throw new HttpsError("already-exists", "done");
    tx.update(ref, { [`attempts.${attemptId}.done`]: true, [`attempts.${attemptId}.pct`]: pct });
  });
  const g = gradeOf(pct);
  const user = await admin.auth().getUser(a.uid);
  const result = {
    uid: a.uid, email: user.email || "", name: user.displayName || "", track, pct, score: g.s, label: g.label, sections,
    at: admin.firestore.FieldValue.serverTimestamp(),
  };
  await db.collection("results").add(result);

  const tx = mailer();
  if (tx) {
    const rows = sections.map((s) => `<tr><td style="padding:6px 10px;border-bottom:1px solid #ddd">${esc(s.name)}</td><td style="padding:6px 10px;border-bottom:1px solid #ddd;text-align:center">${s.pct}%</td></tr>`).join("");
    const html = `<div dir="rtl" style="font-family:Arial,sans-serif;max-width:560px">
      <h2 style="margin:0 0 6px">Elite Recruit · מבחן מסכם</h2>
      <p style="margin:0 0 14px;color:#555">${esc(user.displayName || user.email || "")} · מסלול ${esc(TRACK_HE[track])}</p>
      <div style="font-size:42px;font-weight:800">${g.s}<span style="font-size:18px;color:#777">/10</span></div>
      <div style="font-size:20px;font-weight:700;margin-bottom:14px">${g.label}</div>
      <table style="border-collapse:collapse;width:100%">${rows}</table>
      <p style="color:#777;font-size:12px;margin-top:16px">סולם: מצוין = 10 · בדרך למצוין 7–9 · ניתן לשיפור 4–6 · לא מוכן 0–3</p></div>`;
    const from = process.env.MAIL_FROM || process.env.SMTP_USER;
    const subject = `Elite Recruit · מבחן מסכם · ${g.s}/10 (${g.label})`;
    const sends = [];
    if (user.email) sends.push(tx.sendMail({ from, to: user.email, subject, html }));
    for (const e of adminEmails()) sends.push(tx.sendMail({ from, to: e, subject: `${subject} · ${user.email || a.uid}`, html }));
    await Promise.allSettled(sends);
  }
  return { score: g.s, label: g.label };
});

// Package request: the trainee picks one course and leaves a phone; the admins get an email.
exports.requestPackage = onCall(async (req) => {
  const a = mustAuth(req);
  const track = String(req.data?.track || "");
  const name = String(req.data?.name || "").trim().slice(0, 80);
  const phone = String(req.data?.phone || "").replace(/[^\d+\-\s]/g, "").trim().slice(0, 20);
  if (!TRACKS.includes(track)) throw new HttpsError("invalid-argument", "track");
  if (name.length < 2) throw new HttpsError("invalid-argument", "name");
  if (phone.replace(/\D/g, "").length < 9) throw new HttpsError("invalid-argument", "phone");
  const email = a.token.email || "";
  await db.doc(`requests/${a.uid}`).set({ uid: a.uid, track, name, phone, email, status: "pending", at: new Date().toISOString() });
  await db.doc(`users/${a.uid}`).set({ name, phone }, { merge: true });
  const tx = mailer();
  if (tx) {
    const from = process.env.MAIL_FROM || process.env.SMTP_USER;
    const wa = "972" + phone.replace(/\D/g, "").replace(/^0/, "");
    const html = `<div dir="rtl" style="font-family:Arial,sans-serif;font-size:16px;line-height:1.6">
      <h2 style="margin:0 0 8px">בקשה חדשה לחבילה</h2>
      <p><b>שם:</b> ${esc(name)}<br><b>טלפון:</b> <a href="tel:${esc(phone)}">${esc(phone)}</a> · <a href="https://wa.me/${wa}">וואטסאפ</a><br>
      <b>אימייל:</b> ${esc(email)}<br><b>קורס:</b> ${esc(TRACK_HE[track])}</p>
      <p>אחרי הסדרת התשלום: מערכת ניהול ← בקשות ממתינות ← אישור ופתיחה.</p></div>`;
    await Promise.allSettled(adminEmails().map((e) => tx.sendMail({ from, to: e, subject: `בקשה חדשה · ${TRACK_HE[track]} · ${name}`, html })));
  }
  return { ok: true };
});
