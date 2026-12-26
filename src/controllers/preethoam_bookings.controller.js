const Booking = require('../models/preethoam_Booking');
const BookedSeat = require('../models/shobhana_BookedSeat');
const Show = require('../models/sachin_Show');
const Seat = require('../models/navadeep_Seat');
const { writeTicketFile, ensureTicketFile } = require('../services/preethoam_ticketFile.service');
const ApiError = require('../utils/ApiError');
const { sendSuccess, sendNoContent } = require('../utils/response');

function isPastShow(startTimeIst) {
  return new Date(`${startTimeIst}:00+05:30`).getTime() <= Date.now();
}

function ensureNoDuplicateSeats(seatIds) {
  if (new Set(seatIds).size !== seatIds.length) {
    throw new ApiError(400, 'Duplicate seat_ids are not allowed in a single booking');
  }
}

async function validateSeatsForShow(show, seatIds) {
  ensureNoDuplicateSeats(seatIds);
  const seats = await Seat.find({ _id: { $in: seatIds } });
  if (seats.length !== seatIds.length) {
    throw new ApiError(400, 'One or more seat_ids do not exist');
  }
  for (const seat of seats) {
    if (seat.screen.toString() !== show.screen.toString()) {
      throw new ApiError(400, `Seat ${seat._id} does not belong to the show's screen`);
    }
  }
  return seats;
}

async function createBooking(req, res) {
  const { show_id, seat_ids } = req.body;
  const show = await Show.findById(show_id);
  if (!show) throw new ApiError(404, 'Show not found');
  if (isPastShow(show.start_time)) {
    throw new ApiError(400, 'Cannot book seats for a past show');
  }

  await validateSeatsForShow(show, seat_ids);

  const totalAmount = Number((seat_ids.length * show.price).toFixed(2));
  const booking = await Booking.create({
    user: req.user._id,
    show: show._id,
    status: 'confirmed',
    total_amount: totalAmount,
    ticketInfo: { fileName: `ticket-${Date.now()}.txt`, generatedAt: new Date() },
  });

  const insertedIds = [];
  try {
    for (const seatId of seat_ids) {
      const bs = await BookedSeat.create({
        booking: booking._id,
        show: show._id,
        seat: seatId,
      });
      insertedIds.push(bs._id);
    }
  } catch (err) {
    // Roll back everything this request created (works on local MongoDB without transactions)
    if (insertedIds.length > 0) {
      await BookedSeat.deleteMany({ _id: { $in: insertedIds } });
    }
    await Booking.findByIdAndDelete(booking._id);
    if (err.code === 11000) {
      throw new ApiError(409, 'One or more selected seats are already booked for this show');
    }
    throw err;
  }

  try {
    const filePath = await writeTicketFile(booking._id);
    if (filePath) {
      booking.ticketInfo = { fileName: `ticket-${booking._id}.txt`, generatedAt: new Date() };
      await booking.save();
    }
  } catch (err) {
    console.error(`Ticket file write failed for booking ${booking._id}:`, err.message);
  }

  return sendSuccess(res, 201, booking);
}

async function getBookings(req, res) {
  const filter =
    req.user.role === 'admin' || req.user.role === 'theatre_manager'
      ? {}
      : { user: req.user._id };
  const rows = await Booking.find(filter).sort({ createdAt: -1 });
  return sendSuccess(res, 200, rows);
}

async function getBookingById(req, res) {
  const booking = await Booking.findById(req.params.id).populate({
    path: 'show',
    populate: [
      { path: 'movie', select: 'title duration_min genre' },
      { path: 'screen', select: 'name format' },
    ],
  });
  if (!booking) throw new ApiError(404, 'Booking not found');
  if (req.user.role === 'customer' && booking.user.toString() !== req.user._id.toString()) {
    throw new ApiError(403, 'Forbidden: you can only view your own bookings');
  }

  const bookedSeats = await BookedSeat.find({ booking: booking._id }).populate(
    'seat',
    'row_label seat_number seat_type'
  );
  const seats = bookedSeats.map((bs) => bs.seat);

  return sendSuccess(res, 200, { ...booking.toObject(), seats });
}

async function updateBooking(req, res) {
  const { seat_ids } = req.body;
  const existing = await Booking.findById(req.params.id);
  if (!existing) throw new ApiError(404, 'Booking not found');
  if (req.user.role === 'customer' && existing.user.toString() !== req.user._id.toString()) {
    throw new ApiError(403, 'Forbidden: you can only modify your own bookings');
  }
  if (existing.status === 'cancelled') {
    throw new ApiError(400, 'Cannot modify a cancelled booking');
  }

  const show = await Show.findById(existing.show);
  if (isPastShow(show.start_time)) {
    throw new ApiError(400, 'Cannot modify booking for a past show');
  }

  await validateSeatsForShow(show, seat_ids);

  const oldSeats = await BookedSeat.find({ booking: existing._id });
  const oldIds = oldSeats.map((s) => s._id);

  // Add new seats first; if any hits duplicate, roll back only the new ones
  const newIds = [];
  try {
    for (const seatId of seat_ids) {
      const bs = await BookedSeat.create({
        booking: existing._id,
        show: existing.show,
        seat: seatId,
      });
      newIds.push(bs._id);
    }
  } catch (err) {
    if (newIds.length > 0) {
      await BookedSeat.deleteMany({ _id: { $in: newIds } });
    }
    if (err.code === 11000) {
      throw new ApiError(409, 'One or more selected seats are already booked for this show');
    }
    throw err;
  }

  // Release old seats
  if (oldIds.length > 0) {
    await BookedSeat.deleteMany({ _id: { $in: oldIds } });
  }

  existing.total_amount = Number((seat_ids.length * show.price).toFixed(2));
  await existing.save();

  try {
    await writeTicketFile(existing._id);
  } catch (err) {
    console.error(`Ticket file update failed for booking ${existing._id}:`, err.message);
  }

  return sendSuccess(res, 200, existing);
}

async function cancelBooking(req, res) {
  const existing = await Booking.findById(req.params.id);
  if (!existing) throw new ApiError(404, 'Booking not found');
  if (req.user.role === 'customer' && existing.user.toString() !== req.user._id.toString()) {
    throw new ApiError(403, 'Forbidden: you can only cancel your own bookings');
  }

  existing.status = 'cancelled';
  await existing.save();
  await BookedSeat.deleteMany({ booking: existing._id });

  try {
    await writeTicketFile(existing._id);
  } catch (err) {
    console.error(`Ticket file cancel update failed for booking ${existing._id}:`, err.message);
  }

  return sendNoContent(res);
}

async function downloadTicket(req, res) {
  const booking = await Booking.findById(req.params.id);
  if (!booking) throw new ApiError(404, 'Booking not found');
  if (req.user.role === 'customer' && booking.user.toString() !== req.user._id.toString()) {
    throw new ApiError(403, 'Forbidden: you can only download your own ticket');
  }

  const filePath = await ensureTicketFile(booking._id);
  return res.download(filePath, `ticket-${booking._id}.txt`);
}

module.exports = {
  createBooking,
  getBookings,
  getBookingById,
  updateBooking,
  cancelBooking,
  downloadTicket,
};
