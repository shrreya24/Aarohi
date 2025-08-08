import React, { useState, useEffect } from 'react'
import { Car, Users, MapPin, TrendingUp } from 'lucide-react'
import { usersAPI, ridesAPI } from '../services/api'

const Home = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalRides: 0,
    activeRides: 0,
    completedRides: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const [usersResponse, ridesResponse] = await Promise.all([
        usersAPI.getAll(),
        ridesAPI.getAll(),
      ])

      const users = usersResponse.data
      const rides = ridesResponse.data

      setStats({
        totalUsers: users.length,
        totalRides: rides.length,
        activeRides: rides.filter(ride => ride.status === 'active').length,
        completedRides: rides.filter(ride => ride.status === 'completed').length,
      })
    } catch (error) {
      console.error('Error fetching stats:', error)
    } finally {
      setLoading(false)
    }
  }

  const statCards = [
    {
      title: 'Total Users',
      value: stats.totalUsers,
      icon: Users,
      color: 'bg-blue-500',
    },
    {
      title: 'Total Rides',
      value: stats.totalRides,
      icon: Car,
      color: 'bg-primary',
    },
    {
      title: 'Active Rides',
      value: stats.activeRides,
      icon: MapPin,
      color: 'bg-green-500',
    },
    {
      title: 'Completed Rides',
      value: stats.completedRides,
      icon: TrendingUp,
      color: 'bg-secondary',
    },
  ]

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center py-12 bg-gradient-to-r from-primary to-secondary rounded-lg text-white">
        <h1 className="text-4xl font-bold mb-4">Welcome to SheRides Dashboard</h1>
        <p className="text-xl opacity-90">
          Manage your women-only carpooling platform with ease
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map(({ title, value, icon: Icon, color }) => (
          <div key={title} className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">{title}</p>
                <p className="text-3xl font-bold text-gray-900">{value}</p>
              </div>
              <div className={`${color} p-3 rounded-full`}>
                <Icon className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
            <h3 className="font-semibold mb-2">Manage Rides</h3>
            <p className="text-gray-600 text-sm mb-4">
              View, create, and manage all rides in the system
            </p>
            <a href="/rides" className="text-primary font-medium hover:underline">
              Go to Rides →
            </a>
          </div>
          <div className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
            <h3 className="font-semibold mb-2">Manage Users</h3>
            <p className="text-gray-600 text-sm mb-4">
              View, create, and manage user accounts
            </p>
            <a href="/users" className="text-primary font-medium hover:underline">
              Go to Users →
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
