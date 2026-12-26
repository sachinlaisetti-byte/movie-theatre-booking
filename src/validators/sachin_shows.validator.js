const Joi = require('joi');

const idParam = Joi.object({
  id: Joi.string().hex().length(24).required(),
});

const createShowBody = Joi.object({
  movie_id: Joi.string().hex().length(24).required(),
  screen_id: Joi.string().hex().length(24).required(),
  start_time: Joi.string().pattern(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/).required(),
  language: Joi.string().trim().min(1).max(50).required(),
  price: Joi.number().positive().required(),
});

const updateShowBody = Joi.object({
  movie_id: Joi.string().hex().length(24),
  screen_id: Joi.string().hex().length(24),
  start_time: Joi.string().pattern(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/),
  language: Joi.string().trim().min(1).max(50),
  price: Joi.number().positive(),
}).min(1);

const listShowsQuery = Joi.object({
  title: Joi.string().trim().allow(''),
  language: Joi.string().trim().allow(''),
  date: Joi.string().pattern(/^\d{4}-\d{2}-\d{2}$/),
  format: Joi.string().valid('2D', '3D', 'IMAX', '4DX'),
  sortBy: Joi.string().valid('time', 'price').default('time'),
  order: Joi.string().valid('asc', 'desc').default('asc'),
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(50).default(10),
});

module.exports = { idParam, createShowBody, updateShowBody, listShowsQuery };
