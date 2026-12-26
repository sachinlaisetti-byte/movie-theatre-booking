const Joi = require('joi');

const idParam = Joi.object({
  id: Joi.string().hex().length(24).required(),
});

const createBookedSeatBody = Joi.object({
  booking_id: Joi.string().hex().length(24).required(),
  seat_id: Joi.string().hex().length(24).required(),
});

const updateBookedSeatBody = Joi.object({
  seat_id: Joi.string().hex().length(24).required(),
});

module.exports = { idParam, createBookedSeatBody, updateBookedSeatBody };
