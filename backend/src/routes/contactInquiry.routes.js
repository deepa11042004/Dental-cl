const express = require("express");
const controller = require("../controllers/contactInquiry.controller");
const { createContactInquiryValidator, updateStatusValidator } = require("../validators/contactInquiry.validator");
const validate = require("../middlewares/validate.middleware");
const { protect } = require("../middlewares/auth.middleware");

const router = express.Router();

router.post("/", createContactInquiryValidator, validate, controller.create); // public

router.use(protect); // everything below is admin-only

router.get("/", controller.list);
router.get("/:id", controller.getById);
router.patch("/:id/status", updateStatusValidator, validate, controller.updateStatus);
router.delete("/:id", controller.remove);

module.exports = router;
