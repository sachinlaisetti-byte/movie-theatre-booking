// Joi validation middleware (Express 5 safe: never reassigns req.query)
const ApiError = require('../utils/ApiError');

function validate(schemas = {}) {
  return (req, res, next) => {
    const details = [];
    const opts = { abortEarly: false, allowUnknown: false, stripUnknown: false };

    if (schemas.params) {
      const { error } = schemas.params.validate(req.params, opts);
      if (error) details.push(...error.details.map((d) => d.message));
    }
    if (schemas.query) {
      const { error, value } = schemas.query.validate(req.query, opts);
      if (error) details.push(...error.details.map((d) => d.message));
      else req.validatedQuery = value;
    }
    if (schemas.body) {
      const { error } = schemas.body.validate(req.body, opts);
      if (error) details.push(...error.details.map((d) => d.message));
    }

    if (details.length > 0) {
      return next(new ApiError(400, 'Validation failed', details));
    }
    return next();
  };
}

module.exports = validate;
