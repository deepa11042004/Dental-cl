const express = require("express");
const controller = require("../controllers/appointment.controller");
const {
  bookPublicValidator,
  createAdminValidator,
  updateValidator,
  updateStatusValidator,
} = require("../validators/appointment.validator");
const validate = require("../middlewares/validate.middleware");
const { protect } = require("../middlewares/auth.middleware");

const router = express.Router();

router.post("/book", bookPublicValidator, validate, controller.bookPublic); // public

router.use(protect); // everything below is admin-only

router.get("/", controller.list);
router.get("/:id", controller.getById);
router.post("/", createAdminValidator, validate, controller.create);
router.put("/:id", updateValidator, validate, controller.update);
router.patch("/:id/status", updateStatusValidator, validate, controller.updateStatus);
router.delete("/:id", controller.remove);

module.exports = router;
