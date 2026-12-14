const mongoose = require("mongoose");

/**
 * Checks that :id in the URL is a valid MongoDB ObjectId BEFORE the controller
 * runs. Without this, a request like /api/tasks/abc would hit the database and
 * fail with a confusing CastError.
 */
const validateObjectId = (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    const error = new Error("Invalid task ID");
    error.statusCode = 400;
    return next(error);
  }
  next();
};

module.exports = validateObjectId;
