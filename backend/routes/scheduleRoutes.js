const express = require('express');
const router = express.Router();
const {
  getMySchedule,
  updateMySchedule
} = require('../controllers/scheduleController');

router.route('/me').get(getMySchedule).put(updateMySchedule);

module.exports = router;
