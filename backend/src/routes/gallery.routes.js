const express = require("express");
const controller = require("../controllers/gallery.controller");
const { createGalleryValidator, updateGalleryValidator } = require("../validators/gallery.validator");
const validate = require("../middlewares/validate.middleware");
const { protect } = require("../middlewares/auth.middleware");
const { createUploader } = require("../middlewares/upload.middleware");

const router = express.Router();
const upload = createUploader("gallery");
const uploadFields = upload.fields([
  { name: "before_image", maxCount: 1 },
  { name: "after_image", maxCount: 1 },
]);

router.get("/public", controller.listPublic); // public
router.get("/", protect, controller.list);
router.get("/:id", controller.getById);

router.post("/", protect, uploadFields, createGalleryValidator, validate, controller.create);
router.put("/:id", protect, uploadFields, updateGalleryValidator, validate, controller.update);
router.delete("/:id", protect, controller.remove);

module.exports = router;
