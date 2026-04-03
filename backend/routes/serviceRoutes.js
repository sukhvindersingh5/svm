const express = require('express');
const router = express.Router();
const {
  getMyServices,
  getAllServices,
  getServiceById,
  createService,
  updateService,
  deleteService
} = require('../controllers/serviceController');
const { protect } = require('../middleware/authMiddleware');

// Public - anyone can browse all services
router.route('/').get(getAllServices).post(protect, createService);

// Protected - provider gets only their own services
router.route('/me').get(protect, getMyServices);

// Public read, protected write
router.route('/:id').get(getServiceById).put(protect, updateService).delete(protect, deleteService);

module.exports = router;
