const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  provider: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: [true, 'Please add a service name'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Please add a description']
  },
  category: {
    type: String,
    required: [true, 'Please add a category']
  },
  price: {
    type: Number,
    required: [true, 'Please add a price']
  },
  availability: {
    type: String,
    enum: ['Available', 'Unavailable', 'Busy'],
    default: 'Available'
  },
  location: {
    type: String,
    required: [true, 'Please add a location']
  },
  imageUrl: {
    type: String,
    default: 'https://via.placeholder.com/300x150?text=Service+Image'
  },
  status: {
    type: String,
    enum: ['Approved', 'Pending', 'Rejected'],
    default: 'Approved'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Service', serviceSchema);
