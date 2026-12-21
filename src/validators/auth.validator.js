const Joi = require('joi');

// Register always creates a customer; any role field is rejected by allowUnknown: false
const registerBody = Joi.object({
  name: Joi.string().trim().min(2).max(100).required(),
  email: Joi.string().trim().email({ tlds: { allow: false } }).lowercase().required(),
  password: Joi.string().min(6).max(100).required(),
});

const loginBody = Joi.object({
  email: Joi.string().trim().email({ tlds: { allow: false } }).lowercase().required(),
  password: Joi.string().required(),
});

module.exports = { registerBody, loginBody };
