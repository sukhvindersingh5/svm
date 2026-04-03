const Schedule = require('../models/Schedule');

// @desc    Get provider schedule
// @route   GET /api/schedule/me
// @access  Private
const getMySchedule = async (req, res) => {
  try {
    const providerId = req.user ? req.user._id : '6601a2b3c4d5e6f7a8b9c0d1';
    
    let schedule = await Schedule.findOne({ provider: providerId });
    
    if (!schedule) {
      // Return a default schedule layout if none exists
      const defaultDays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map(day => ({
        day, isAvailable: false, startTime: '09:00', endTime: '17:00'
      }));
      return res.status(200).json({ days: defaultDays });
    }
    
    res.status(200).json(schedule);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// @desc    Update provider schedule
// @route   PUT /api/schedule/me
// @access  Private
const updateMySchedule = async (req, res) => {
  try {
    const providerId = req.user ? req.user._id : '6601a2b3c4d5e6f7a8b9c0d1';
    const { days } = req.body;

    let schedule = await Schedule.findOne({ provider: providerId });

    if (schedule) {
      // Update existing
      schedule.days = days;
      await schedule.save();
    } else {
      // Create new
      schedule = await Schedule.create({
        provider: providerId,
        days
      });
    }

    res.status(200).json(schedule);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update schedule', error: error.message });
  }
};

module.exports = {
  getMySchedule,
  updateMySchedule
};
