const { body } = require("express-validator");

const createPatientValidator = [
  body("first_name").trim().notEmpty().withMessage("First name is required"),
  body("last_name").trim().notEmpty().withMessage("Last name is required"),
  body("gender").optional({ checkFalsy: true }).isIn(["male", "female", "other"]).withMessage("Gender must be male, female, or other"),
  body("date_of_birth").optional({ checkFalsy: true }).isDate().withMessage("Enter a valid date of birth"),
  body("phone").optional({ checkFalsy: true }).isLength({ min: 7, max: 30 }).withMessage("Enter a valid phone number"),
  body("email").optional({ checkFalsy: true }).isEmail().withMessage("Enter a valid email"),
];

const updatePatientValidator = [
  body("first_name").optional().trim().notEmpty().withMessage("First name cannot be empty"),
  body("last_name").optional().trim().notEmpty().withMessage("Last name cannot be empty"),
  body("gender").optional({ checkFalsy: true }).isIn(["male", "female", "other"]).withMessage("Gender must be male, female, or other"),
  body("date_of_birth").optional({ checkFalsy: true }).isDate().withMessage("Enter a valid date of birth"),
  body("phone").optional({ checkFalsy: true }).isLength({ min: 7, max: 30 }).withMessage("Enter a valid phone number"),
  body("email").optional({ checkFalsy: true }).isEmail().withMessage("Enter a valid email"),
];

module.exports = { createPatientValidator, updatePatientValidator };
