const asyncHandler = require("../utils/asyncHandler");

const getCurrentUser = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    message: "User authenticated successfully.",
    data: {
      user: req.user,
    },
  });
});

const { getAuth } = require("../config/firebase");

// POST /api/auth/google
const googleLogin = asyncHandler(async (req, res) => {
  const { idToken } = req.body;

  let decoded;
  try {
    decoded = await getAuth().verifyIdToken(idToken);
  } catch (err) {
    throw new AppError("Invalid Google token", 401);
  }

  const { email, name, picture, uid } = decoded;

  if (!email) throw new AppError("Google account has no email", 400);

  let user = await User.findOne({ $or: [{ googleId: uid }, { email }] });

  if (!user) {
    user = await User.create({
      name: name || email.split("@")[0],
      email,
      googleId: uid,
      avatar: picture || "",
      role: "student",
    });
  } else if (!user.googleId) {
    // Existing email/password user now logging in with Google
    user.googleId = uid;
    if (!user.avatar && picture) user.avatar = picture;
    await user.save();
  }

  if (user.isBlocked) throw new AppError("Your account has been blocked", 403);

  const token = signToken({ id: user._id, role: user.role });

  res.json({
    success: true,
    message: "Google login successful",
    data: { user: user.toJSON(), token },
  });
});

module.exports = {
  getCurrentUser,
  googleLogin,
};
