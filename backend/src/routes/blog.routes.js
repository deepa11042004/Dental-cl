const express = require("express");
const controller = require("../controllers/blog.controller");
const { createBlogValidator, updateBlogValidator, updateStatusValidator } = require("../validators/blog.validator");
const validate = require("../middlewares/validate.middleware");
const { protect } = require("../middlewares/auth.middleware");
const { createUploader } = require("../middlewares/upload.middleware");

const router = express.Router();
const upload = createUploader("blogs");

router.get("/published", controller.listPublished); // public
router.get("/slug/:slug", controller.getBySlug); // public detail
router.get("/", protect, controller.list);
router.get("/:id", protect, controller.getById);

router.post("/", protect, upload.single("featured_image"), createBlogValidator, validate, controller.create);
router.put("/:id", protect, upload.single("featured_image"), updateBlogValidator, validate, controller.update);
router.patch("/:id/status", protect, updateStatusValidator, validate, controller.updateStatus);
router.delete("/:id", protect, controller.remove);

module.exports = router;
