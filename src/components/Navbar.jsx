import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Car, Users, Plus, Home } from 'lucide-react'

const Navbar = () => {
  const location = useLocation()

  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/rides', label: 'Rides', icon: Car },
    { path: '/users', label: 'Users', icon: Users },
  ]

  return (
    <nav className="bg-dark text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Car className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold">SheRides</span>
          </Link>

          <div className="flex items-center space-x-6">
            {navItems.map(({ path, label, icon: Icon }) => (
              <Link
                key={path}
                to={path}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                  location.pathname === path
                    ? 'bg-primary text-white'
                    : 'text-gray hover:bg-gray-700'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{label}</span>
              </Link>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            <Link to="/create-ride" className="btn-primary flex items-center space-x-2">
              <Plus className="h-4 w-4" />
              <span>Create Ride</span>
            </Link>
            <Link to="/create-user" className="btn-secondary flex items-center space-x-2">
              <Plus className="h-4 w-4" />
              <span>Add User</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
