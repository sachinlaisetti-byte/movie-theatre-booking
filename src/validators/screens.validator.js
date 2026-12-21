const Joi = require('joi');

const idParam = Joi.object({
  id: Joi.string().hex().length(24).required(),
});

const createScreenBody = Joi.object({
  name: Joi.string().trim().min(1).max(100).required(),
  format: Joi.string().valid('2D', '3D', 'IMAX', '4DX').required(),
});

const updateScreenBody = Joi.object({
  name: Joi.string().trim().min(1).max(100),
  format: Joi.string().valid('2D', '3D', 'IMAX', '4DX'),
}).min(1);

module.exports = { idParam, createScreenBody, updateScreenBody };
