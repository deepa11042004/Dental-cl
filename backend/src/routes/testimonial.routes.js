const express = require("express");
const controller = require("../controllers/testimonial.controller");
const { createTestimonialValidator, updateTestimonialValidator } = require("../validators/testimonial.validator");
const validate = require("../middlewares/validate.middleware");
const { protect } = require("../middlewares/auth.middleware");
const { createUploader } = require("../middlewares/upload.middleware");

const router = express.Router();
const upload = createUploader("testimonials");

router.get("/public", controller.listPublic); // public
router.get("/", protect, controller.list);
router.get("/:id", protect, controller.getById);

router.post("/", protect, upload.single("patient_image"), createTestimonialValidator, validate, controller.create);
router.put("/:id", protect, upload.single("patient_image"), updateTestimonialValidator, validate, controller.update);
router.delete("/:id", protect, controller.remove);

module.exports = router;
