// Central 404 and error handling middleware (async error logging, never leaks stack traces)
const fs = require('fs');
const path = require('path');
const ApiError = require('../utils/ApiError');

const logsDir = path.join(__dirname, '..', '..', 'logs');
const errorLogPath = path.join(logsDir, 'error.log');

function logErrorAsync(line) {
  fs.promises
    .mkdir(logsDir, { recursive: true })
    .then(() => fs.promises.appendFile(errorLogPath, line, 'utf8'))
    .catch((e) => console.error('Failed to write error.log:', e.message));
}

function notFoundHandler(req, res, next) {
  next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`));
}

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal server error';
  let details = Array.isArray(err.details) ? err.details : [];

  if (err.type === 'entity.parse.failed') {
    statusCode = 400;
    message = 'Invalid JSON payload';
    details = [];
  }

  // Mongoose invalid ObjectId or schema validation error -> 400
  if (err.name === 'CastError') {
    statusCode = 400;
    message = `Invalid ${err.path}: ${err.value}`;
    details = [];
  }
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = 'Validation failed';
    details = Object.values(err.errors).map((e) => e.message);
  }

  // MongoDB duplicate key error -> 409
  if (err.code === 11000) {
    statusCode = 409;
    message = 'Duplicate resource conflict';
    details = [];
  }

  if (statusCode >= 500) {
    const line = `[${new Date().toISOString()}] ${req.method} ${req.originalUrl} -> ${err.stack || err.message}\n`;
    logErrorAsync(line);
    message = 'Internal server error';
    details = [];
  }

  return res.status(statusCode).json({
    success: false,
    error: {
      message,
      details,
    },
  });
}

module.exports = { notFoundHandler, errorHandler };
