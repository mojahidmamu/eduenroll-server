// src/config/firebase.js
const { initializeApp, getApps, cert } = require("firebase-admin/app");
const env = require("./env");
const { getAuth } = require("firebase-admin/auth");

// Use getApps() to check for existing apps safely.
// This function is part of the modular API and will never return undefined.
// Initialize Firebase Admin only once
if (getApps().length === 0) {
  initializeApp({
    credential: cert({
      projectId: env.firebaseProjectId,
      clientEmail: env.firebaseClientEmail,
      privateKey: env.firebasePrivateKey,
    }),
  });

  console.log("🔥 Firebase Admin initialized successfully.");
} else {
  console.log("🔥 Firebase Admin already initialized.");
}

// Export Firebase Admin functions
module.exports = {
  getApps,
  getAuth,
};
