const express = require('express');
const router = express.Router();
const {
  getStats,
  getModerationServices,
  updateServiceStatus
} = require('../controllers/adminController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

// All routes here are protected and restricted to Admin
router.use(protect);
router.use(authorizeRoles('Admin'));

router.get('/stats', getStats);
router.get('/services', getModerationServices);
router.patch('/services/:id/status', updateServiceStatus);

module.exports = router;
