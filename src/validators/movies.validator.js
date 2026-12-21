const Joi = require('joi');

const idParam = Joi.object({
  id: Joi.string().hex().length(24).required(),
});

const createMovieBody = Joi.object({
  title: Joi.string().trim().min(1).max(200).required(),
  duration_min: Joi.number().integer().positive().required(),
  genre: Joi.string().trim().min(1).max(100).required(),
});

const updateMovieBody = Joi.object({
  title: Joi.string().trim().min(1).max(200),
  duration_min: Joi.number().integer().positive(),
  genre: Joi.string().trim().min(1).max(100),
}).min(1);

module.exports = { idParam, createMovieBody, updateMovieBody };
