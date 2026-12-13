// Shared Firebase setup for Subikshana Works (used by login.html, home.html, admin.html)
// No Firebase Authentication: customers and passwords are stored in Firestore and checked here.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

export const firebaseConfig = {
  apiKey: "AIzaSyCOmzWS6-1Wg42PFc5ZnBxMNo2XLiegKxo",
  authDomain: "subikshana-auto-works.firebaseapp.com",
  projectId: "subikshana-auto-works",
  storageBucket: "subikshana-auto-works.firebasestorage.app",
  messagingSenderId: "17087465262",
  appId: "1:17087465262:web:08b198f9d0c6086c251cbf",
  measurementId: "G-Z9P20E1D3E"
};

// Admin login (typed on login.html)
export const ADMIN_USERNAME = "9025084953";
export const ADMIN_PASSWORD = "kutty9025";

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

/* ---------- login session (saved in this browser) ---------- */
const SESSION_KEY = "subikshana_session";

// { role: "admin" }  or  { role: "customer", id: "TN72AB1234", password: "..." }
export function getSession() {
  try { return JSON.parse(localStorage.getItem(SESSION_KEY)); } catch { return null; }
}
export function setSession(s) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(s));
}
export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

/* ---------- helpers ---------- */

// "tn 72-ab 1234" -> "TN72AB1234"  (also used as the customer's document id)
export function normalizeVehicle(v) {
  return String(v || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
}

// "tn 72  ab 1234" -> "TN 72 AB 1234" for display
export function tidyVehicle(v) {
  return String(v || "").toUpperCase().replace(/\s+/g, " ").trim();
}

export function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

// "2026-12-25" -> "25 December 2026"
export function formatDate(iso) {
  if (!iso) return "-";
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return new Date(y, m - 1, d).toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" });
}

export function todayISO() {
  const t = new Date();
  return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
}

export function errorMessage(err) {
  const code = (err && err.code) || "";
  const map = {
    "permission-denied": "Permission denied. Publish the Firestore rules from firestore.rules.",
    "unavailable": "Can't reach the server. Check your internet connection.",
    "not-found": "Firestore database not found. Create it in Firebase Console → Firestore Database.",
    "failed-precondition": "Firestore database is not ready. Create it in Firebase Console → Firestore Database."
  };
  return map[code] || (err && err.message) || "Something went wrong. Please try again.";
}
