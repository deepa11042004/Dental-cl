const { body } = require("express-validator");

const createGalleryValidator = [
  body("title").trim().notEmpty().withMessage("Title is required"),
  body("treatment_id").notEmpty().withMessage("Treatment is required").isUUID().withMessage("Invalid treatment selected"),
  body("description").optional({ checkFalsy: true }).isLength({ max: 1000 }).withMessage("Description is too long"),
];

const updateGalleryValidator = [
  body("title").optional().trim().notEmpty().withMessage("Title cannot be empty"),
  body("treatment_id").optional().isUUID().withMessage("Invalid treatment selected"),
  body("description").optional({ checkFalsy: true }).isLength({ max: 1000 }).withMessage("Description is too long"),
];

module.exports = { createGalleryValidator, updateGalleryValidator };
