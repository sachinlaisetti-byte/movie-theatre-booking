const Joi = require('joi');

const idParam = Joi.object({
  id: Joi.string().hex().length(24).required(),
});

const createSeatBody = Joi.object({
  screen_id: Joi.string().hex().length(24).required(),
  row_label: Joi.string().trim().min(1).max(5).required(),
  seat_number: Joi.number().integer().positive().required(),
  seat_type: Joi.string().valid('standard', 'premium', 'vip').default('standard'),
});

const updateSeatBody = Joi.object({
  screen_id: Joi.string().hex().length(24),
  row_label: Joi.string().trim().min(1).max(5),
  seat_number: Joi.number().integer().positive(),
  seat_type: Joi.string().valid('standard', 'premium', 'vip'),
}).min(1);

module.exports = { idParam, createSeatBody, updateSeatBody };
