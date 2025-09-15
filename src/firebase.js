// src/firebase.js
// Vite + React (modular Firebase SDK) — defensive, with helpful logs + Recaptcha helper

import { initializeApp } from "firebase/app";
import { getAuth, RecaptchaVerifier } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

/**
 * Read config from Vite env (VITE_ prefixed). If any key missing, we log clear message.
 * IMPORTANT: create a file `.env.local` in project root with these variables (see template below).
 */
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};


// Small helper to check required keys and log friendly messages
function checkConfig(cfg) {
  const missing = Object.entries(cfg)
    .filter(([, v]) => !v)
    .map(([k]) => k);
  if (missing.length) {
    console.error(
      "[FIREBASE] Missing config keys (check .env.local):",
      missing.join(", ")
    );
    console.warn(
      "[FIREBASE] Example .env.local available in project docs. App may fail to initialize."
    );
  } else {
    console.info("[FIREBASE] All config keys present.");
  }
  // For privacy, do NOT print real apiKey value; just presence
  console.log("FIREBASE config presence:",
    {
      apiKey: cfg.apiKey ? "SET" : "MISSING",
      authDomain: cfg.authDomain ? "SET" : "MISSING",
      projectId: cfg.projectId ? "SET" : "MISSING",
    }
  );
}


checkConfig(firebaseConfig);

// initialize (will throw if config invalid)
let app;
try {
  app = initializeApp(firebaseConfig);
} catch (e) {
  // initialization errors (like invalid API key) show here
  console.error("[FIREBASE] initializeApp failed:", e?.message || e);
  // rethrow so dev sees it prominently
  throw e;
}

export const auth = getAuth(app);
export const db = getFirestore(app);

/**
 * setupRecaptcha - call from PhoneLogin before signInWithPhoneNumber
 * - ensure a DOM container exists: <div id="recaptcha-container"></div>
 * - returns the RecaptchaVerifier instance
 */


export function setupRecaptcha({ size = "invisible", containerId = "recaptcha-container" } = {}) {
  if (!window.recaptchaVerifier) {
    window.recaptchaVerifier = new RecaptchaVerifier(
      containerId,
      { size },
      auth
    );
  }
  return window.recaptchaVerifier;
}

// export the raw firebase app in case needed elsewhere
export const firebaseApp = app;
