const express = require('express');
const ctrl = require('../controllers/shobhana_bookedSeats.controller');
const validate = require('../middleware/validate');
const { authenticate } = require('../middleware/auth');
const { idParam, createBookedSeatBody, updateBookedSeatBody } = require('../validators/shobhana_bookedSeats.validator');

const router = express.Router();
router.use(authenticate);

router.post('/', validate({ body: createBookedSeatBody }), ctrl.createBookedSeat);
router.get('/', ctrl.getBookedSeats);
router.get('/:id', validate({ params: idParam }), ctrl.getBookedSeatById);
router.put('/:id', validate({ params: idParam, body: updateBookedSeatBody }), ctrl.updateBookedSeat);
router.delete('/:id', validate({ params: idParam }), ctrl.deleteBookedSeat);

module.exports = router;
