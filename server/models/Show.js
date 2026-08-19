const mongoose = require('mongoose');

const showSchema = new mongoose.Schema({
  movie: { type: mongoose.Schema.Types.ObjectId, ref: 'Movie', required: true },
  date: { type: String, required: true }, // YYYY-MM-DD
  time: { type: String, required: true }, // HH:mm
  screen: { type: String, required: true }
}, { timestamps: true });

const Show = mongoose.model('Show', showSchema);
module.exports = Show;
