const Booking = require('../models/Booking');
const Service = require('../models/Service');

// @desc    Get provider bookings
// @route   GET /api/bookings/me
// @access  Private
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ provider: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// @desc    Create a booking (user books a service)
// @route   POST /api/bookings
// @access  Public
const createBooking = async (req, res) => {
  try {
    const { serviceId, customerName, customerAddress, bookingDate } = req.body;

    const service = await Service.findById(serviceId);
    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }

    const date = bookingDate
      ? new Date(bookingDate).toLocaleString('en-IN', {
          weekday: 'long', year: 'numeric', month: 'long',
          day: 'numeric', hour: '2-digit', minute: '2-digit'
        })
      : new Date().toLocaleString('en-IN', {
          weekday: 'long', year: 'numeric', month: 'long',
          day: 'numeric', hour: '2-digit', minute: '2-digit'
        });

    const booking = await Booking.create({
      provider: service.provider,
      serviceName: service.name,
      customerName,
      customerAddress: customerAddress || '',
      date,
      status: 'Pending'
    });

    res.status(201).json({ message: 'Booking created successfully!', booking });
  } catch (error) {
    res.status(500).json({ message: 'Failed to create booking', error: error.message });
  }
};

// @desc    Update booking status (Pending → Confirmed → Completed / Cancelled)
// @route   PUT /api/bookings/:id/status
// @access  Private (provider)
const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    if (booking.provider.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this booking' });
    }

    booking.status = status;

    if (status === 'Completed') {
      const service = await Service.findOne({ name: booking.serviceName });
      if (service) booking.servicePrice = service.price;
      booking.technicianLocation = {
        ...booking.technicianLocation,
        isSharing: false
      };
    }

    if (status === 'Cancelled') {
      booking.technicianLocation = {
        ...booking.technicianLocation,
        isSharing: false
      };
    }

    await booking.save();
    res.status(200).json(booking);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update booking status', error: error.message });
  }
};

// @desc    Submit a review for a completed booking (by customer)
// @route   PUT /api/bookings/:id/review
// @access  Public
const submitReview = async (req, res) => {
  try {
    const { rating, review } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    if (booking.status !== 'Completed') {
      return res.status(400).json({ message: 'Can only review completed bookings' });
    }

    booking.rating = rating;
    booking.review = review;
    await booking.save();

    res.status(200).json(booking);
  } catch (error) {
    res.status(500).json({ message: 'Failed to submit review', error: error.message });
  }
};

// @desc    Get bookings for a customer by name
// @route   GET /api/bookings/customer?name=xyz
// @access  Public
const getCustomerBookings = async (req, res) => {
  try {
    const { name } = req.query;
    if (!name) return res.status(400).json({ message: 'Name is required' });
    const bookings = await Booking.find({ customerName: { $regex: new RegExp(`^${name}$`, 'i') } }).sort({ createdAt: -1 });
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// @desc    Update technician live location
// @route   PUT /api/bookings/:id/location
// @access  Private
const updateTechnicianLocation = async (req, res) => {
  try {
    const { latitude, longitude, isSharing } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    if (booking.provider.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this booking' });
    }
    if (booking.status !== 'Confirmed') {
      return res.status(400).json({ message: 'Live tracking is available only for confirmed bookings' });
    }

    if (isSharing === false) {
      booking.technicianLocation = {
        ...booking.technicianLocation,
        isSharing: false,
        updatedAt: new Date()
      };
      await booking.save();
      return res.status(200).json(booking);
    }

    if (typeof latitude !== 'number' || typeof longitude !== 'number') {
      return res.status(400).json({ message: 'Latitude and longitude must be numbers' });
    }

    booking.technicianLocation = {
      latitude,
      longitude,
      updatedAt: new Date(),
      isSharing: true
    };

    await booking.save();
    res.status(200).json(booking);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update technician location', error: error.message });
  }
};

module.exports = {
  getMyBookings,
  createBooking,
  updateBookingStatus,
  submitReview,
  getCustomerBookings,
  updateTechnicianLocation
};
