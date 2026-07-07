const { body, param } = require("express-validator");

const createDoctorValidator = [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("specialization").trim().notEmpty().withMessage("Specialization is required"),
  body("email").optional({ checkFalsy: true }).isEmail().withMessage("Enter a valid email"),
  body("phone").optional({ checkFalsy: true }).isLength({ min: 7, max: 30 }).withMessage("Enter a valid phone number"),
  body("experience_years").optional({ checkFalsy: true }).isInt({ min: 0, max: 80 }).withMessage("Experience must be a valid number of years"),
  body("status").optional().isIn(["active", "inactive"]).withMessage("Status must be active or inactive"),
];

const updateDoctorValidator = [
  param("id").notEmpty(),
  body("name").optional().trim().notEmpty().withMessage("Name cannot be empty"),
  body("specialization").optional().trim().notEmpty().withMessage("Specialization cannot be empty"),
  body("email").optional({ checkFalsy: true }).isEmail().withMessage("Enter a valid email"),
  body("phone").optional({ checkFalsy: true }).isLength({ min: 7, max: 30 }).withMessage("Enter a valid phone number"),
  body("experience_years").optional({ checkFalsy: true }).isInt({ min: 0, max: 80 }).withMessage("Experience must be a valid number of years"),
  body("status").optional().isIn(["active", "inactive"]).withMessage("Status must be active or inactive"),
];

const updateStatusValidator = [
  param("id").notEmpty(),
  body("status").isIn(["active", "inactive"]).withMessage("Status must be active or inactive"),
];

module.exports = { createDoctorValidator, updateDoctorValidator, updateStatusValidator };
