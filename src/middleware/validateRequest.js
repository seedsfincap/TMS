// middleware/validateRequest.js
const boom = require("boom");

const validateRequest = (schema, property = "body") => {
  return (req, res, next) => {
    const objToValidate = req[property] || {};
    const { error, value } = schema.validate(objToValidate, { stripUnknown: true, abortEarly: false });

    if (error) {
      const message = error.details.map((d) => d.message).join("; ");
      return next(boom.badRequest(message));
    }

    // replace with validated value (strips unknown fields)
    req[property] = value;
    return next();
  };
};

module.exports = { validateRequest };
