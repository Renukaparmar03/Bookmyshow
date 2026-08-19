const Show = require('../models/Show');

// @desc    Fetch all shows for a specific movie
// @route   GET /api/shows/:movieId
// @access  Public
const getShowsByMovie = async (req, res) => {
  try {
    const shows = await Show.find({ movie: req.params.movieId }).sort({ date: 1, time: 1 });
    res.json(shows);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = { getShowsByMovie };
