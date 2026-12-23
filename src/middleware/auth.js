const { getAuth } = require("../config/firebase");
const User = require("../models/User");
const AppError = require("../utils/AppError");
const asyncHandler = require("../utils/asyncHandler");

const protect = asyncHandler(async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new AppError("Authentication required", 401);
  }

  const idToken = authHeader.split(" ")[1];

  if (!idToken) {
    throw new AppError("Firebase token is missing", 401);
  }

  let decodedToken;

  try {
    decodedToken = await getAuth().verifyIdToken(idToken);
  } catch (error) {
    console.error("Firebase token verification failed:", {
      code: error.code,
      message: error.message,
    });

    throw new AppError("Invalid or expired Firebase token", 401);
  }
  

  let user = await User.findOne({
    firebaseUid: decodedToken.uid,
  });

  if (!user) {
    user = await User.create({
      firebaseUid: decodedToken.uid,
      name: decodedToken.name || decodedToken.email?.split("@")[0],
      email: decodedToken.email?.toLowerCase(),
      photoURL: decodedToken.picture || "",
      role: "student",
    });
  }

  if (user.isBlocked) {
    throw new AppError("Your account has been blocked", 403);
  }

  req.user = user;
  req.firebaseUser = decodedToken;

  next();
});

module.exports = { protect };
