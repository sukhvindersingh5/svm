const express = require('express');
const router = express.Router();
const { getMyBookings } = require('../controllers/bookingController');

// For now, no authentication middleware is applied so you can test easily from frontend.
router.route('/me').get(getMyBookings);

module.exports = router;
