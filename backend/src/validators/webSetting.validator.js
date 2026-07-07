const { body } = require("express-validator");

const updateWebSettingValidator = [
  body("clinic_name").optional().trim().isLength({ max: 255 }).withMessage("Clinic name is too long"),
  body("clinic_address").optional().trim().isLength({ max: 500 }).withMessage("Address is too long"),
  body("clinic_phone").optional().trim().isLength({ max: 30 }).withMessage("Phone is too long"),
  body("clinic_email").optional().isEmail().withMessage("Invalid email"),
  body("whatsapp_number").optional().trim().isLength({ max: 30 }).withMessage("WhatsApp number is too long"),
  body("google_map_link").optional().trim().isURL().withMessage("Invalid map URL"),
  body("about_us_content").optional().trim().isLength({ max: 5000 }).withMessage("About content is too long"),
];

module.exports = { updateWebSettingValidator };
