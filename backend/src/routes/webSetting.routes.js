const express = require("express");
const controller = require("../controllers/webSetting.controller");
const { updateWebSettingValidator } = require("../validators/webSetting.validator");
const validate = require("../middlewares/validate.middleware");
const { protect } = require("../middlewares/auth.middleware");
const { createUploader } = require("../middlewares/upload.middleware");

const router = express.Router();
const upload = createUploader("settings");

router.get("/", controller.get); // public
router.put("/", protect, upload.single("logo"), updateWebSettingValidator, validate, controller.update);

module.exports = router;
