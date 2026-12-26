const express = require('express');
const ctrl = require('../controllers/navadeep_seats.controller');
const validate = require('../middleware/validate');
const { authenticate } = require('../middleware/auth');
const { authorizeRoles } = require('../middleware/role');
const { idParam, createSeatBody, updateSeatBody } = require('../validators/navadeep_seats.validator');

const router = express.Router();
router.use(authenticate);

router.post('/', authorizeRoles('admin'), validate({ body: createSeatBody }), ctrl.createSeat);
router.get('/', ctrl.getSeats);
router.get('/:id', validate({ params: idParam }), ctrl.getSeatById);
router.put('/:id', authorizeRoles('admin'), validate({ params: idParam, body: updateSeatBody }), ctrl.updateSeat);
router.delete('/:id', authorizeRoles('admin'), validate({ params: idParam }), ctrl.deleteSeat);

module.exports = router;
