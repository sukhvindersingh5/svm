const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const connectDB = require('./config/db');

dotenv.config();

const seedAdmin = async () => {
  try {
    await connectDB();

    const email = 'admin@srm.com';
    const password = 'admin123';

    // Check if admin already exists
    const adminExists = await User.findOne({ email });

    if (adminExists) {
      console.log('Admin user already exists!');
      process.exit(0);
    }

    // Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create the admin user
    await User.create({
      name: 'System Administrator',
      email,
      password: hashedPassword,
      role: 'Admin'
    });

    console.log('Admin user seeded successfully!');
    console.log('Email: ' + email);
    console.log('Password: ' + password);
    process.exit(0);
  } catch (error) {
    console.error('Error seeding admin:', error);
    process.exit(1);
  }
};

seedAdmin();
