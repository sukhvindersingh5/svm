const Booking = require('../models/Booking');

// @desc    Get provider bookings
// @route   GET /api/bookings/me
// @access  Private
const getMyBookings = async (req, res) => {
  try {
    const providerId = req.user ? req.user._id : '6601a2b3c4d5e6f7a8b9c0d1';
    
    // Sort by createdAt desc to show newest first
    const bookings = await Booking.find({ provider: providerId }).sort({ createdAt: -1 });
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

module.exports = {
  getMyBookings
};
