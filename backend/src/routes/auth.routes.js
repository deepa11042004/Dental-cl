const express = require("express");
const { login, logout, me } = require("../controllers/auth.controller");
const { loginValidator } = require("../validators/auth.validator");
const validate = require("../middlewares/validate.middleware");
const { protect } = require("../middlewares/auth.middleware");
const { loginLimiter } = require("../middlewares/rateLimiter.middleware");

const router = express.Router();

router.post("/login", loginLimiter, loginValidator, validate, login);
router.post("/logout", protect, logout);
router.get("/me", protect, me);

module.exports = router;
