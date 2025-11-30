export function errorHandler(err, req, res, next) {
  console.error("🔥 Server Error:", err);

  const statusCode = err.statusCode || 500;

  return res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
}
