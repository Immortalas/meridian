/** 404 handler. */
export function notFound(req, res) {
  res.status(404).json({ error: `Route ${req.originalUrl} not found` });
}

/** Centralized error handler. */
export function errorHandler(err, req, res, _next) {
  console.error(err);
  const status = err.statusCode || 500;
  const message =
    process.env.NODE_ENV === 'production' && status === 500
      ? 'Something went wrong'
      : err.message;

  // Mongo duplicate key
  if (err.code === 11000) {
    return res.status(409).json({ error: 'Resource already exists' });
  }
  res.status(status).json({ error: message });
}
