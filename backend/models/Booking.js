const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  provider: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  serviceName: {
    type: String,
    required: true
  },
  customerName: {
    type: String,
    required: true
  },
  date: {
    type: String, // String representation e.g. "Wednesday, November 12, 2025 at 10:00 AM" for layout purposes
    required: true
  },
  status: {
    type: String,
    enum: ['Completed', 'Pending', 'Cancelled'],
    default: 'Completed'
  },
  rating: {
    type: Number,
    min: 1,
    max: 5,
    required: false
  },
  review: {
    type: String,
    required: false
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Booking', bookingSchema);
