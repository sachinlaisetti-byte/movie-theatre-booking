// Async ticket file generator using fs.promises (Mongoose Phase 2)
const fs = require('fs/promises');
const path = require('path');
const Booking = require('../models/preethoam_Booking');
const BookedSeat = require('../models/shobhana_BookedSeat');

const ticketsDir = path.join(__dirname, '..', '..', 'tickets');

function getTicketPath(bookingId) {
  const safeId = String(bookingId);
  if (!/^[a-fA-F0-9]{24}$/.test(safeId)) {
    throw new Error('Invalid booking id for ticket file');
  }
  return path.join(ticketsDir, `ticket-${safeId}.txt`);
}

async function writeTicketFile(bookingId) {
  const booking = await Booking.findById(bookingId)
    .populate('user', 'name email')
    .populate({
      path: 'show',
      populate: [
        { path: 'movie', select: 'title' },
        { path: 'screen', select: 'name format' },
      ],
    });
  if (!booking) return null;

  const bookedSeats = await BookedSeat.find({ booking: booking._id }).populate(
    'seat',
    'row_label seat_number'
  );
  const seats = bookedSeats
    .map((bs) => bs.seat)
    .filter(Boolean)
    .sort((a, b) => a.row_label.localeCompare(b.row_label) || a.seat_number - b.seat_number);

  const seatList = seats.length > 0
    ? seats.map((s) => `${s.row_label}${s.seat_number}`).join(', ')
    : 'NONE (CANCELLED)';

  const text = [
    '========================================',
    '       MOVIE THEATRE BOOKING TICKET     ',
    '========================================',
    `Booking ID : #${booking._id}`,
    `Status     : ${booking.status.toUpperCase()}`,
    `Customer   : ${booking.user.name} (${booking.user.email})`,
    `Movie      : ${booking.show.movie.title} (${booking.show.language})`,
    `Screen     : ${booking.show.screen.name} [${booking.show.screen.format}]`,
    `Show Time  : ${booking.show.start_time} IST`,
    `Seats      : ${seatList}`,
    `Total Paid : INR ${booking.total_amount}`,
    '========================================',
    '',
  ].join('\n');

  const filePath = getTicketPath(booking._id);
  await fs.mkdir(ticketsDir, { recursive: true });
  await fs.writeFile(filePath, text, 'utf8');
  return filePath;
}

async function ensureTicketFile(bookingId) {
  const filePath = getTicketPath(bookingId);
  try {
    await fs.access(filePath);
    return filePath;
  } catch {
    return writeTicketFile(bookingId);
  }
}

module.exports = { writeTicketFile, ensureTicketFile, getTicketPath };
