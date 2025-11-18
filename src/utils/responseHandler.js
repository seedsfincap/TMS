const { StatusCodes } = require("http-status-codes");
const moment = require("moment");

/**
 * Standardized success response
 * @param {Object} res - Express response object
 * @param {string} message - Success message
 * @param {Object} data - Data to be returned in the response
 * @param {number} statusCode - HTTP status code (default: 200)
 */
const successResponse = (res, message, data = null, statusCode = StatusCodes.OK) => {
  res.status(statusCode).json({
    statusCode,
    status: true,
    message,
    data,
    timestamp: moment().toISOString(),
    error: null,
    dataType: data ? typeof data : null,
    length: data ? (Array.isArray(data) ? data.length : 1) : null,
  });
};

/**
 * Standardized error response
 * @param {Object} res - Express response object
 * @param {string} message - Error message
 * @param {string} errorType - Type of error (e.g., "Validation Error", "Database Error")
 * @param {number} statusCode - HTTP status code (default: 500)
 */
const errorResponse = (res, message, errorType, statusCode = StatusCodes.INTERNAL_SERVER_ERROR) => {
  res.status(statusCode).json({
    statusCode,
    status: false,
    message: errorType,
    data: null,
    timestamp: moment().toISOString(),
    error: message,
    dataType: null,
    length: null,
  });
};

module.exports = {
  successResponse,
  errorResponse
};
