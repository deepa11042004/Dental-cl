const express = require("express");
const controller = require("../controllers/doctor.controller");
const { createDoctorValidator, updateDoctorValidator, updateStatusValidator } = require("../validators/doctor.validator");
const validate = require("../middlewares/validate.middleware");
const { protect } = require("../middlewares/auth.middleware");
const { createUploader } = require("../middlewares/upload.middleware");

const router = express.Router();
const upload = createUploader("doctors");

router.get("/active", controller.listActive); // public
router.get("/", protect, controller.list);
router.get("/:id", controller.getById); // public detail (used by public doctor cards if needed)

router.post("/", protect, upload.single("profile_image"), createDoctorValidator, validate, controller.create);
router.put("/:id", protect, upload.single("profile_image"), updateDoctorValidator, validate, controller.update);
router.patch("/:id/status", protect, updateStatusValidator, validate, controller.updateStatus);
router.delete("/:id", protect, controller.remove);

module.exports = router;
