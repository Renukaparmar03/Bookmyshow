const Seat = require('../models/Seat');

// @desc    Get seats for a show
// @route   GET /api/seats/:showId
// @access  Public
const getSeatsByShow = async (req, res) => {
  try {
    const seats = await Seat.find({ show: req.params.showId }).sort({ seatNumber: 1 });
    
    // Lazy evaluation: If a seat is locked but lock has expired, treat it as available
    const processedSeats = seats.map(seat => {
      if (seat.status === 'locked' && seat.lockedUntil && new Date() > seat.lockedUntil) {
        seat.status = 'available';
        seat.lockedBy = null;
        seat.lockedUntil = null;
      }
      return seat;
    });

    res.json(processedSeats);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Lock seats
// @route   POST /api/seats/lock
// @access  Private
const lockSeats = async (req, res) => {
  try {
    const { showId, seatIds } = req.body;
    const userId = req.user._id;

    // Check if any seat is already booked or locked by someone else
    const seats = await Seat.find({ _id: { $in: seatIds } });
    
    for (let seat of seats) {
      if (seat.status === 'booked') {
        return res.status(409).json({ message: `Seat ${seat.seatNumber} is already booked.` });
      }
      if (seat.status === 'locked' && seat.lockedUntil > new Date() && seat.lockedBy.toString() !== userId.toString()) {
        return res.status(409).json({ message: `Seat ${seat.seatNumber} is currently locked by another user.` });
      }
    }

    // Lock the seats for 2 minutes
    const lockExpiry = new Date(new Date().getTime() + 2 * 60000);
    
    await Seat.updateMany(
      { _id: { $in: seatIds } },
      { 
        $set: { 
          status: 'locked', 
          lockedBy: userId, 
          lockedUntil: lockExpiry 
        } 
      }
    );

    res.json({ message: 'Seats locked successfully', lockedUntil: lockExpiry });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

module.exports = { getSeatsByShow, lockSeats };
