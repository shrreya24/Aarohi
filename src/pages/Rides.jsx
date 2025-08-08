import React, { useState, useEffect } from 'react'
import { Car, MapPin, Clock, Users, Edit, Trash2, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ridesAPI } from '../services/api'
import toast from 'react-hot-toast'

const Rides = () => {
  const [rides, setRides] = useState([])
  const [loading, setLoading] = useState(true)
  const [filterStatus, setFilterStatus] = useState('all')

  useEffect(() => {
    fetchRides()
  }, [])

  const fetchRides = async () => {
    try {
      const response = await ridesAPI.getAll()
      setRides(response.data)
    } catch (error) {
      console.error('Error fetching rides:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteRide = async (rideId) => {
    if (window.confirm('Are you sure you want to delete this ride?')) {
      try {
        await ridesAPI.delete(rideId)
        setRides(rides.filter(ride => ride._id !== rideId))
        toast.success('Ride deleted successfully!')
      } catch (error) {
        console.error('Error deleting ride:', error)
      }
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800'
      case 'completed':
        return 'bg-blue-100 text-blue-800'
      case 'cancelled':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const filteredRides = rides.filter(ride =>
    filterStatus === 'all' || ride.status === filterStatus
  )

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Rides Management</h1>
        <Link to="/create-ride" className="btn-primary flex items-center space-x-2">
          <Plus className="h-4 w-4" />
          <span>Create New Ride</span>
        </Link>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex items-center space-x-4">
          <span className="font-medium">Filter by status:</span>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="all">All Rides</option>
            <option value="active">Active</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Rides Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredRides.map((ride) => (
          <div key={ride._id} className="card hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="bg-primary/10 p-2 rounded-full">
                  <Car className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">
                    {ride.driver?.firstName} {ride.driver?.lastName}
                  </h3>
                  <p className="text-sm text-gray-600">Driver</p>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(ride.status)}`}>
                {ride.status}
              </span>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center space-x-2 text-sm">
                <MapPin className="h-4 w-4 text-gray-500" />
                <span className="text-gray-700">
                  {ride.from} → {ride.to}
                </span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Clock className="h-4 w-4 text-gray-500" />
                <span className="text-gray-700">
                  {new Date(ride.departureTime).toLocaleString()}
                </span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Users className="h-4 w-4 text-gray-500" />
                <span className="text-gray-700">
                  {ride.availableSeats} seats available
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <div className="text-lg font-bold text-primary">
                ${ride.price}
              </div>
              <div className="flex items-center space-x-2">
                <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                  <Edit className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleDeleteRide(ride._id)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredRides.length === 0 && (
        <div className="text-center py-12">
          <Car className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No rides found</h3>
          <p className="text-gray-600">
            {filterStatus !== 'all' 
              ? `No ${filterStatus} rides found.` 
              : 'Get started by creating your first ride.'
            }
          </p>
        </div>
      )}
    </div>
  )
}

export default Rides
