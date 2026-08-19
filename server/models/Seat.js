const mongoose = require('mongoose');

const seatSchema = new mongoose.Schema({
  show: { type: mongoose.Schema.Types.ObjectId, ref: 'Show', required: true },
  seatNumber: { type: Number, required: true, min: 1, max: 30 },
  status: { type: String, enum: ['available', 'locked', 'booked'], default: 'available' },
  price: { type: Number, required: true },
  lockedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  lockedUntil: { type: Date, default: null }
}, { timestamps: true });

const Seat = mongoose.model('Seat', seatSchema);
module.exports = Seat;
