const Service = require('../models/Service');
const Booking = require('../models/Booking');

const normalizePrice = (value) => {
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return null;
  return Math.round(parsed);
};

// @desc    Get services for logged in provider
// @route   GET /api/services/me
// @access  Private
const getMyServices = async (req, res) => {
  try {
    const services = await Service.find({ provider: req.user._id });
    res.status(200).json(services);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

const getAllServices = async (req, res) => {
  try {
    // Only return services that have been approved by the admin
    const services = await Service.find({ status: 'Approved' }).populate('provider', 'name');

    const servicesWithRating = await Promise.all(services.map(async (service) => {
      const bookings = await Booking.find({
        serviceName: service.name,
        rating: { $exists: true, $ne: null }
      });
      const avgRating = bookings.length
        ? (bookings.reduce((acc, b) => acc + b.rating, 0) / bookings.length).toFixed(1)
        : null;
      return {
        ...service.toObject(),
        avgRating: avgRating ? parseFloat(avgRating) : null,
        reviewCount: bookings.length
      };
    }));

    res.status(200).json(servicesWithRating);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// @desc    Get single service by ID
// @route   GET /api/services/:id
// @access  Public
const getServiceById = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }
    res.status(200).json(service);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// @desc    Create a new service
// @route   POST /api/services
// @access  Private
const createService = async (req, res) => {
  try {
    const { name, description, category, price, availability, location, imageUrl } = req.body;
    const providerId = req.user._id;
    const normalizedPrice = normalizePrice(price);

    if (normalizedPrice === null || normalizedPrice < 0) {
      return res.status(400).json({ message: 'Price must be a valid whole number' });
    }

    const service = await Service.create({
      provider: providerId,
      name,
      description,
      category,
      price: normalizedPrice,
      availability,
      location,
      imageUrl
    });

    res.status(201).json(service);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create service', error: error.message });
  }
};

// @desc    Update service
// @route   PUT /api/services/:id
// @access  Private
const updateService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }

    const updatePayload = { ...req.body };
    if (updatePayload.price !== undefined) {
      const normalizedPrice = normalizePrice(updatePayload.price);
      if (normalizedPrice === null || normalizedPrice < 0) {
        return res.status(400).json({ message: 'Price must be a valid whole number' });
      }
      updatePayload.price = normalizedPrice;
    }

    const updatedService = await Service.findByIdAndUpdate(
      req.params.id,
      updatePayload,
      { new: true, runValidators: true }
    );
    res.status(200).json(updatedService);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update service', error: error.message });
  }
};

// @desc    Delete service
// @route   DELETE /api/services/:id
// @access  Private
const deleteService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }
    await service.deleteOne();
    res.status(200).json({ id: req.params.id, message: 'Service deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete service', error: error.message });
  }
};

module.exports = {
  getMyServices,
  getAllServices,
  getServiceById,
  createService,
  updateService,
  deleteService
};
