const { validationResult } = require("express-validator");
const { sendError } = require("../utils/apiResponse");

// Runs after an array of express-validator checks on a route; formats failures
// into the standard { success:false, errors:[] } envelope instead of each
// controller having to check validationResult itself.
function validate(req, res, next) {
  const result = validationResult(req);
  if (result.isEmpty()) return next();

  const errors = result.array().map((e) => ({ field: e.path, message: e.msg }));
  return sendError(res, 422, "Validation failed", errors);
}

module.exports = validate;
