// Occupancy CSV report using Mongoose query cursor + object-mode Transform + pipeline
const fs = require('fs/promises');
const path = require('path');
const { Transform } = require('stream');
const { pipeline } = require('node:stream/promises');
const Show = require('../models/sachin_Show');
const Seat = require('../models/navadeep_Seat');
const BookedSeat = require('../models/shobhana_BookedSeat');

const logsDir = path.join(__dirname, '..', '..', 'logs');
const rejectsLogPath = path.join(logsDir, 'report-rejects.log');

function logRejectAsync(line) {
  fs.mkdir(logsDir, { recursive: true })
    .then(() => fs.appendFile(rejectsLogPath, line, 'utf8'))
    .catch((e) => console.error('Failed to write report-rejects.log:', e.message));
}

function csvEscape(val) {
  const str = String(val === null || val === undefined ? '' : val);
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function createOccupancyTransform() {
  let headerSent = false;

  return new Transform({
    objectMode: true,
    async transform(show, encoding, callback) {
      try {
        if (!headerSent) {
          this.push('showId,movie,screen,time,bookedSeats,totalSeats,occupancyPercent\n');
          headerSent = true;
        }

        const [totalSeats, bookedSeats] = await Promise.all([
          Seat.countDocuments({ screen: show.screen._id }),
          BookedSeat.countDocuments({ show: show._id }),
        ]);

        if (bookedSeats > totalSeats) {
          logRejectAsync(
            `[${new Date().toISOString()}] Bad show ${show._id}: bookedSeats (${bookedSeats}) > totalSeats (${totalSeats})\n`
          );
        }

        const pct = totalSeats > 0 ? Number(((bookedSeats / totalSeats) * 100).toFixed(2)) : 0;
        const row = [
          csvEscape(show._id),
          csvEscape(show.movie ? show.movie.title : 'Unknown'),
          csvEscape(show.screen ? show.screen.name : 'Unknown'),
          csvEscape(show.start_time),
          csvEscape(bookedSeats),
          csvEscape(totalSeats),
          csvEscape(pct),
        ].join(',') + '\n';

        callback(null, row);
      } catch (err) {
        callback(err);
      }
    },
    flush(callback) {
      if (!headerSent) {
        this.push('showId,movie,screen,time,bookedSeats,totalSeats,occupancyPercent\n');
      }
      callback();
    },
  });
}

async function streamOccupancyCsv(date, res) {
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="occupancy-${date}.csv"`);

  const cursor = Show.find({ start_time: new RegExp(`^${date}`) })
    .populate('movie', 'title')
    .populate('screen', 'name')
    .sort({ _id: 1 })
    .cursor();

  const transform = createOccupancyTransform();
  await pipeline(cursor, transform, res);
}

module.exports = { streamOccupancyCsv };
