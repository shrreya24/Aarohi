const Notification = require('../models/Notification');
const User = require('../models/User');
const EmergencyAlert = require('../models/EmergencyAlert');
const nodemailer = require('nodemailer');
const twilio = require('twilio');
const admin = require('firebase-admin');
const logger = require('winston');

class NotificationService {
  constructor(io) {
    this.io = io;
    this.initializeServices();
  }

  initializeServices() {
    // Initialize email service
    this.emailTransporter = nodemailer.createTransporter({
      host: process.env.EMAIL_HOST,
      port: process.env.EMAIL_PORT,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Initialize SMS service
    if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN) {
      this.twilioClient = twilio(
        process.env.TWILIO_ACCOUNT_SID,
        process.env.TWILIO_AUTH_TOKEN
      );
    }

    // Initialize Firebase for push notifications
    if (process.env.FIREBASE_SERVICE_ACCOUNT) {
      const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
      });
    }
  }

  async sendNotification(userId, notificationData) {
    try {
      // Create notification in database
      const notification = new Notification({
        user: userId,
        title: notificationData.title,
        message: notificationData.message,
        type: notificationData.type || 'info',
        data: notificationData.data || {},
      });

      await notification.save();

      // Send real-time notification via socket
      this.io.to(`user_${userId}`).emit('notification', notification);

      // Send push notification if user has FCM token
      const user = await User.findById(userId);
      if (user && user.fcmToken) {
        await this.sendPushNotification(user.fcmToken, notificationData);
      }

      logger.info(`Notification sent to user ${userId}: ${notificationData.title}`);
      return notification;

    } catch (error) {
      logger.error('Error sending notification:', error);
      throw error;
    }
  }

  async sendPushNotification(fcmToken, notificationData) {
    try {
      if (!admin.apps.length) {
        logger.warn('Firebase not initialized, skipping push notification');
        return;
      }

      const message = {
        notification: {
          title: notificationData.title,
          body: notificationData.message,
        },
        data: {
          type: notificationData.type || 'info',
          ...(notificationData.data || {}),
        },
        token: fcmToken,
      };

      const response = await admin.messaging().send(message);
      logger.info(`Push notification sent successfully: ${response}`);

    } catch (error) {
      logger.error('Error sending push notification:', error);
      // Don't throw error to prevent notification failure
    }
  }

  async sendEmail(to, subject, html) {
    try {
      if (!this.emailTransporter) {
        logger.warn('Email service not configured');
        return;
      }

      const mailOptions = {
        from: `"SheRides" <${process.env.EMAIL_USER}>`,
        to,
        subject,
        html,
      };

      const result = await this.emailTransporter.sendMail(mailOptions);
      logger.info(`Email sent to ${to}: ${subject}`);
      return result;

    } catch (error) {
      logger.error('Error sending email:', error);
      throw error;
    }
  }

  async sendSMS(to, message) {
    try {
      if (!this.twilioClient) {
        logger.warn('SMS service not configured');
        return;
      }

      const result = await this.twilioClient.messages.create({
        body: message,
        from: process.env.TWILIO_PHONE_NUMBER,
        to,
      });

      logger.info(`SMS sent to ${to}: ${message}`);
      return result;

    } catch (error) {
      logger.error('Error sending SMS:', error);
      throw error;
    }
  }

  async createEmergencyAlert(alertData) {
    try {
      const alert = new EmergencyAlert({
        user: alertData.userId,
        ride: alertData.rideId,
        message: alertData.message,
        location: alertData.location,
        status: 'active',
      });

      await alert.save();

      // Send immediate notifications to emergency services
      await this.notifyEmergencyServices(alert);

      logger.warn(`Emergency alert created: ${alert._id}`);
      return alert;

    } catch (error) {
      logger.error('Error creating emergency alert:', error);
      throw error;
    }
  }

  async notifyEmergencyContacts(userId, alert) {
    try {
      const user = await User.findById(userId).populate('emergencyContacts');
      
      if (!user || !user.emergencyContacts.length) {
        logger.warn(`No emergency contacts found for user ${userId}`);
        return;
      }

      const alertMessage = `EMERGENCY ALERT: ${user.firstName} ${user.lastName} has sent an emergency alert from SheRides. Message: ${alert.message}. Please contact them immediately.`;

      // Send notifications to all emergency contacts
      for (const contact of user.emergencyContacts) {
        // Send SMS
        if (contact.phone) {
          await this.sendSMS(contact.phone, alertMessage);
        }

        // Send email if available
        if (contact.email) {
          await this.sendEmail(
            contact.email,
            'SheRides Emergency Alert',
            `
              <h2>Emergency Alert</h2>
              <p><strong>${user.firstName} ${user.lastName}</strong> has sent an emergency alert.</p>
              <p><strong>Message:</strong> ${alert.message}</p>
              <p><strong>Time:</strong> ${new Date().toLocaleString()}</p>
              ${alert.location ? `<p><strong>Location:</strong> ${alert.location.latitude}, ${alert.location.longitude}</p>` : ''}
              <p>Please contact them immediately at ${user.phone}</p>
            `
          );
        }
      }

      logger.info(`Emergency contacts notified for user ${userId}`);

    } catch (error) {
      logger.error('Error notifying emergency contacts:', error);
    }
  }

  async notifyEmergencyServices(alert) {
    try {
      // In a real implementation, this would integrate with local emergency services
      // For now, we'll send to a designated emergency response team

      const emergencyEmail = process.env.EMERGENCY_EMAIL;
      const emergencyPhone = process.env.EMERGENCY_PHONE;

      if (emergencyEmail) {
        await this.sendEmail(
          emergencyEmail,
          'SheRides Emergency Alert - Immediate Response Required',
          `
            <h2>EMERGENCY ALERT</h2>
            <p><strong>Alert ID:</strong> ${alert._id}</p>
            <p><strong>User ID:</strong> ${alert.user}</p>
            <p><strong>Ride ID:</strong> ${alert.ride}</p>
            <p><strong>Message:</strong> ${alert.message}</p>
            <p><strong>Time:</strong> ${alert.createdAt}</p>
            ${alert.location ? `<p><strong>Location:</strong> ${alert.location.latitude}, ${alert.location.longitude}</p>` : ''}
            <p>Please respond immediately.</p>
          `
        );
      }

      if (emergencyPhone) {
        await this.sendSMS(
          emergencyPhone,
          `EMERGENCY ALERT: SheRides user needs immediate assistance. Alert ID: ${alert._id}. Check email for details.`
        );
      }

    } catch (error) {
      logger.error('Error notifying emergency services:', error);
    }
  }

  async sendRideNotification(rideId, notificationType, data) {
    try {
      const Ride = require('../models/Ride');
      const ride = await Ride.findById(rideId)
        .populate('driver', 'firstName lastName email phone fcmToken')
        .populate('passengers.user', 'firstName lastName email phone fcmToken');

      if (!ride) {
        throw new Error('Ride not found');
      }

      let recipients = [];
      let notificationData = {};

      switch (notificationType) {
        case 'ride_booked':
          recipients = [ride.driver];
          notificationData = {
            title: 'New Ride Booking',
            message: `${data.passengerName} has booked your ride`,
            type: 'info',
            data: { rideId, type: 'ride_booked' },
          };
          break;

        case 'ride_cancelled':
          recipients = ride.passengers
            .filter(p => p.status === 'confirmed')
            .map(p => p.user);
          notificationData = {
            title: 'Ride Cancelled',
            message: 'Your booked ride has been cancelled',
            type: 'warning',
            data: { rideId, type: 'ride_cancelled' },
          };
          break;

        case 'ride_starting':
          recipients = ride.passengers
            .filter(p => p.status === 'confirmed')
            .map(p => p.user);
          notificationData = {
            title: 'Ride Starting Soon',
            message: 'Your ride will start in 15 minutes',
            type: 'info',
            data: { rideId, type: 'ride_starting' },
          };
          break;

        case 'driver_arrived':
          recipients = ride.passengers
            .filter(p => p.status === 'confirmed')
            .map(p => p.user);
          notificationData = {
            title: 'Driver Arrived',
            message: 'Your driver has arrived at the pickup location',
            type: 'success',
            data: { rideId, type: 'driver_arrived' },
          };
          break;

        default:
          logger.warn(`Unknown notification type: ${notificationType}`);
          return;
      }

      // Send notifications to all recipients
      for (const recipient of recipients) {
        await this.sendNotification(recipient._id, notificationData);
      }

      logger.info(`Ride notification sent: ${notificationType} for ride ${rideId}`);

    } catch (error) {
      logger.error('Error sending ride notification:', error);
      throw error;
    }
  }

  async sendBulkNotification(userIds, notificationData) {
    try {
      const notifications = userIds.map(userId => ({
        user: userId,
        title: notificationData.title,
        message: notificationData.message,
        type: notificationData.type || 'info',
        data: notificationData.data || {},
      }));

      await Notification.insertMany(notifications);

      // Send real-time notifications
      for (const userId of userIds) {
        this.io.to(`user_${userId}`).emit('notification', {
          title: notificationData.title,
          message: notificationData.message,
          type: notificationData.type || 'info',
        });
      }

      logger.info(`Bulk notification sent to ${userIds.length} users`);

    } catch (error) {
      logger.error('Error sending bulk notification:', error);
      throw error;
    }
  }
}

module.exports = NotificationService;
