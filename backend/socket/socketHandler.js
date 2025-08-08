const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Ride = require('../models/Ride');
const logger = require('winston');

const socketHandler = (io, services) => {
  const { notificationService, locationService } = services;
  
  // Store active connections
  const activeConnections = new Map();
  const rideRooms = new Map();

  io.on('connection', (socket) => {
    logger.info(`User ${socket.userId} connected`);
    activeConnections.set(socket.userId, socket);

    // Join user to their personal room for notifications
    socket.join(`user_${socket.userId}`);

    // Handle joining a ride room for real-time updates
    socket.on('joinRide', async (rideId) => {
      try {
        const ride = await Ride.findById(rideId)
          .populate('driver', 'firstName lastName')
          .populate('passengers.user', 'firstName lastName');

        if (!ride) {
          socket.emit('error', { message: 'Ride not found' });
          return;
        }

        // Check if user is part of this ride
        const isDriver = ride.driver._id.toString() === socket.userId;
        const isPassenger = ride.passengers.some(p => 
          p.user._id.toString() === socket.userId && p.status === 'confirmed'
        );

        if (!isDriver && !isPassenger) {
          socket.emit('error', { message: 'Unauthorized to join this ride' });
          return;
        }

        socket.join(`ride_${rideId}`);
        
        if (!rideRooms.has(rideId)) {
          rideRooms.set(rideId, new Set());
        }
        rideRooms.get(rideId).add(socket.userId);

        socket.emit('rideJoined', { rideId, ride });
        logger.info(`User ${socket.userId} joined ride ${rideId}`);

      } catch (error) {
        logger.error('Error joining ride:', error);
        socket.emit('error', { message: 'Failed to join ride' });
      }
    });

    // Handle leaving a ride room
    socket.on('leaveRide', (rideId) => {
      socket.leave(`ride_${rideId}`);
      
      if (rideRooms.has(rideId)) {
        rideRooms.get(rideId).delete(socket.userId);
        if (rideRooms.get(rideId).size === 0) {
          rideRooms.delete(rideId);
        }
      }

      logger.info(`User ${socket.userId} left ride ${rideId}`);
    });

    // Handle real-time location updates
    socket.on('locationUpdate', async (locationData) => {
      try {
        const { latitude, longitude, rideId } = locationData;

        if (!latitude || !longitude || !rideId) {
          socket.emit('error', { message: 'Invalid location data' });
          return;
        }

        // Verify user is the driver of this ride
        const ride = await Ride.findById(rideId);
        if (!ride || ride.driver.toString() !== socket.userId) {
          socket.emit('error', { message: 'Unauthorized location update' });
          return;
        }

        // Update location in database and broadcast to ride participants
        await locationService.updateDriverLocation(rideId, {
          latitude,
          longitude,
          timestamp: new Date(),
        });

        // Broadcast location to all participants in the ride
        socket.to(`ride_${rideId}`).emit('locationUpdate', {
          rideId,
          location: { latitude, longitude },
          timestamp: new Date(),
        });

        logger.info(`Location updated for ride ${rideId}`);

      } catch (error) {
        logger.error('Error updating location:', error);
        socket.emit('error', { message: 'Failed to update location' });
      }
    });

    // Handle emergency alerts
    socket.on('emergencyAlert', async (alertData) => {
      try {
        const { rideId, message, location } = alertData;

        // Create emergency alert
        const alert = await notificationService.createEmergencyAlert({
          userId: socket.userId,
          rideId,
          message,
          location,
        });

        // Notify all participants in the ride
        if (rideId) {
          io.to(`ride_${rideId}`).emit('emergencyAlert', {
            alert,
            user: socket.user,
          });
        }

        // Notify emergency contacts
        await notificationService.notifyEmergencyContacts(socket.userId, alert);

        logger.warn(`Emergency alert from user ${socket.userId}: ${message}`);

      } catch (error) {
        logger.error('Error handling emergency alert:', error);
        socket.emit('error', { message: 'Failed to send emergency alert' });
      }
    });

    // Handle ride status updates
    socket.on('updateRideStatus', async (data) => {
      try {
        const { rideId, status } = data;

        const ride = await Ride.findById(rideId);
        if (!ride || ride.driver.toString() !== socket.userId) {
          socket.emit('error', { message: 'Unauthorized status update' });
          return;
        }

        ride.status = status;
        await ride.save();

        // Broadcast status update to all participants
        io.to(`ride_${rideId}`).emit('rideStatusUpdate', {
          rideId,
          status,
          timestamp: new Date(),
        });

        // Send notifications to passengers
        for (const passenger of ride.passengers) {
          if (passenger.status === 'confirmed') {
            await notificationService.sendNotification(
              passenger.user.toString(),
              {
                title: 'Ride Status Update',
                message: `Your ride status has been updated to: ${status}`,
                type: 'info',
                rideId,
              }
            );
          }
        }

        logger.info(`Ride ${rideId} status updated to ${status}`);

      } catch (error) {
        logger.error('Error updating ride status:', error);
        socket.emit('error', { message: 'Failed to update ride status' });
      }
    });

    // Handle chat messages (if implementing in-ride chat)
    socket.on('sendMessage', async (messageData) => {
      try {
        const { rideId, message } = messageData;

        const ride = await Ride.findById(rideId);
        if (!ride) {
          socket.emit('error', { message: 'Ride not found' });
          return;
        }

        // Check if user is part of this ride
        const isDriver = ride.driver.toString() === socket.userId;
        const isPassenger = ride.passengers.some(p => 
          p.user.toString() === socket.userId && p.status === 'confirmed'
        );

        if (!isDriver && !isPassenger) {
          socket.emit('error', { message: 'Unauthorized to send message' });
          return;
        }

        const chatMessage = {
          id: Date.now().toString(),
          userId: socket.userId,
          userName: `${socket.user.firstName} ${socket.user.lastName}`,
          message,
          timestamp: new Date(),
        };

        // Broadcast message to all participants in the ride
        io.to(`ride_${rideId}`).emit('newMessage', chatMessage);

        logger.info(`Message sent in ride ${rideId} by user ${socket.userId}`);

      } catch (error) {
        logger.error('Error sending message:', error);
        socket.emit('error', { message: 'Failed to send message' });
      }
    });

    // Handle typing indicators
    socket.on('typing', (data) => {
      const { rideId, isTyping } = data;
      socket.to(`ride_${rideId}`).emit('userTyping', {
        userId: socket.userId,
        userName: `${socket.user.firstName} ${socket.user.lastName}`,
        isTyping,
      });
    });

    // Handle disconnection
    socket.on('disconnect', (reason) => {
      logger.info(`User ${socket.userId} disconnected: ${reason}`);
      
      // Remove from active connections
      activeConnections.delete(socket.userId);
      
      // Remove from all ride rooms
      for (const [rideId, participants] of rideRooms.entries()) {
        if (participants.has(socket.userId)) {
          participants.delete(socket.userId);
          if (participants.size === 0) {
            rideRooms.delete(rideId);
          }
        }
      }
    });

    // Handle connection errors
    socket.on('error', (error) => {
      logger.error(`Socket error for user ${socket.userId}:`, error);
    });
  });

  // Utility function to send notification to specific user
  const sendNotificationToUser = (userId, notification) => {
    const userSocket = activeConnections.get(userId);
    if (userSocket) {
      userSocket.emit('notification', notification);
    }
  };

  // Utility function to broadcast to ride participants
  const broadcastToRide = (rideId, event, data) => {
    io.to(`ride_${rideId}`).emit(event, data);
  };

  return {
    sendNotificationToUser,
    broadcastToRide,
    getActiveConnections: () => activeConnections,
    getRideRooms: () => rideRooms,
  };
};

module.exports = socketHandler;
