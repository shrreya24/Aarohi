import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { authAPI } from '../services/api';
import toast from 'react-hot-toast';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      loading: true,

      initializeAuth: async () => {
        const token = localStorage.getItem('token');
        if (token) {
          try {
            const response = await authAPI.getProfile();
            set({
              user: response.data.user,
              token,
              isAuthenticated: true,
              loading: false,
            });
          } catch (error) {
            localStorage.removeItem('token');
            set({
              user: null,
              token: null,
              isAuthenticated: false,
              loading: false,
            });
          }
        } else {
          set({ loading: false });
        }
      },

      login: async (credentials) => {
        try {
          const response = await authAPI.login(credentials);
          const { token, user } = response.data;
          
          localStorage.setItem('token', token);
          set({
            user,
            token,
            isAuthenticated: true,
          });
          
          toast.success(`Welcome back, ${user.firstName}!`);
          return { success: true };
        } catch (error) {
          const message = error.response?.data?.message || 'Login failed';
          toast.error(message);
          return { success: false, error: message };
        }
      },

      signup: async (userData) => {
        try {
          const response = await authAPI.signup(userData);
          const { token, user } = response.data;
          
          localStorage.setItem('token', token);
          set({
            user,
            token,
            isAuthenticated: true,
          });
          
          toast.success(`Welcome to SheRides, ${user.firstName}!`);
          return { success: true };
        } catch (error) {
          const message = error.response?.data?.message || 'Signup failed';
          toast.error(message);
          return { success: false, error: message };
        }
      },

      logout: async () => {
        try {
          await authAPI.logout();
        } catch (error) {
          console.error('Logout error:', error);
        } finally {
          localStorage.removeItem('token');
          set({
            user: null,
            token: null,
            isAuthenticated: false,
          });
          toast.success('Logged out successfully');
        }
      },

      updateProfile: async (profileData) => {
        try {
          const response = await authAPI.updateProfile(profileData);
          set({ user: response.data.user });
          toast.success('Profile updated successfully');
          return { success: true };
        } catch (error) {
          const message = error.response?.data?.message || 'Profile update failed';
          toast.error(message);
          return { success: false, error: message };
        }
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
