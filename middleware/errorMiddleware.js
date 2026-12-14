/**
 * Express recognises an error-handling middleware by its FOUR parameters
 * (err, req, res, next). It must be registered AFTER all routes.
 */

// 404 handler: runs only if no route matched the request.
const notFound = (req, res, next) => {
  const error = new Error(`Route not found: ${req.method} ${req.originalUrl}`);
  error.statusCode = 404;
  next(error); // hand over to errorHandler
};

// Central error handler: every error ends up here, so responses stay consistent
// and the server never crashes because of a bad request.
const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal server error";

  // Mongoose validation failed (missing title, bad enum value, bad date ...)
  if (err.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((e) => e.message)
      .join(", ");
  }

  // Mongoose could not convert a value to the right type (e.g. invalid ObjectId)
  if (err.name === "CastError") {
    statusCode = 400;
    message = `Invalid value for field '${err.path}'`;
  }

  // express.json() throws this when the request body is malformed JSON
  if (err.type === "entity.parse.failed") {
    statusCode = 400;
    message = "Malformed JSON in request body";
  }

  // Do not leak internal details for unexpected server errors.
  if (statusCode === 500) {
    console.error(err);
    message = "Internal server error";
  }

  res.status(statusCode).json({ success: false, message });
};

module.exports = { notFound, errorHandler };
