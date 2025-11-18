const rateLimit = require('express-rate-limit');
const dotenv = require('dotenv');
const { StatusCodes } = require('http-status-codes');
const { errorResponse } = require('./responseHandler.js');
const { REQUEST_TIME_IN_MS, REQUEST_RATE_LIMIT } = require('../../config/ENV_CONFIG.js');

dotenv.config();

const apiLimiter = rateLimit({
    windowMs: Number(REQUEST_TIME_IN_MS), // ensure number
    max: Number(REQUEST_RATE_LIMIT),       // ensure number
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req, res, next, options) => {
        const retryAfter = Math.ceil(options.windowMs);
        return errorResponse(
            res,
            `You have exceeded the maximum number of ${options.max} requests allowed in ${retryAfter} milliseconds. Please slow down and try again after ${retryAfter} milliseconds.`,
            'RateLimitExceeded',
            StatusCodes.TOO_MANY_REQUESTS
        );
    }
});

module.exports = {
    apiLimiter
};
