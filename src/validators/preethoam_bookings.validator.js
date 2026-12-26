const Joi = require('joi');

const idParam = Joi.object({
  id: Joi.string().hex().length(24).required(),
});

const createBookingBody = Joi.object({
  show_id: Joi.string().hex().length(24).required(),
  seat_ids: Joi.array()
    .items(Joi.string().hex().length(24).required())
    .min(1)
    .max(10)
    .required(),
});

const updateBookingBody = Joi.object({
  seat_ids: Joi.array()
    .items(Joi.string().hex().length(24).required())
    .min(1)
    .max(10)
    .required(),
});

module.exports = { idParam, createBookingBody, updateBookingBody };
