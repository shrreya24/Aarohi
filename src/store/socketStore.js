import { create } from 'zustand';
import io from 'socket.io-client';
import toast from 'react-hot-toast';

export const useSocketStore = create((set, get) => ({
  socket: null,
  isConnected: false,
  activeRide: null,
  notifications: [],

  initializeSocket: () => {
    const token = localStorage.getItem('token');
    if (!token) return;

    const socket = io(process.env.REACT_APP_API_URL || 'http://localhost:5000', {
      auth: { token },
      transports: ['websocket'],
    });

    socket.on('connect', () => {
      console.log('Socket connected');
      set({ isConnected: true });
    });

    socket.on('disconnect', () => {
      console.log('Socket disconnected');
      set({ isConnected: false });
    });

    // Real-time ride updates
    socket.on('rideUpdate', (rideData) => {
      set({ activeRide: rideData });
      toast.success('Ride status updated');
    });

    // Location updates for tracking
    socket.on('locationUpdate', (locationData) => {
      const { activeRide } = get();
      if (activeRide) {
        set({
          activeRide: {
            ...activeRide,
            currentLocation: locationData,
          },
        });
      }
    });

    // Emergency alerts
    socket.on('emergencyAlert', (alertData) => {
      toast.error('Emergency alert received!', {
        duration: 10000,
        style: {
          background: '#EF4444',
          color: 'white',
        },
      });
    });

    // New notifications
    socket.on('notification', (notification) => {
      set((state) => ({
        notifications: [notification, ...state.notifications],
      }));
      toast.info(notification.message);
    });

    set({ socket });
  },

  disconnectSocket: () => {
    const { socket } = get();
    if (socket) {
      socket.disconnect();
      set({ socket: null, isConnected: false });
    }
  },

  joinRide: (rideId) => {
    const { socket } = get();
    if (socket) {
      socket.emit('joinRide', rideId);
    }
  },

  leaveRide: (rideId) => {
    const { socket } = get();
    if (socket) {
      socket.emit('leaveRide', rideId);
    }
  },

  sendLocationUpdate: (location) => {
    const { socket } = get();
    if (socket) {
      socket.emit('locationUpdate', location);
    }
  },

  sendEmergencyAlert: (alertData) => {
    const { socket } = get();
    if (socket) {
      socket.emit('emergencyAlert', alertData);
    }
  },

  markNotificationAsRead: (notificationId) => {
    set((state) => ({
      notifications: state.notifications.map((notif) =>
        notif.id === notificationId ? { ...notif, read: true } : notif
      ),
    }));
  },
}));
