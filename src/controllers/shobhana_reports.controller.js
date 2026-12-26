const { streamOccupancyCsv } = require('../services/shobhana_occupancyStream.service');

async function getOccupancyReport(req, res, next) {
  const { date } = req.validatedQuery;
  try {
    await streamOccupancyCsv(date, res);
  } catch (err) {
    if (res.headersSent) {
      console.error('Occupancy stream error after headers sent:', err.message);
      res.destroy(err);
      return;
    }
    next(err);
  }
}

module.exports = { getOccupancyReport };
