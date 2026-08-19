const express = require('express');
const router = express.Router();
const { createMovie, getAdminMovies, createShow, getAdminShows } = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/movies')
  .post(protect, admin, createMovie)
  .get(protect, admin, getAdminMovies);

router.route('/shows')
  .post(protect, admin, createShow)
  .get(protect, admin, getAdminShows);

module.exports = router;
