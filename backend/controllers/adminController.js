const User = require('../models/User');
const Service = require('../models/Service');
const Booking = require('../models/Booking');

// @desc    Get all stats for admin dashboard
// @route   GET /api/admin/stats
// @access  Private/Admin
const getStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const serviceProviders = await User.countDocuments({ role: 'Technician' });
    const totalServices = await Service.countDocuments();
    const completedBookings = await Booking.countDocuments({ status: 'Completed' });

    // Top categories based on service count (placeholder for real popularity)
    const services = await Service.find({});
    const categoryCounts = services.reduce((acc, s) => {
      acc[s.category] = (acc[s.category] || 0) + 1;
      return acc;
    }, {});
    
    const topCategories = Object.entries(categoryCounts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    res.json({
      totalUsers,
      serviceProviders,
      totalServices,
      completedBookings,
      topCategories
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching stats', error: error.message });
  }
};

// @desc    Get all services for moderation
// @route   GET /api/admin/services
// @access  Private/Admin
const getModerationServices = async (req, res) => {
  try {
    const services = await Service.find({}).populate('provider', 'name email');
    res.json(services);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching moderation services', error: error.message });
  }
};

// @desc    Update service status (Approve/Reject)
// @route   PATCH /api/admin/services/:id/status
// @access  Private/Admin
const updateServiceStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!['Approved', 'Pending', 'Rejected'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const service = await Service.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).populate('provider', 'name email');

    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }

    res.json(service);
  } catch (error) {
    res.status(500).json({ message: 'Error updating status', error: error.message });
  }
};

module.exports = {
  getStats,
  getModerationServices,
  updateServiceStatus
};
