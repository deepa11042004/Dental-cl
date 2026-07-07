const { body } = require("express-validator");

const createTestimonialValidator = [
  body("patient_name").trim().notEmpty().withMessage("Patient name is required"),
  body("rating").notEmpty().withMessage("Rating is required").isInt({ min: 1, max: 5 }).withMessage("Rating must be between 1 and 5"),
  body("review_text").optional({ checkFalsy: true }).isLength({ max: 2000 }).withMessage("Review is too long"),
  body("patient_id").optional({ checkFalsy: true }).isUUID().withMessage("Invalid patient reference"),
];

const updateTestimonialValidator = [
  body("patient_name").optional().trim().notEmpty().withMessage("Patient name cannot be empty"),
  body("rating").optional().isInt({ min: 1, max: 5 }).withMessage("Rating must be between 1 and 5"),
  body("review_text").optional({ checkFalsy: true }).isLength({ max: 2000 }).withMessage("Review is too long"),
  body("patient_id").optional({ checkFalsy: true }).isUUID().withMessage("Invalid patient reference"),
];

module.exports = { createTestimonialValidator, updateTestimonialValidator };
