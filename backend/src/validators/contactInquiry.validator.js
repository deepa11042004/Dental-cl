const { body } = require("express-validator");

const createContactInquiryValidator = [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("email").trim().notEmpty().withMessage("Email is required").isEmail().withMessage("Enter a valid email"),
  body("phone")
    .trim()
    .notEmpty()
    .withMessage("Phone is required")
    .isLength({ min: 7, max: 30 })
    .withMessage("Enter a valid phone number"),
  body("subject").trim().notEmpty().withMessage("Subject is required"),
  body("message").trim().notEmpty().withMessage("Message is required").isLength({ max: 3000 }).withMessage("Message is too long"),
];

const updateStatusValidator = [
  body("status").isIn(["new", "read", "responded", "closed"]).withMessage("Invalid status"),
];

module.exports = { createContactInquiryValidator, updateStatusValidator };
