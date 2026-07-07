const { body } = require("express-validator");

const createTreatmentValidator = [
  body("treatment_name").trim().notEmpty().withMessage("Treatment name is required"),
  body("price").optional({ checkFalsy: true }).isFloat({ min: 0 }).withMessage("Price must be a valid positive number"),
  body("duration").optional({ checkFalsy: true }).isLength({ max: 50 }).withMessage("Duration is too long"),
  body("status").optional().isIn(["active", "inactive"]).withMessage("Status must be active or inactive"),
];

const updateTreatmentValidator = [
  body("treatment_name").optional().trim().notEmpty().withMessage("Treatment name cannot be empty"),
  body("price").optional({ checkFalsy: true }).isFloat({ min: 0 }).withMessage("Price must be a valid positive number"),
  body("duration").optional({ checkFalsy: true }).isLength({ max: 50 }).withMessage("Duration is too long"),
  body("status").optional().isIn(["active", "inactive"]).withMessage("Status must be active or inactive"),
];

const updateStatusValidator = [body("status").isIn(["active", "inactive"]).withMessage("Status must be active or inactive")];

module.exports = { createTreatmentValidator, updateTreatmentValidator, updateStatusValidator };
