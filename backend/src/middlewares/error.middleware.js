const AppError = require("../utils/AppError");
const { sendError } = require("../utils/apiResponse");

// 404 handler for unmatched routes — placed after all route mounts in app.js.
function notFound(req, res, next) {
  next(new AppError(`Route not found: ${req.originalUrl}`, 404));
}

// Centralized error handler. Every thrown/forwarded error ends up here.
// Never leaks stack traces or raw driver errors to the client; always logs server-side.
function globalErrorHandler(err, req, res, next) {
  console.error(`[ERROR] ${req.method} ${req.originalUrl} ->`, err);

  if (err instanceof AppError) {
    return sendError(res, err.statusCode, err.message, err.errors);
  }

  // Sequelize unique constraint violation (duplicate email/phone/slug/etc.)
  if (err.name === "SequelizeUniqueConstraintError") {
    const errors = err.errors?.map((e) => ({ field: e.path, message: `${e.path} already in use` })) || [];
    return sendError(res, 409, "A record with these details already exists", errors);
  }

  // Sequelize foreign key violation (e.g. referencing a doctor/treatment/patient that doesn't exist)
  if (err.name === "SequelizeForeignKeyConstraintError") {
    return sendError(res, 400, "Referenced record does not exist", []);
  }

  if (err.name === "SequelizeValidationError") {
    const errors = err.errors?.map((e) => ({ field: e.path, message: e.message })) || [];
    return sendError(res, 400, "Validation failed", errors);
  }

  if (err.name === "MulterError") {
    return sendError(res, 400, `File upload error: ${err.message}`, []);
  }

  // Unknown/unexpected error — never expose internals to the client.
  return sendError(res, 500, "Internal server error", []);
}

module.exports = { notFound, globalErrorHandler };
