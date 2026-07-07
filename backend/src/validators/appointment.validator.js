const { body } = require("express-validator");

const bookPublicValidator = [
  body("name").trim().notEmpty().withMessage("Full name is required"),
  body("phone")
    .trim()
    .notEmpty()
    .withMessage("Phone number is required")
    .isLength({ min: 7, max: 30 })
    .withMessage("Enter a valid phone number"),
  body("email").optional({ checkFalsy: true }).isEmail().withMessage("Enter a valid email"),
  body("doctor_id").notEmpty().withMessage("Please select a doctor").isUUID().withMessage("Invalid doctor selected"),
  body("treatment_id").notEmpty().withMessage("Please select a treatment").isUUID().withMessage("Invalid treatment selected"),
  body("appointment_date").notEmpty().withMessage("Preferred date is required").isDate().withMessage("Enter a valid date"),
  body("appointment_time").notEmpty().withMessage("Preferred time is required"),
  body("message").optional({ checkFalsy: true }).isLength({ max: 1000 }).withMessage("Message is too long"),
];

const createAdminValidator = [
  body("patient_id").notEmpty().withMessage("Patient is required").isUUID().withMessage("Invalid patient"),
  body("doctor_id").notEmpty().withMessage("Doctor is required").isUUID().withMessage("Invalid doctor"),
  body("treatment_id").notEmpty().withMessage("Treatment is required").isUUID().withMessage("Invalid treatment"),
  body("appointment_date").notEmpty().withMessage("Date is required").isDate().withMessage("Enter a valid date"),
  body("appointment_time").notEmpty().withMessage("Time is required"),
  body("status").optional().isIn(["pending", "confirmed", "completed", "cancelled"]).withMessage("Invalid status"),
];

const updateValidator = [
  body("doctor_id").optional().isUUID().withMessage("Invalid doctor"),
  body("treatment_id").optional().isUUID().withMessage("Invalid treatment"),
  body("appointment_date").optional().isDate().withMessage("Enter a valid date"),
  body("status").optional().isIn(["pending", "confirmed", "completed", "cancelled"]).withMessage("Invalid status"),
];

const updateStatusValidator = [
  body("status").isIn(["pending", "confirmed", "completed", "cancelled"]).withMessage("Invalid status"),
];

module.exports = { bookPublicValidator, createAdminValidator, updateValidator, updateStatusValidator };
