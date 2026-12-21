const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    duration_min: { type: Number, required: true, min: 1 },
    genre: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Movie', movieSchema);
