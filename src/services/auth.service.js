const User = require("../models/User");
const AppError = require("../utils/AppError");

const registerUser = async ({ firebaseUid, name, email, photoURL }) => {
  const existingUser = await User.findOne({
    $or: [{ firebaseUid }, { email: email.toLowerCase() }],
  });

  if (existingUser) {
    if (existingUser.firebaseUid === firebaseUid) {
      return existingUser;
    }

    throw new AppError("An account with this email already exists", 409);
  }

  return User.create({
    firebaseUid,
    name,
    email: email.toLowerCase(),
    photoURL: photoURL || "",
    role: "student",
  });
};

const getCurrentUser = async (userId) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new AppError("User not found", 404);
  }

  return user;
};

module.exports = { registerUser, getCurrentUser };
