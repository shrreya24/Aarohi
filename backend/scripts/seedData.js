const mongoose = require('mongoose');
const User = require('../models/User');
const Ride = require('../models/Ride');
require('dotenv').config();

const seedData = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/sherides');
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Ride.deleteMany({});
    console.log('Cleared existing data');

    // Create sample users
    const users = await User.create([
      {
        firstName: 'Sarah',
        lastName: 'Johnson',
        email: 'sarah.johnson@example.com',
        phone: '+1234567890',
        password: 'password123',
        rating: 4.8
      },
      {
        firstName: 'Emily',
        lastName: 'Chen',
        email: 'emily.chen@example.com',
        phone: '+1234567891',
        password: 'password123',
        rating: 4.9
      },
      {
        firstName: 'Maria',
        lastName: 'Rodriguez',
        email: 'maria.rodriguez@example.com',
        phone: '+1234567892',
        password: 'password123',
        rating: 4.7
      },
      {
        firstName: 'Lisa',
        lastName: 'Wang',
        email: 'lisa.wang@example.com',
        phone: '+1234567893',
        password: 'password123',
        rating: 5.0
      },
      {
        firstName: 'Jessica',
        lastName: 'Brown',
        email: 'jessica.brown@example.com',
        phone: '+1234567894',
        password: 'password123',
        rating: 4.6
      }
    ]);

    console.log('Created sample users');

    // Create sample rides
    const rides = await Ride.create([
      {
        driver: users[0]._id,
        from: 'Downtown Plaza',
        to: 'Business District',
        departureTime: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours from now
        availableSeats: 3,
        price: 12.50,
        status: 'active',
        notes: 'Non-smoking car, music allowed'
      },
      {
        driver: users[1]._id,
        from: 'University Campus',
        to: 'Shopping Mall',
        departureTime: new Date(Date.now() + 4 * 60 * 60 * 1000), // 4 hours from now
        availableSeats: 2,
        price: 8.00,
        status: 'active',
        notes: 'Quiet ride preferred'
      },
      {
        driver: users[2]._id,
        from: 'Airport',
        to: 'City Center',
        departureTime: new Date(Date.now() + 6 * 60 * 60 * 1000), // 6 hours from now
        availableSeats: 1,
        price: 25.00,
        status: 'active',
        notes: 'Help with luggage available'
      },
      {
        driver: users[3]._id,
        from: 'Residential Area',
        to: 'Tech Park',
        departureTime: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago (completed)
        availableSeats: 0,
        price: 15.00,
        status: 'completed',
        passengers: [{
          user: users[4]._id,
          status: 'confirmed',
          bookedAt: new Date(Date.now() - 3 * 60 * 60 * 1000)
        }]
      }
    ]);

    console.log('Created sample rides');
    console.log('✅ Database seeded successfully!');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedData();
