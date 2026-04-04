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
  customerAddress: {
    type: String,
    required: false,
    default: ''
  },
  date: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['Pending', 'Confirmed', 'Completed', 'Cancelled'],
    default: 'Pending'
  },
  servicePrice: {
    type: Number,
    default: 0,
    min: [0, 'Service price cannot be negative'],
    validate: {
      validator: Number.isInteger,
      message: 'Service price must be a whole number'
    }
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
  },
  technicianLocation: {
    latitude: Number,
    longitude: Number,
    updatedAt: Date,
    isSharing: {
      type: Boolean,
      default: false
    }
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Booking', bookingSchema);
