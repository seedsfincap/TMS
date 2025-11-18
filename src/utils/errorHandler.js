// errorHandler.js (CommonJS)

const { StatusCodes } = require("http-status-codes");
const { CustomError } = require("./customError.js");
const { errorResponse } = require("./responseHandler.js");

const errorHandler = (err, req, res, next) => {
    console.log(err);

    const response = {
        message: err.message || 'Internal Server Error',
        error: (err?.details?.errors)
            ? err.details.errors
            : err?.details
                ? err.details
                : err.message,
        statusCode: err.statusCode || StatusCodes.INTERNAL_SERVER_ERROR,
    };

    // If error is your custom error
    if (err instanceof CustomError) {
        return errorResponse(res, response.message, response.error, response.statusCode);
    }

    // Default system error
    return errorResponse(res, response.error, response.message, response.statusCode);
};

const routeNotFound = (req, res) => {
    return errorResponse(res, "Not Found Error", "Route doesn't exist", StatusCodes.NOT_FOUND);
};

// EXPORTS
module.exports = {
    errorHandler,
    routeNotFound
};
