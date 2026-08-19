const express = require('express');
const router = express.Router();
const { getSeatsByShow, lockSeats } = require('../controllers/seatController');
const { protect } = require('../middleware/authMiddleware');

router.route('/:showId').get(getSeatsByShow);
router.route('/lock').post(protect, lockSeats);

module.exports = router;
