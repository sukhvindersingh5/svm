const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Service = require('./models/Service');
const connectDB = require('./config/db');

dotenv.config();

const seedServices = async () => {
  try {
    await connectDB();
    await Service.deleteMany(); // Clear existing services

    const dummyProviderId = new mongoose.Types.ObjectId('6601a2b3c4d5e6f7a8b9c0d1');

    const services = [
      {
        provider: dummyProviderId,
        name: 'Pro Tutoring Academy',
        category: 'Tutoring',
        price: 500.00,
        availability: 'Available',
        location: 'Bhubaneswar',
        imageUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=300&h=150',
        status: 'Approved'
      },
      {
        provider: dummyProviderId,
        name: 'Elite Appliance Repair',
        category: 'Appliance Repair',
        price: 750.00,
        availability: 'Available',
        location: 'Cuttack',
        imageUrl: 'https://images.unsplash.com/photo-1581092921461-7d6550775531?auto=format&fit=crop&q=80&w=300&h=150',
        status: 'Approved'
      }
    ];

    await Service.insertMany(services);
    console.log('Services seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding services:', error);
    process.exit(1);
  }
};

seedServices();
