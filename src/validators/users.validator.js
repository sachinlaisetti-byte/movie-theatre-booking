const Joi = require('joi');

const idParam = Joi.object({
  id: Joi.string().hex().length(24).required(),
});

const updateRoleBody = Joi.object({
  role: Joi.string().valid('admin', 'theatre_manager', 'customer').required(),
});

module.exports = { idParam, updateRoleBody };
