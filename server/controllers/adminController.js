const Movie = require('../models/Movie');
const Show = require('../models/Show');
const Seat = require('../models/Seat');

// @desc    Create a new movie
// @route   POST /api/admin/movies
// @access  Private/Admin
const createMovie = async (req, res) => {
  try {
    const { title, description, language, genre, duration, posterUrl, releaseDate } = req.body;

    const movie = new Movie({
      title,
      description,
      language,
      genre,
      duration,
      posterUrl,
      releaseDate
    });

    const createdMovie = await movie.save();
    res.status(201).json(createdMovie);
  } catch (error) {
    res.status(400).json({ message: 'Failed to create movie', error: error.message });
  }
};

// @desc    Get all movies (Admin view)
// @route   GET /api/admin/movies
// @access  Private/Admin
const getAdminMovies = async (req, res) => {
  try {
    const movies = await Movie.find({});
    res.json(movies);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Create a show and generate 30 seats
// @route   POST /api/admin/shows
// @access  Private/Admin
const createShow = async (req, res) => {
  try {
    const { movieId, date, time, screen } = req.body;

    const movieExists = await Movie.findById(movieId);
    if (!movieExists) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    const show = new Show({
      movie: movieId,
      date,
      time,
      screen
    });

    const createdShow = await show.save();

    // Critical Logic: Generate exactly 30 seats with proper pricing
    const seatsToCreate = [];
    for (let i = 1; i <= 30; i++) {
      let price = 150; // Standard 1-10
      if (i >= 11 && i <= 20) price = 180; // Premium 11-20
      if (i >= 21 && i <= 30) price = 200; // VIP 21-30

      seatsToCreate.push({
        show: createdShow._id,
        seatNumber: i,
        price: price,
        status: 'available'
      });
    }

    await Seat.insertMany(seatsToCreate);

    res.status(201).json({
      message: 'Show and 30 seats created successfully',
      show: createdShow
    });
  } catch (error) {
    res.status(400).json({ message: 'Failed to create show', error: error.message });
  }
};

// @desc    Get all shows for admin
// @route   GET /api/admin/shows
// @access  Private/Admin
const getAdminShows = async (req, res) => {
  try {
    const shows = await Show.find({}).populate('movie', 'title');
    res.json(shows);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = { createMovie, getAdminMovies, createShow, getAdminShows };
