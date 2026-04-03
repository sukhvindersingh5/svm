const mongoose = require('mongoose');

const scheduleSchema = new mongoose.Schema({
  provider: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true // One schedule per provider
  },
  days: [{
    day: {
      type: String,
      enum: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      required: true
    },
    isAvailable: {
      type: Boolean,
      default: false
    },
    startTime: {
      type: String,
      default: '09:00'
    },
    endTime: {
      type: String,
      default: '17:00'
    }
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model('Schedule', scheduleSchema);
