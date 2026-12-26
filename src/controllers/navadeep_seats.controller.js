const Seat = require('../models/navadeep_Seat');
const Screen = require('../models/jashwanth_Screen');
const BookedSeat = require('../models/shobhana_BookedSeat');
const ApiError = require('../utils/ApiError');
const { sendSuccess, sendNoContent } = require('../utils/response');

async function createSeat(req, res) {
  const { screen_id, row_label, seat_number, seat_type = 'standard' } = req.body;
  const screen = await Screen.findById(screen_id);
  if (!screen) throw new ApiError(404, 'Screen not found');

  const seat = await Seat.create({
    screen: screen._id,
    row_label: row_label.trim().toUpperCase(),
    seat_number,
    seat_type,
  });
  return sendSuccess(res, 201, seat);
}

async function getSeats(req, res) {
  const seats = await Seat.find().sort({ screen: 1, row_label: 1, seat_number: 1 });
  return sendSuccess(res, 200, seats);
}

async function getSeatById(req, res) {
  const seat = await Seat.findById(req.params.id);
  if (!seat) throw new ApiError(404, 'Seat not found');
  return sendSuccess(res, 200, seat);
}

async function updateSeat(req, res) {
  const updates = { ...req.body };
  if (updates.screen_id) {
    updates.screen = updates.screen_id;
    delete updates.screen_id;
  }
  const seat = await Seat.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true,
  });
  if (!seat) throw new ApiError(404, 'Seat not found');
  return sendSuccess(res, 200, seat);
}

async function deleteSeat(req, res) {
  const seat = await Seat.findById(req.params.id);
  if (!seat) throw new ApiError(404, 'Seat not found');

  const inUse = await BookedSeat.exists({ seat: seat._id });
  if (inUse) {
    throw new ApiError(409, 'Cannot delete seat because bookings depend on it');
  }

  await seat.deleteOne();
  return sendNoContent(res);
}

module.exports = { createSeat, getSeats, getSeatById, updateSeat, deleteSeat };
