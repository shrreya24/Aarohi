'use client'

import { useState } from 'react'
import Navbar from '../components/navbar'
import Footer from '../components/footer'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { MapPin, Clock, Users, Star, Car } from 'lucide-react'

const mockRides = [
  {
    id: 1,
    driver: 'Sarah Johnson',
    rating: 4.9,
    car: 'Honda Civic',
    departure: '8:00 AM',
    arrival: '9:15 AM',
    price: '$12',
    availableSeats: 2,
    totalSeats: 4,
    route: 'Downtown → Business District'
  },
  {
    id: 2,
    driver: 'Emily Chen',
    rating: 4.8,
    car: 'Toyota Camry',
    departure: '8:15 AM',
    arrival: '9:30 AM',
    price: '$10',
    availableSeats: 1,
    totalSeats: 4,
    route: 'Downtown → Business District'
  },
  {
    id: 3,
    driver: 'Maria Rodriguez',
    rating: 5.0,
    car: 'Nissan Altima',
    departure: '8:30 AM',
    arrival: '9:45 AM',
    price: '$15',
    availableSeats: 3,
    totalSeats: 4,
    route: 'Downtown → Business District'
  }
]

export default function BookRidePage() {
  const [pickup, setPickup] = useState('')
  const [dropoff, setDropoff] = useState('')
  const [showResults, setShowResults] = useState(false)
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [selectedRide, setSelectedRide] = useState(null)

  const handleSearch = (e) => {
    e.preventDefault()
    if (pickup && dropoff) {
      setShowResults(true)
    }
  }

  const handleBookRide = (ride) => {
    setSelectedRide(ride)
    setShowConfirmation(true)
  }

  return (
    <div className="min-h-screen bg-slateUrban">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-softWhite mb-8 text-center">Book Your Ride</h1>
          
          {/* Search Form */}
          <Card className="mb-8 bg-softWhite">
            <CardHeader>
              <CardTitle className="text-indigoNight">Where are you going?</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSearch} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-indigoNight">Pickup Location</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        type="text"
                        placeholder="Enter pickup location"
                        value={pickup}
                        onChange={(e) => setPickup(e.target.value)}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-indigoNight">Drop-off Location</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        type="text"
                        placeholder="Enter drop-off location"
                        value={dropoff}
                        onChange={(e) => setDropoff(e.target.value)}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>
                </div>
                <Button type="submit" className="w-full bg-electricPink hover:bg-vibrantTeal text-softWhite">
                  Search Rides
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Search Results */}
          {showResults && (
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold text-softWhite">Available Rides</h2>
              {mockRides.map((ride) => (
                <Card key={ride.id} className="hover:shadow-lg transition-shadow bg-softWhite">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between space-y-4 md:space-y-0">
                      <div className="flex items-center space-x-4">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src="/placeholder.svg?height=48&width=48" />
                          <AvatarFallback>{ride.driver.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="font-semibold text-lg text-indigoNight">{ride.driver}</h3>
                          <div className="flex items-center space-x-2 text-sm text-coolGray">
                            <Star className="h-4 w-4 text-yellow-400 fill-current" />
                            <span>{ride.rating}</span>
                            <Car className="h-4 w-4 ml-2" />
                            <span>{ride.car}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col md:flex-row md:items-center space-y-2 md:space-y-0 md:space-x-6">
                        <div className="text-center">
                          <div className="flex items-center space-x-2 text-sm text-coolGray">
                            <Clock className="h-4 w-4" />
                            <span>{ride.departure} - {ride.arrival}</span>
                          </div>
                          <p className="text-sm text-coolGray">{ride.route}</p>
                        </div>

                        <div className="text-center">
                          <div className="flex items-center space-x-2 text-sm text-coolGray">
                            <Users className="h-4 w-4" />
                            <span>{ride.availableSeats}/{ride.totalSeats} seats</span>
                          </div>
                          <Badge variant="secondary" className="mt-1">
                            {ride.availableSeats} available
                          </Badge>
                        </div>

                        <div className="text-center">
                          <p className="text-2xl font-bold text-electricPink">{ride.price}</p>
                          <Button 
                            onClick={() => handleBookRide(ride)}
                            className="mt-2 bg-electricPink hover:bg-vibrantTeal text-softWhite"
                          >
                            Book Now
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Confirmation Modal */}
          {showConfirmation && selectedRide && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
              <Card className="max-w-md w-full bg-softWhite">
                <CardHeader>
                  <CardTitle className="text-center text-vibrantTeal">Booking Confirmed!</CardTitle>
                </CardHeader>
                <CardContent className="text-center space-y-4">
                  <div className="text-6xl">✅</div>
                  <p className="text-lg text-indigoNight">Your ride with <strong>{selectedRide.driver}</strong> has been booked successfully!</p>
                  <div className="bg-gray-50 p-4 rounded-lg text-left">
                    <p className="text-indigoNight"><strong>Departure:</strong> {selectedRide.departure}</p>
                    <p className="text-indigoNight"><strong>Route:</strong> {selectedRide.route}</p>
                    <p className="text-indigoNight"><strong>Price:</strong> {selectedRide.price}</p>
                  </div>
                  <Button 
                    onClick={() => setShowConfirmation(false)}
                    className="w-full bg-electricPink hover:bg-vibrantTeal text-softWhite"
                  >
                    Close
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  )
}
