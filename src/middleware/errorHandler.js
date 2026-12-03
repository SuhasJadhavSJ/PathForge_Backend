export const errorHandler = (
  error,
  req,
  res,
  next
) => {
  if (res.headersSent) {
    return next(error);
  }

  let statusCode =
    error.statusCode || error.status || 500;

  if (
    !Number.isInteger(statusCode) ||
    statusCode < 400 ||
    statusCode > 599
  ) {
    statusCode = 500;
  }

  let message = "An unexpected server error occurred.";

  if (statusCode < 500) {
    message = error.message || "Invalid request.";
  }

  console.error(
    `[${req.method}] ${req.path}:`,
    error.message
  );

  return res.status(statusCode).json({
    success: false,
    message,
  });
};