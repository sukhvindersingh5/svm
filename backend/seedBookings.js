const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Booking = require('./models/Booking');
const connectDB = require('./config/db');

dotenv.config();

const seedBookings = async () => {
  try {
    await connectDB();
    await Booking.deleteMany(); // Clear existing bookings

    const dummyProviderId = new mongoose.Types.ObjectId('6601a2b3c4d5e6f7a8b9c0d1');

    const bookings = [
      {
        provider: dummyProviderId,
        serviceName: 'Rakesh IT Solutions',
        customerName: 'Ronit Bhattacharjee',
        date: 'Wednesday, November 12, 2025 at 10:00 AM',
        status: 'Completed',
        rating: 4,
        review: '"Excellent"'
      },
      {
        provider: dummyProviderId,
        serviceName: 'Rakesh IT Solutions',
        customerName: 'Test User',
        date: 'Monday, November 17, 2025 at 9:00 AM',
        status: 'Completed',
        rating: 5,
        review: '"Excellent"'
      }
    ];

    await Booking.insertMany(bookings);
    console.log('Bookings seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding bookings:', error);
    process.exit(1);
  }
};

seedBookings();
