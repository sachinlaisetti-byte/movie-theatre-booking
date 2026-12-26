const mongoose = require('mongoose');

const bookedSeatSchema = new mongoose.Schema(
  {
    booking: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking', required: true },
    show: { type: mongoose.Schema.Types.ObjectId, ref: 'Show', required: true },
    seat: { type: mongoose.Schema.Types.ObjectId, ref: 'Seat', required: true },
  },
  { timestamps: true }
);

// Enforces no double-booking at the database level
bookedSeatSchema.index({ show: 1, seat: 1 }, { unique: true });

module.exports = mongoose.model('BookedSeat', bookedSeatSchema);
