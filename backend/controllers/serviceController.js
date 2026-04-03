const Service = require('../models/Service');

// @desc    Get services for logged in provider
// @route   GET /api/services/me
// @access  Private
const getMyServices = async (req, res) => {
  try {
    // Note: To make this robust without auth fully implemented right now, 
    // we fetch all services or stub it. Usually it's `provider: req.user._id`
    // Assuming req.user is set by auth middleware
    const query = req.user ? { provider: req.user._id } : {};
    
    const services = await Service.find(query);
    res.status(200).json(services);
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
    
    // Provide a dummy provider ID if req.user is missing
    const providerId = req.user ? req.user._id : '6601a2b3c4d5e6f7a8b9c0d1';

    const service = await Service.create({
      provider: providerId,
      name,
      description,
      category,
      price,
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

    // Usually we check if service belongs to user:
    // if (service.provider.toString() !== req.user._id) return 401...

    const updatedService = await Service.findByIdAndUpdate(
      req.params.id,
      req.body,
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
  createService,
  updateService,
  deleteService
};
