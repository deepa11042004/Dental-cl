// Centralized environment variable access so the rest of the app never touches process.env directly.
require("dotenv").config();

module.exports = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || "development",

  db: {
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT) || 3306,
    name: process.env.DB_NAME || "dental_clinic_db",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
  },

  jwt: {
    secret: process.env.JWT_SECRET || "insecure_dev_secret",
    expiresIn: process.env.JWT_EXPIRES_IN || "1d",
  },

  uploadPath: process.env.UPLOAD_PATH || "uploads",
  clientUrl: process.env.CLIENT_URL || "http://localhost:3000",

  admin: {
    fullName: process.env.ADMIN_FULL_NAME || "Administrator",
    email: process.env.ADMIN_EMAIL,
    password: process.env.ADMIN_PASSWORD,
  },
};
