const rateLimit = require("express-rate-limit");

// Generous global limiter to blunt abuse/scraping without affecting normal admin/browser use.
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 500,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: "Too many requests. Please try again later.", errors: [] },
});

// Stricter limiter specifically on the login route to slow down credential brute-forcing.
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: "Too many login attempts. Please try again later.", errors: [] },
});

module.exports = { globalLimiter, loginLimiter };
