const bcrypt = require("bcryptjs");
const adminUserRepository = require("../repositories/adminUser.repository");
const { generateToken } = require("../utils/generateToken");
const AppError = require("../utils/AppError");

const authService = {
  // Validates credentials and issues a JWT for the admin CRM.
  async login(email, password) {
    const admin = await adminUserRepository.findByEmail(email);
    if (!admin) {
      throw new AppError("Invalid email or password", 401);
    }

    if (admin.status !== "active") {
      throw new AppError("This account has been deactivated. Contact the clinic administrator.", 403);
    }

    const isMatch = await bcrypt.compare(password, admin.password_hash);
    if (!isMatch) {
      throw new AppError("Invalid email or password", 401);
    }

    await adminUserRepository.updateLastLogin(admin.id);

    const token = generateToken({ id: admin.id, email: admin.email, role: admin.role });

    return {
      token,
      admin: {
        id: admin.id,
        fullName: admin.full_name,
        email: admin.email,
        role: admin.role,
      },
    };
  },

  async getProfile(adminId) {
    const admin = await adminUserRepository.findById(adminId);
    if (!admin) throw new AppError("Admin not found", 404);

    return {
      id: admin.id,
      fullName: admin.full_name,
      email: admin.email,
      role: admin.role,
      lastLogin: admin.last_login,
    };
  },
};

module.exports = authService;
