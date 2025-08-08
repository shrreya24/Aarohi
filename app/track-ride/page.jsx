'use client'

import { useState, useEffect } from 'react'
import Navbar from '../components/navbar'
import Footer from '../components/footer'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { MapPin, Navigation, Clock, Phone, MessageCircle } from 'lucide-react'

export default function TrackRidePage() {
  const [currentLocation, setCurrentLocation] = useState({ lat: 40.7128, lng: -74.0060 })
  const [estimatedArrival, setEstimatedArrival] = useState('8 minutes')

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentLocation(prev => ({
        lat: prev.lat + (Math.random() - 0.5) * 0.001,
        lng: prev.lng + (Math.random() - 0.5) * 0.001
      }))
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-slateUrban">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-softWhite mb-8 text-center">Track Your Ride</h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Map Section */}
            <div className="lg:col-span-2">
              <Card className="bg-softWhite">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-indigoNight">
                    <Navigation className="h-5 w-5 text-electricPink" />
                    <span>Live Tracking</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center relative overflow-hidden">
                    {/* Simulated Map */}
                    <div className="absolute inset-0 bg-gradient-to-br from-green-100 to-blue-100">
                      {/* Route line */}
                      <svg className="absolute inset-0 w-full h-full">
                        <path
                          d="M 50 300 Q 200 200 350 100"
                          stroke="#FF4FA1"
                          strokeWidth="4"
                          fill="none"
                          strokeDasharray="10,5"
                        />
                      </svg>
                      
                      {/* Pickup point */}
                      <div className="absolute top-72 left-12 bg-green-500 rounded-full w-4 h-4 border-2 border-white shadow-lg"></div>
                      <div className="absolute top-64 left-16 bg-white px-2 py-1 rounded text-xs font-medium shadow">
                        Pickup
                      </div>
                      
                      {/* Current location */}
                      <div className="absolute top-48 left-48 bg-electricPink rounded-full w-4 h-4 border-2 border-white shadow-lg animate-pulse"></div>
                      <div className="absolute top-40 left-52 bg-white px-2 py-1 rounded text-xs font-medium shadow">
                        Current Location
                      </div>
                      
                      {/* Destination */}
                      <div className="absolute top-24 right-12 bg-red-500 rounded-full w-4 h-4 border-2 border-white shadow-lg"></div>
                      <div className="absolute top-16 right-16 bg-white px-2 py-1 rounded text-xs font-medium shadow">
                        Destination
                      </div>
                    </div>
                    
                    <div className="text-center z-10">
                      <MapPin className="h-12 w-12 text-electricPink mx-auto mb-2" />
                      <p className="text-coolGray">Live GPS Tracking Active</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Ride Details */}
            <div className="space-y-6">
              <Card className="bg-softWhite">
                <CardHeader>
                  <CardTitle className="text-indigoNight">Ride Status</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-coolGray">Status:</span>
                    <Badge className="bg-green-100 text-green-800">En Route</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-coolGray">ETA:</span>
                    <span className="font-semibold text-indigoNight">{estimatedArrival}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-coolGray">Distance:</span>
                    <span className="text-indigoNight">2.3 km</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-softWhite">
                <CardHeader>
                  <CardTitle className="text-indigoNight">Driver Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center">
                      <span className="font-semibold text-pink-600">SJ</span>
                    </div>
                    <div>
                      <p className="font-semibold text-indigoNight">Sarah Johnson</p>
                      <p className="text-sm text-coolGray">Honda Civic • ABC-123</p>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline" className="flex-1">
                      <Phone className="h-4 w-4 mr-2" />
                      Call
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1">
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Message
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-softWhite">
                <CardHeader>
                  <CardTitle className="text-indigoNight">Trip Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full mt-1"></div>
                    <div>
                      <p className="font-medium text-indigoNight">Downtown Plaza</p>
                      <p className="text-sm text-coolGray">Pickup • 8:00 AM</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-3 h-3 bg-red-500 rounded-full mt-1"></div>
                    <div>
                      <p className="font-medium text-indigoNight">Business District</p>
                      <p className="text-sm text-coolGray">Drop-off • 9:15 AM</p>
                    </div>
                  </div>
                  
                  <div className="pt-3 border-t">
                    <div className="flex justify-between">
                      <span className="text-coolGray">Fare:</span>
                      <span className="font-semibold text-indigoNight">$12.00</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
