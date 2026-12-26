const express = require('express');
const ctrl = require('../controllers/preethoam_bookings.controller');
const validate = require('../middleware/validate');
const { authenticate } = require('../middleware/auth');
const { idParam, createBookingBody, updateBookingBody } = require('../validators/preethoam_bookings.validator');

const router = express.Router();
router.use(authenticate);

router.post('/', validate({ body: createBookingBody }), ctrl.createBooking);
router.get('/', ctrl.getBookings);
router.get('/:id', validate({ params: idParam }), ctrl.getBookingById);
router.get('/:id/ticket', validate({ params: idParam }), ctrl.downloadTicket);
router.put('/:id', validate({ params: idParam, body: updateBookingBody }), ctrl.updateBooking);
router.delete('/:id', validate({ params: idParam }), ctrl.cancelBooking);

module.exports = router;
