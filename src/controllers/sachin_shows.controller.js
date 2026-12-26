const Show = require('../models/sachin_Show');
const Movie = require('../models/karthik_Movie');
const Screen = require('../models/jashwanth_Screen');
const Seat = require('../models/navadeep_Seat');
const BookedSeat = require('../models/shobhana_BookedSeat');
const Booking = require('../models/preethoam_Booking');
const ApiError = require('../utils/ApiError');
const { sendSuccess, sendNoContent } = require('../utils/response');

function toMinutes(istStr) {
  return Math.floor(new Date(`${istStr}:00+05:30`).getTime() / 60000);
}

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

async function checkScreenOverlap(screenId, startTime, durationMin, excludeShowId = null) {
  const newStart = toMinutes(startTime);
  const newEnd = newStart + durationMin;

  const existingShows = await Show.find({ screen: screenId }).populate('movie', 'duration_min');
  for (const s of existingShows) {
    if (excludeShowId && s._id.toString() === excludeShowId.toString()) continue;
    const sStart = toMinutes(s.start_time);
    const sEnd = sStart + (s.movie ? s.movie.duration_min : 0);
    if (newStart < sEnd && newEnd > sStart) {
      throw new ApiError(409, 'Show overlaps with another show on the same screen');
    }
  }
}

async function createShow(req, res) {
  const { movie_id, screen_id, start_time, language, price } = req.body;

  const movie = await Movie.findById(movie_id);
  if (!movie) throw new ApiError(404, 'Movie not found');

  const screen = await Screen.findById(screen_id);
  if (!screen) throw new ApiError(404, 'Screen not found');

  await checkScreenOverlap(screen._id, start_time, movie.duration_min);

  const show = await Show.create({
    movie: movie._id,
    screen: screen._id,
    start_time,
    language: language.trim(),
    price,
  });
  return sendSuccess(res, 201, show);
}

async function getShows(req, res) {
  const q = req.validatedQuery || {};
  const { title, language, date, format, sortBy = 'time', order = 'asc', page = 1, limit = 10 } = q;

  const filter = {};
  if (language) {
    filter.language = new RegExp(`^${escapeRegex(language)}$`, 'i');
  }
  if (date) {
    filter.start_time = new RegExp(`^${escapeRegex(date)}`);
  }
  if (title) {
    const movies = await Movie.find({ title: new RegExp(escapeRegex(title), 'i') }).select('_id');
    filter.movie = { $in: movies.map((m) => m._id) };
  }
  if (format) {
    const screens = await Screen.find({ format }).select('_id');
    filter.screen = { $in: screens.map((s) => s._id) };
  }

  const sortField = sortBy === 'price' ? 'price' : 'start_time';
  const sortOrder = order === 'desc' ? -1 : 1;
  const skip = (page - 1) * limit;

  const [total, rows] = await Promise.all([
    Show.countDocuments(filter),
    Show.find(filter)
      .populate('movie', 'title duration_min genre')
      .populate('screen', 'name format')
      .sort({ [sortField]: sortOrder })
      .skip(skip)
      .limit(limit),
  ]);

  return sendSuccess(res, 200, rows, {
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit) || 1,
  });
}

async function getShowById(req, res) {
  const show = await Show.findById(req.params.id)
    .populate('movie', 'title duration_min genre')
    .populate('screen', 'name format');
  if (!show) throw new ApiError(404, 'Show not found');
  return sendSuccess(res, 200, show);
}

async function getShowSeatMap(req, res) {
  const show = await Show.findById(req.params.id);
  if (!show) throw new ApiError(404, 'Show not found');

  const [seats, booked] = await Promise.all([
    Seat.find({ screen: show.screen }).sort({ row_label: 1, seat_number: 1 }),
    BookedSeat.find({ show: show._id }).select('seat'),
  ]);

  const bookedSet = new Set(booked.map((b) => b.seat.toString()));
  const mapped = seats.map((s) => ({
    id: s._id,
    row_label: s.row_label,
    seat_number: s.seat_number,
    seat_type: s.seat_type,
    status: bookedSet.has(s._id.toString()) ? 'booked' : 'free',
  }));

  return sendSuccess(res, 200, { show_id: show._id, screen_id: show.screen, seats: mapped });
}

async function updateShow(req, res) {
  const existing = await Show.findById(req.params.id);
  if (!existing) throw new ApiError(404, 'Show not found');

  const movieId = req.body.movie_id || existing.movie;
  const screenId = req.body.screen_id || existing.screen;
  const startTime = req.body.start_time || existing.start_time;

  const movie = await Movie.findById(movieId);
  if (!movie) throw new ApiError(404, 'Movie not found');

  await checkScreenOverlap(screenId, startTime, movie.duration_min, existing._id);

  const updates = { ...req.body };
  if (updates.movie_id) {
    updates.movie = updates.movie_id;
    delete updates.movie_id;
  }
  if (updates.screen_id) {
    updates.screen = updates.screen_id;
    delete updates.screen_id;
  }

  const updated = await Show.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true,
  });
  return sendSuccess(res, 200, updated);
}

async function deleteShow(req, res) {
  const show = await Show.findById(req.params.id);
  if (!show) throw new ApiError(404, 'Show not found');

  const hasBooking = await Booking.exists({ show: show._id });
  if (hasBooking) {
    throw new ApiError(409, 'Cannot delete show because bookings depend on it');
  }

  await show.deleteOne();
  return sendNoContent(res);
}

module.exports = { createShow, getShows, getShowById, getShowSeatMap, updateShow, deleteShow };
