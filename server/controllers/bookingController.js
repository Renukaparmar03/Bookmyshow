const Booking = require('../models/Booking');
const Seat = require('../models/Seat');
const Show = require('../models/Show');

// @desc    Create new booking
// @route   POST /api/book
// @access  Private
const createBooking = async (req, res) => {
  try {
    const { showId, seatIds } = req.body;
    const userId = req.user._id;

    // Validate that seats are locked by THIS user and not expired
    const seats = await Seat.find({ _id: { $in: seatIds } });
    
    let totalAmount = 0;
    
    for (let seat of seats) {
      if (seat.status !== 'locked' || seat.lockedBy.toString() !== userId.toString() || new Date() > seat.lockedUntil) {
        return res.status(400).json({ message: 'Seat lock expired or invalid. Please select seats again.' });
      }
      totalAmount += seat.price;
    }

    // Create booking
    const booking = new Booking({
      user: userId,
      show: showId,
      seats: seatIds,
      totalAmount
    });

    const createdBooking = await booking.save();

    // Mark seats as booked
    await Seat.updateMany(
      { _id: { $in: seatIds } },
      { 
        $set: { 
          status: 'booked',
          lockedUntil: null
        } 
      }
    );

    res.status(201).json(createdBooking);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get user bookings
// @route   GET /api/bookings/:userId
// @access  Private
const getUserBookings = async (req, res) => {
  try {
    // Ensure users can only get their own bookings (or admin)
    if (req.user._id.toString() !== req.params.userId && req.user.role !== 'admin') {
       return res.status(401).json({ message: 'Not authorized' });
    }

    const bookings = await Booking.find({ user: req.params.userId })
      .populate({
        path: 'show',
        populate: { path: 'movie', select: 'title posterUrl' }
      })
      .populate('seats', 'seatNumber price')
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = { createBooking, getUserBookings };
