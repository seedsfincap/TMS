const winston = require('winston');
const path = require('path');
const fs = require('fs');

// __dirname is available by default in CommonJS
const logDirectories = [
  path.join(__dirname, '..', 'logs', 'errors'),
  path.join(__dirname, '..', 'logs', 'combined')
];

// Ensure log directories exist
logDirectories.forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

// Custom format to add more information
const customFormat = winston.format.printf(({ level, message, timestamp, ...meta }) => {
  return `${timestamp} [${level}] ${message} ${JSON.stringify(meta)}`;
});

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json(),
    customFormat
  ),
  transports: [
    new winston.transports.File({
      filename: path.join(__dirname, '..', 'logs', 'errors', 'error.log'),
      level: 'error'
    }),
    new winston.transports.File({
      filename: path.join(__dirname, '..', 'logs', 'combined', 'combined.log')
    }),
    new winston.transports.Console({
      format: winston.format.simple()
    })
  ],
});

// Request logger middleware
const requestLogger = (req, res, next) => {

  if (
    req.originalUrl.includes('/socket.io') ||
    req.headers.upgrade === 'websocket' ||
    req.headers['sec-websocket-key'] ||
    req.headers['sec-websocket-extensions'] ||
    req.method === 'GET'
  ) {
    return next();
  }

  const ip = req.ip || req.connection.remoteAddress;
  const requestId = req.headers['x-request-id'] || Math.random().toString(36).substring(7);

  // Attach child logger to req with context
  req.logger = logger.child({
    requestId,
    ip,
    method: req.method,
    url: req.originalUrl,
    headers: req.headers,
    body: req.body,
    timestamp: new Date().toISOString()
  });

  // Intercept res.send
  const originalSend = res.send;
  res.send = function (body) {
    const responseBody = tryParseJson(body);
    const apiTitle = req.originalUrl;

    req.logger.info({
      message: apiTitle || 'HTTP request-response',
      statusCode: res.statusCode,
      responseBody
    });

    return originalSend.call(this, body);
  };

  next();
};

// Helper to parse JSON safely
function tryParseJson(data) {
  try {
    return typeof data === 'string' ? JSON.parse(data) : data;
  } catch (e) {
    return data;
  }
}

module.exports = {
  logger,
  requestLogger
};
