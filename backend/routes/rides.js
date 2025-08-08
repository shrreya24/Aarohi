const express = require('express');
const { body, validationResult } = require('express-validator');
const Ride = require('../models/Ride');
const User = require('../models/User');

const router = express.Router();

// GET /api/rides - Get all rides
router.get('/', async (req, res) => {
  try {
    const rides = await Ride.find()
      .populate('driver', 'firstName lastName email phone rating')
      .populate('passengers.user', 'firstName lastName email')
      .sort({ createdAt: -1 });
    
    res.json(rides);
  } catch (error) {
    console.error('Error fetching rides:', error);
    res.status(500).json({ message: 'Error fetching rides' });
  }
});

// GET /api/rides/search - Search rides
router.get('/search', async (req, res) => {
  try {
    const { from, to, date, seats } = req.query;
    let query = {};

    if (from) {
      query.from = new RegExp(from, 'i');
    }
    if (to) {
      query.to = new RegExp(to, 'i');
    }
    if (date) {
      const searchDate = new Date(date);
      const nextDay = new Date(searchDate);
      nextDay.setDate(nextDay.getDate() + 1);
      query.departureTime = {
        $gte: searchDate,
        $lt: nextDay
      };
    }
    if (seats) {
      query.availableSeats = { $gte: parseInt(seats) };
    }

    query.status = 'active';

    const rides = await Ride.find(query)
      .populate('driver', 'firstName lastName email phone rating')
      .sort({ departureTime: 1 });
    
    res.json(rides);
  } catch (error) {
    console.error('Error searching rides:', error);
    res.status(500).json({ message: 'Error searching rides' });
  }
});

// GET /api/rides/:id - Get ride by ID
router.get('/:id', async (req, res) => {
  try {
    const ride = await Ride.findById(req.params.id)
      .populate('driver', 'firstName lastName email phone rating')
      .populate('passengers.user', 'firstName lastName email phone');
    
    if (!ride) {
      return res.status(404).json({ message: 'Ride not found' });
    }
    
    res.json(ride);
  } catch (error) {
    console.error('Error fetching ride:', error);
    res.status(500).json({ message: 'Error fetching ride' });
  }
});

// POST /api/rides - Create new ride
router.post('/', [
  body('driver').isMongoId().withMessage('Valid driver ID is required'),
  body('from').trim().isLength({ min: 1 }).withMessage('Departure location is required'),
  body('to').trim().isLength({ min: 1 }).withMessage('Destination is required'),
  body('departureTime').isISO8601().withMessage('Valid departure time is required'),
  body('availableSeats').isInt({ min: 1, max: 8 }).withMessage('Available seats must be between 1 and 8'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number')
], async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        message: 'Validation failed', 
        errors: errors.array() 
      });
    }

    const { driver, from, to, departureTime, availableSeats, price, status, notes } = req.body;

    // Check if driver exists
    const driverUser = await User.findById(driver);
    if (!driverUser) {
      return res.status(400).json({ message: 'Driver not found' });
    }

    // Create new ride
    const ride = new Ride({
      driver,
      from,
      to,
      departureTime,
      availableSeats,
      price,
      status: status || 'active',
      notes
    });

    await ride.save();

    // Populate driver info
    await ride.populate('driver', 'firstName lastName email phone rating');

    res.status(201).json({
      message: 'Ride created successfully',
      ride
    });

  } catch (error) {
    console.error('Error creating ride:', error);
    res.status(500).json({ message: 'Error creating ride' });
  }
});

// PUT /api/rides/:id - Update ride
router.put('/:id', [
  body('from').optional().trim().isLength({ min: 1 }).withMessage('Departure location cannot be empty'),
  body('to').optional().trim().isLength({ min: 1 }).withMessage('Destination cannot be empty'),
  body('departureTime').optional().isISO8601().withMessage('Valid departure time is required'),
  body('availableSeats').optional().isInt({ min: 1, max: 8 }).withMessage('Available seats must be between 1 and 8'),
  body('price').optional().isFloat({ min: 0 }).withMessage('Price must be a positive number')
], async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        message: 'Validation failed', 
        errors: errors.array() 
      });
    }

    const ride = await Ride.findByIdAndUpdate(
      req.params.id,
      { ...req.body },
      { new: true, runValidators: true }
    ).populate('driver', 'firstName lastName email phone rating');

    if (!ride) {
      return res.status(404).json({ message: 'Ride not found' });
    }

    res.json({
      message: 'Ride updated successfully',
      ride
    });

  } catch (error) {
    console.error('Error updating ride:', error);
    res.status(500).json({ message: 'Error updating ride' });
  }
});

// DELETE /api/rides/:id - Delete ride
router.delete('/:id', async (req, res) => {
  try {
    const ride = await Ride.findByIdAndDelete(req.params.id);

    if (!ride) {
      return res.status(404).json({ message: 'Ride not found' });
    }

    res.json({ message: 'Ride deleted successfully' });

  } catch (error) {
    console.error('Error deleting ride:', error);
    res.status(500).json({ message: 'Error deleting ride' });
  }
});

// POST /api/rides/:id/book - Book a ride
router.post('/:id/book', [
  body('userId').isMongoId().withMessage('Valid user ID is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        message: 'Validation failed', 
        errors: errors.array() 
      });
    }

    const { userId } = req.body;
    const rideId = req.params.id;

    // Check if user exists
    const user = await User.findById(userId);
    if (!user) {
      return res.status(400).json({ message: 'User not found' });
    }

    // Check if ride exists and has available seats
    const ride = await Ride.findById(rideId);
    if (!ride) {
      return res.status(404).json({ message: 'Ride not found' });
    }

    if (ride.availableSeats <= 0) {
      return res.status(400).json({ message: 'No available seats' });
    }

    if (ride.status !== 'active') {
      return res.status(400).json({ message: 'Ride is not active' });
    }

    // Check if user is already booked
    const existingBooking = ride.passengers.find(p => p.user.toString() === userId);
    if (existingBooking) {
      return res.status(400).json({ message: 'User already booked this ride' });
    }

    // Add passenger and decrease available seats
    ride.passengers.push({
      user: userId,
      status: 'confirmed'
    });
    ride.availableSeats -= 1;

    await ride.save();
    await ride.populate('passengers.user', 'firstName lastName email');

    res.json({
      message: 'Ride booked successfully',
      ride
    });

  } catch (error) {
    console.error('Error booking ride:', error);
    res.status(500).json({ message: 'Error booking ride' });
  }
});

module.exports = router;
