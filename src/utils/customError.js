// errors/CustomError.js (CommonJS)

const { StatusCodes } = require("http-status-codes");

// Base Custom Error
class CustomError extends Error {
    constructor(message, statusCode, details) {
        super(message);
        this.statusCode = statusCode;
        this.details = details;
        Error.captureStackTrace(this, this.constructor);
    }
}

class ValidationError extends CustomError {
    constructor(message, details) {
        super(message || 'Validation error', StatusCodes.BAD_REQUEST, details);
    }
}

class UniqueConstraintError extends CustomError {
    constructor(message, details) {
        super(message || 'Unique Constraint Error', StatusCodes.UNPROCESSABLE_ENTITY, details);
    }
}

class NotFoundError extends CustomError {
    constructor(message) {
        super(message || 'Not found', StatusCodes.NOT_FOUND);
    }
}

class EmptyError extends CustomError {
    constructor(message) {
        super(message || 'Not found', StatusCodes.BAD_REQUEST, 'Not found error');
    }
}

class DatabaseError extends CustomError {
    constructor(message, details) {
        super(message || 'Database error', StatusCodes.INTERNAL_SERVER_ERROR, details);
    }
}

class NetworkError extends CustomError {
    constructor(message) {
        super(message || 'Network error', StatusCodes.NETWORK_AUTHENTICATION_REQUIRED);
    }
}

class AuthError extends CustomError {
    constructor(message) {
        super(message || 'Unauthorized error', StatusCodes.UNAUTHORIZED, 'Unauthorized error');
    }
}

class ForeignKeyConstraintError extends CustomError {
    constructor(message, details) {
        super(message || 'Foreign Key Constraint Error', StatusCodes.FORBIDDEN, details);
    }
}

class ConnectionError extends CustomError {
    constructor(message, details) {
        super(message || 'Connection Error', StatusCodes.INTERNAL_SERVER_ERROR, details);
    }
}

class BadRequestError extends CustomError {
    constructor(message, details, status_code) {
        super(message || 'Bad request Error', status_code, details);
    }
}

class AxiosNotFoundError extends CustomError {
    constructor(message, details, status_code) {
        super(message || 'Entity Not Found Error', status_code, details);
    }
}

class RateLimitExceeded extends CustomError {
    constructor(message, details, status_code) {
        super(message || 'Rate Limit Exceeded', status_code, details);
    }
}

// --------------------------------------------
// chooseErrorType (CommonJS)
// --------------------------------------------

const chooseErrorType = (error) => {
    console.log("choose error: ", error);

    if (error.name === 'SequelizeUniqueConstraintError') {
        const duplicateField = error.errors[0].path;
        const duplicateValue = error.errors[0].value;
        throw new UniqueConstraintError(
            `${duplicateField} already exists. Please use a different one.`,
            { field: duplicateField, value: duplicateValue }
        );
    }

    if (error.name === 'SequelizeValidationError') {
        const validationErrors = error.errors.map(err => ({
            field: err.path,
            type: err.type,
            message: err?.original?.details
        }));
        throw new ValidationError('Validation error', { errors: validationErrors });
    }

    if (error.name === 'SequelizeForeignKeyConstraintError') {
        const field = error.index || 'unknown field';
        throw new ForeignKeyConstraintError('Foreign key constraint error', { field });
    }

    if (error.name === 'SequelizeConnectionError') {
        throw new ConnectionError('Database connection error', { original: error.original.message });
    }

    if (error.name === 'SequelizeConnectionRefusedError') {
        throw new ConnectionError('Database connection refused', { original: error.original.message });
    }

    if (error.name === 'SequelizeConnectionTimedOutError') {
        throw new ConnectionError('Database connection timed out', { original: error.original.message });
    }

    if (error.name === 'SequelizeHostNotFoundError') {
        throw new ConnectionError('Database host not found', { original: error.original.message });
    }

    if (error.name === 'SequelizeHostNotReachableError') {
        throw new ConnectionError('Database host not reachable', { original: error.original });
    }

    if (error.name === 'SequelizeInvalidConnectionError') {
        throw new ConnectionError('Invalid database connection', { original: error.original });
    }

    if (error.name === 'SequelizeEmptyResultError') {
        throw new NotFoundError('Data not found.');
    }

    if (error.name === 'SequelizeDatabaseError') {
        const dbErr = error.original;

        if (dbErr?.code === '22001') {
            const longValueField = error.errors ? error.errors[0].path : null;
            throw new ValidationError('Value too long for column', { field: longValueField });
        }

        if (dbErr?.code === '22P02') {
            const dataTypeField = error.parent || null;
            throw new ValidationError('Invalid data type', { field: dataTypeField });
        }
    }

    if (error.name === 'auth') {
        throw new AuthError(error.message);
    }

    if (error.name === 'not_found') {
        throw new EmptyError(error.message);
    }

    // Axios 400
    if (error?.response?.status === 400) {
        throw new AxiosNotFoundError(
            'Third Party Api Error',
            error?.response?.data?.message,
            400
        );
    }

    // Axios 404
    if (error?.response?.status === 404) {
        throw new AxiosNotFoundError(
            'Third Party Api Error',
            error?.response?.data?.message,
            404
        );
    }

    // Axios 429 - Rate Limit
    if (error?.response?.status === 429) {
        throw new RateLimitExceeded(
            'Third Party Api Error',
            { message: error?.response?.data?.message, statusCode: 429 },
            429
        );
    }

    // Generic Axios Error
    if (error?.response?.data) {
        throw new AxiosNotFoundError(
            'Third Party Api Error',
            { message: error?.response?.data?.statusText || error?.response?.data?.message, statusCode: error.response.status },
            error?.response?.status
        );
    }

    // Default
    throw new BadRequestError(null, error?.message, 400);
};

// --------------------------------------------
// EXPORT (CommonJS)
// --------------------------------------------
module.exports = {
    CustomError,
    ValidationError,
    UniqueConstraintError,
    NotFoundError,
    DatabaseError,
    NetworkError,
    ForeignKeyConstraintError,
    ConnectionError,
    AuthError,
    BadRequestError,
    AxiosNotFoundError,
    RateLimitExceeded,
    chooseErrorType
};
