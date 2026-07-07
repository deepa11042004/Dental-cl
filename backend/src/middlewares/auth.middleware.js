const AppError = require("../utils/AppError");
const { verifyToken } = require("../utils/generateToken");
const { AdminUser } = require("../models");

// Verifies the JWT sent in the Authorization header and attaches the admin to req.admin.
// Applied to every admin-only route across all modules.
const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new AppError("Not authenticated. Please log in.", 401);
    }

    const token = authHeader.split(" ")[1];
    const decoded = verifyToken(token);

    const admin = await AdminUser.findByPk(decoded.id);
    if (!admin || admin.status !== "active") {
      throw new AppError("Session is no longer valid. Please log in again.", 401);
    }

    req.admin = { id: admin.id, email: admin.email, role: admin.role, fullName: admin.full_name };
    next();
  } catch (err) {
    if (err instanceof AppError) return next(err);
    next(new AppError("Invalid or expired token. Please log in again.", 401));
  }
};

module.exports = { protect };
