const AppError = require("../utils/appError");

const errorHandler = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  let error = err;

  if (err instanceof AppError) {
    // Preserve the original application error
  } else if (err.name === "ValidationError") {
    error = new AppError(err.message, 400);
  } else if (err.name === "CastError") {
    error = new AppError(
      "Invalid resource identifier",
      400
    );
  } else if (err.code === 11000) {
    error = new AppError(
      "Duplicate value is not allowed",
      409
    );
  } else {
    error = new AppError(
      "Internal Server Error",
      500
    );
  }

  if (
    process.env.NODE_ENV !== "production" &&
    error.statusCode >= 500
  ) {
    console.error(err);
  }

  res.status(error.statusCode).json({
    success: false,
    message: error.message
  });
};

module.exports = errorHandler;