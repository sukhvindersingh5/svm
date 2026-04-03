const express = require('express');
const router = express.Router();
const {
  getMyServices,
  createService,
  updateService,
  deleteService
} = require('../controllers/serviceController');

// For now, no authentication middleware is applied so you can test easily from frontend.
// Later, wrap these with protect middleware.

router.route('/me').get(getMyServices);
router.route('/').post(createService);
router.route('/:id').put(updateService).delete(deleteService);

module.exports = router;
