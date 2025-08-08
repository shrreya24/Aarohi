import axios from 'axios'
import toast from 'react-hot-toast'

const API_BASE_URL = 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || 'Something went wrong!'
    toast.error(message)
    return Promise.reject(error)
  }
)

// Users API
export const usersAPI = {
  getAll: () => api.get('/users'),
  getById: (id) => api.get(`/users/${id}`),
  create: (userData) => api.post('/users', userData),
  update: (id, userData) => api.put(`/users/${id}`, userData),
  delete: (id) => api.delete(`/users/${id}`),
}

// Rides API
export const ridesAPI = {
  getAll: () => api.get('/rides'),
  getById: (id) => api.get(`/rides/${id}`),
  create: (rideData) => api.post('/rides', rideData),
  update: (id, rideData) => api.put(`/rides/${id}`, rideData),
  delete: (id) => api.delete(`/rides/${id}`),
  search: (params) => api.get('/rides/search', { params }),
}

export default api
