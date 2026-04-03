const express = require('express');
const router = express.Router();
const { signup, login } = require('../controllers/authController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

// Public route to register users
router.post('/signup', signup);

// Public route to login
router.post('/login', login);

// Example of a protected route using protect and authorizeRoles middleware
router.get(
  '/admin-only',
  protect,
  authorizeRoles('Admin'),
  (req, res) => {
    res.status(200).json({ message: 'Welcome Admin!', user: req.user });
  }
);

module.exports = router;
