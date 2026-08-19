const express = require('express');
const router = express.Router();
const { getShowsByMovie } = require('../controllers/showController');

router.route('/:movieId').get(getShowsByMovie);

module.exports = router;
