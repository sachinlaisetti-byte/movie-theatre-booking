const express = require('express');
const Joi = require('joi');
const ctrl = require('../controllers/shobhana_reports.controller');
const validate = require('../middleware/validate');
const { authenticate } = require('../middleware/auth');
const { authorizeRoles } = require('../middleware/role');

const router = express.Router();

const occupancyQuery = Joi.object({
  date: Joi.string().pattern(/^\d{4}-\d{2}-\d{2}$/).required(),
});

router.get(
  '/occupancy',
  authenticate,
  authorizeRoles('admin', 'theatre_manager'),
  validate({ query: occupancyQuery }),
  ctrl.getOccupancyReport
);

module.exports = router;
