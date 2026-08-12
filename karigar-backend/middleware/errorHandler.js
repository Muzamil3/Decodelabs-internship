// Runs when no route matched the request at all.
function notFound(req, res, next) {
  res.status(404).json({ success: false, error: `Route not found: ${req.method} ${req.originalUrl}` });
}

// Runs whenever a route handler calls next(err), or throws inside an async
// handler wrapped by asyncHandler. Centralising this keeps every route
// consistent about how it reports failure (Project 2's "Server's Tone" idea).
function errorHandler(err, req, res, next) {
  console.error(err.stack);
  const status = err.status || 500;
  res.status(status).json({
    success: false,
    error: err.message || "Internal server error"
  });
}

module.exports = { notFound, errorHandler };
