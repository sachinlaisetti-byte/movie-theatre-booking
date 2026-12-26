const mongoose = require('mongoose');

// Small owned ticket metadata is embedded inside Booking; show/user are referenced
const bookingSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    show: { type: mongoose.Schema.Types.ObjectId, ref: 'Show', required: true },
    status: { type: String, enum: ['confirmed', 'cancelled'], default: 'confirmed' },
    total_amount: { type: Number, required: true, min: 0 },
    ticketInfo: {
      fileName: { type: String, default: '' },
      generatedAt: { type: Date, default: null },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Booking', bookingSchema);
