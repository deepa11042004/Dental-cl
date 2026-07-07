const express = require("express");
const { getSummary } = require("../controllers/dashboard.controller");
const { protect } = require("../middlewares/auth.middleware");

const router = express.Router();

router.get("/", protect, getSummary);

module.exports = router;
