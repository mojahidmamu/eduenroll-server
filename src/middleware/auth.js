const admin = require("../config/firebase");
const User = require("../models/User");
const AppError = require("../utils/AppError");
const asyncHandler = require("../utils/asyncHandler");
const { getAuth } = require("../config/firebase"); 

const protect = asyncHandler(async (req, res, next) => {
  const authorization = req.headers.authorization;

  const auth = getAuth();

  if (!authorization || !authorization.startsWith("Bearer ")) {
    throw new AppError("Authentication token is required", 401);
  }

  const idToken = authorization.split(" ")[1];

  if (!idToken) {
    throw new AppError("Invalid authentication token", 401);
  }

  let decodedToken;

  try {
    decodedToken = await admin.auth().verifyIdToken(idToken);
  } catch (error) {
    throw new AppError("Invalid or expired Firebase token", 401);
  }

  if (!decodedToken.email) {
    throw new AppError("Verified email is required", 401);
  }

  let user = await User.findOne({
    firebaseUid: decodedToken.uid,
  });

  if (!user) {
    user = await User.findOne({
      email: decodedToken.email.toLowerCase(),
    });

    if (user) {
      // Link the existing account to the verified Firebase identity.
      user.firebaseUid = decodedToken.uid;
      await user.save();
    } else {
      user = await User.create({
        firebaseUid: decodedToken.uid,
        name: decodedToken.name || decodedToken.email.split("@")[0],
        email: decodedToken.email.toLowerCase(),
        photoURL: decodedToken.picture || "",
        role: "student",
      });
    }
  }

  if (user.isBlocked) {
    throw new AppError("Your account has been blocked", 403);
  }

  req.user = user;
  next();
});

module.exports = { protect };
