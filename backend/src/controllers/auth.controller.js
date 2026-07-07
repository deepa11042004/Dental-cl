const authService = require("../services/auth.service");
const asyncHandler = require("../utils/asyncHandler");
const { sendSuccess } = require("../utils/apiResponse");

// POST /api/auth/login — authenticate an admin and return a JWT.
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const result = await authService.login(email, password);
  return sendSuccess(res, 200, "Login successful", result);
});

// POST /api/auth/logout — stateless JWT: the client discards the token. Endpoint kept
// for a consistent auth flow (and a future server-side token blacklist if ever needed).
const logout = asyncHandler(async (req, res) => {
  return sendSuccess(res, 200, "Logged out successfully", {});
});

// GET /api/auth/me — returns the currently authenticated admin's profile.
const me = asyncHandler(async (req, res) => {
  const profile = await authService.getProfile(req.admin.id);
  return sendSuccess(res, 200, "Profile fetched successfully", profile);
});

module.exports = { login, logout, me };
