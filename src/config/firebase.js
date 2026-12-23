const { initializeApp, getApps, cert } = require("firebase-admin/app");
const { getAuth } = require("firebase-admin/auth");

const env = require("./env"); 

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
 

module.exports = {
  getApps,
  getAuth,
};
