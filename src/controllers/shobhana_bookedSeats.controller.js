const BookedSeat = require('../models/shobhana_BookedSeat');
const Booking = require('../models/preethoam_Booking');
const Show = require('../models/sachin_Show');
const Seat = require('../models/navadeep_Seat');
const ApiError = require('../utils/ApiError');
const { sendSuccess, sendNoContent } = require('../utils/response');

async function recalculateBookingTotal(bookingId, showPrice) {
  const cnt = await BookedSeat.countDocuments({ booking: bookingId });
  await Booking.findByIdAndUpdate(bookingId, {
    total_amount: Number((cnt * showPrice).toFixed(2)),
  });
}

async function createBookedSeat(req, res) {
  const { booking_id, seat_id } = req.body;
  const booking = await Booking.findById(booking_id);
  if (!booking) throw new ApiError(404, 'Booking not found');
  if (req.user.role === 'customer' && booking.user.toString() !== req.user._id.toString()) {
    throw new ApiError(403, 'Forbidden');
  }
  if (booking.status === 'cancelled') throw new ApiError(400, 'Booking is cancelled');

  const show = await Show.findById(booking.show);
  if (new Date(`${show.start_time}:00+05:30`).getTime() <= Date.now()) {
    throw new ApiError(400, 'Cannot modify seats for a past show');
  }

  const cnt = await BookedSeat.countDocuments({ booking: booking._id });
  if (cnt >= 10) throw new ApiError(400, 'Maximum 10 seats allowed per booking');

  const seat = await Seat.findById(seat_id);
  if (!seat) throw new ApiError(400, 'Seat does not exist');
  if (seat.screen.toString() !== show.screen.toString()) {
    throw new ApiError(400, 'Seat does not belong to the show screen');
  }

  const created = await BookedSeat.create({
    booking: booking._id,
    show: show._id,
    seat: seat._id,
  });
  await recalculateBookingTotal(booking._id, show.price);
  return sendSuccess(res, 201, created);
}

async function getBookedSeats(req, res) {
  if (req.user.role === 'admin' || req.user.role === 'theatre_manager') {
    const rows = await BookedSeat.find().sort({ createdAt: -1 });
    return sendSuccess(res, 200, rows);
  }
  const myBookings = await Booking.find({ user: req.user._id }).select('_id');
  const rows = await BookedSeat.find({ booking: { $in: myBookings.map((b) => b._id) } });
  return sendSuccess(res, 200, rows);
}

async function getBookedSeatById(req, res) {
  const row = await BookedSeat.findById(req.params.id).populate('booking', 'user');
  if (!row) throw new ApiError(404, 'Booked seat not found');
  if (req.user.role === 'customer' && row.booking.user.toString() !== req.user._id.toString()) {
    throw new ApiError(403, 'Forbidden');
  }
  return sendSuccess(res, 200, row);
}

async function updateBookedSeat(req, res) {
  const existing = await BookedSeat.findById(req.params.id).populate('booking');
  if (!existing) throw new ApiError(404, 'Booked seat not found');
  if (req.user.role === 'customer' && existing.booking.user.toString() !== req.user._id.toString()) {
    throw new ApiError(403, 'Forbidden');
  }

  const show = await Show.findById(existing.show);
  const seat = await Seat.findById(req.body.seat_id);
  if (!seat) throw new ApiError(400, 'Seat does not exist');
  if (seat.screen.toString() !== show.screen.toString()) {
    throw new ApiError(400, 'Seat does not belong to the show screen');
  }

  existing.seat = seat._id;
  await existing.save();
  return sendSuccess(res, 200, existing);
}

async function deleteBookedSeat(req, res) {
  const existing = await BookedSeat.findById(req.params.id).populate('booking');
  if (!existing) throw new ApiError(404, 'Booked seat not found');
  if (req.user.role === 'customer' && existing.booking.user.toString() !== req.user._id.toString()) {
    throw new ApiError(403, 'Forbidden');
  }

  const show = await Show.findById(existing.show);
  await existing.deleteOne();
  await recalculateBookingTotal(existing.booking._id, show.price);
  return sendNoContent(res);
}

module.exports = { createBookedSeat, getBookedSeats, getBookedSeatById, updateBookedSeat, deleteBookedSeat };
