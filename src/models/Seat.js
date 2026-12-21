const mongoose = require('mongoose');

const seatSchema = new mongoose.Schema(
  {
    screen: { type: mongoose.Schema.Types.ObjectId, ref: 'Screen', required: true },
    row_label: { type: String, required: true, uppercase: true, trim: true },
    seat_number: { type: Number, required: true, min: 1 },
    seat_type: { type: String, enum: ['standard', 'premium', 'vip'], default: 'standard' },
  },
  { timestamps: true }
);

seatSchema.index({ screen: 1, row_label: 1, seat_number: 1 }, { unique: true });

module.exports = mongoose.model('Seat', seatSchema);
