export function errorHandler(err, req, res, next) {
  const statusCode = err.statusCode || err.status || 500;

  console.error(err);

  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal server error",
    error:
      process.env.NODE_ENV === "production"
        ? "Something went wrong"
        : {
            message: err.message,
            stack: err.stack,
          },
  });
}