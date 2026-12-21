const Screen = require('../models/Screen');
const Seat = require('../models/Seat');
const Show = require('../models/Show');
const ApiError = require('../utils/ApiError');
const { sendSuccess, sendNoContent } = require('../utils/response');

async function createScreen(req, res) {
  const screen = await Screen.create({
    name: req.body.name.trim(),
    format: req.body.format,
  });
  return sendSuccess(res, 201, screen);
}

async function getScreens(req, res) {
  const screens = await Screen.find().sort({ createdAt: 1 });
  return sendSuccess(res, 200, screens);
}

async function getScreenById(req, res) {
  const screen = await Screen.findById(req.params.id);
  if (!screen) throw new ApiError(404, 'Screen not found');
  return sendSuccess(res, 200, screen);
}

async function updateScreen(req, res) {
  const screen = await Screen.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!screen) throw new ApiError(404, 'Screen not found');
  return sendSuccess(res, 200, screen);
}

async function deleteScreen(req, res) {
  const screen = await Screen.findById(req.params.id);
  if (!screen) throw new ApiError(404, 'Screen not found');

  const [hasSeats, hasShows] = await Promise.all([
    Seat.exists({ screen: screen._id }),
    Show.exists({ screen: screen._id }),
  ]);
  if (hasSeats || hasShows) {
    throw new ApiError(409, 'Cannot delete screen because seats or shows depend on it');
  }

  await screen.deleteOne();
  return sendNoContent(res);
}

module.exports = { createScreen, getScreens, getScreenById, updateScreen, deleteScreen };
