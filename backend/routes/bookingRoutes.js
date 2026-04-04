const express = require('express');
const router = express.Router();
const {
  getMyBookings,
  createBooking,
  updateBookingStatus,
  submitReview,
  getCustomerBookings,
  updateTechnicianLocation
} = require('../controllers/bookingController');
const { protect } = require('../middleware/authMiddleware');

// Provider sees only their own bookings (protected)
router.route('/me').get(protect, getMyBookings);

// Customer looks up their own bookings by name (public - no auth)
router.route('/customer').get(getCustomerBookings);

// User creates a booking (public - user may not be logged in)
router.route('/').post(createBooking);

// Provider updates booking status (protected)
router.route('/:id/status').put(protect, updateBookingStatus);

// Provider updates live location (protected)
router.route('/:id/location').put(protect, updateTechnicianLocation);

// Customer submits a review after completion (public)
router.route('/:id/review').put(submitReview);

module.exports = router;
