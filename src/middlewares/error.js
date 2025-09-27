export function notFound(req, res, next) {
  res.status(404).json({ error: 'NotFound', message: 'Route not found' });
}

export function errorHandler(err, req, res, next) { // eslint-disable-line no-unused-vars
  console.error(err);
  const status = err.status || 500;
  const payload = {
    error: err.name || 'ServerError',
    message: err.message || 'Internal Server Error',
  };
  res.status(status).json(payload);
}
