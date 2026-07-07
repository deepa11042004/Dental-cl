const express = require("express");
const controller = require("../controllers/treatment.controller");
const { createTreatmentValidator, updateTreatmentValidator, updateStatusValidator } = require("../validators/treatment.validator");
const validate = require("../middlewares/validate.middleware");
const { protect } = require("../middlewares/auth.middleware");
const { createUploader } = require("../middlewares/upload.middleware");

const router = express.Router();
const upload = createUploader("treatments");

router.get("/active", controller.listActive); // public
router.get("/", protect, controller.list);
router.get("/:id", controller.getById); // public detail

router.post("/", protect, upload.single("treatment_image"), createTreatmentValidator, validate, controller.create);
router.put("/:id", protect, upload.single("treatment_image"), updateTreatmentValidator, validate, controller.update);
router.patch("/:id/status", protect, updateStatusValidator, validate, controller.updateStatus);
router.delete("/:id", protect, controller.remove);

module.exports = router;
