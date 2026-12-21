const mongoose = require('mongoose');

const screenSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    format: { type: String, required: true, enum: ['2D', '3D', 'IMAX', '4DX'] },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Screen', screenSchema);
