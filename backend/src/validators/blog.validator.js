const { body } = require("express-validator");

const createBlogValidator = [
  body("title").trim().notEmpty().withMessage("Title is required"),
  body("content").trim().notEmpty().withMessage("Content is required"),
  body("short_description").optional({ checkFalsy: true }).isLength({ max: 500 }).withMessage("Short description is too long"),
  body("publish_date").optional({ checkFalsy: true }).isDate().withMessage("Enter a valid publish date"),
  body("status").optional().isIn(["draft", "published"]).withMessage("Status must be draft or published"),
];

const updateBlogValidator = [
  body("title").optional().trim().notEmpty().withMessage("Title cannot be empty"),
  body("content").optional().trim().notEmpty().withMessage("Content cannot be empty"),
  body("short_description").optional({ checkFalsy: true }).isLength({ max: 500 }).withMessage("Short description is too long"),
  body("publish_date").optional({ checkFalsy: true }).isDate().withMessage("Enter a valid publish date"),
  body("status").optional().isIn(["draft", "published"]).withMessage("Status must be draft or published"),
];

const updateStatusValidator = [body("status").isIn(["draft", "published"]).withMessage("Status must be draft or published")];

module.exports = { createBlogValidator, updateBlogValidator, updateStatusValidator };
