// Thrown from services/controllers for expected, client-facing failures.
// Anything NOT an AppError is treated as an unexpected server error and never exposed to the client.
class AppError extends Error {
  constructor(message, statusCode = 500, errors = []) {
    super(message);
    this.statusCode = statusCode;
    this.errors = errors;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = AppError;
