import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Rides from './pages/Rides'
import Users from './pages/Users'
import CreateRide from './pages/CreateRide'
import CreateUser from './pages/CreateUser'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/rides" element={<Rides />} />
            <Route path="/users" element={<Users />} />
            <Route path="/create-ride" element={<CreateRide />} />
            <Route path="/create-user" element={<CreateUser />} />
          </Routes>
        </main>
        <Toaster position="top-right" />
      </div>
    </Router>
  )
}

export default App
