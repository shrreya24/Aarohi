import Navbar from '../components/navbar'
import Footer from '../components/footer'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { MapPin, Clock, Star, Download } from 'lucide-react'

const rideHistory = [
  {
    id: 1,
    date: '2024-01-15',
    driver: 'Sarah Johnson',
    route: 'Downtown → Business District',
    time: '8:00 AM - 9:15 AM',
    price: '$12.00',
    status: 'Completed',
    rating: 5
  },
  {
    id: 2,
    date: '2024-01-14',
    driver: 'Emily Chen',
    route: 'Home → University',
    time: '7:30 AM - 8:45 AM',
    price: '$8.00',
    status: 'Completed',
    rating: 4
  },
  {
    id: 3,
    date: '2024-01-13',
    driver: 'Maria Rodriguez',
    route: 'Mall → Downtown',
    time: '6:00 PM - 7:15 PM',
    price: '$10.00',
    status: 'Completed',
    rating: 5
  },
  {
    id: 4,
    date: '2024-01-12',
    driver: 'Lisa Wang',
    route: 'Airport → Home',
    time: '3:00 PM - 4:30 PM',
    price: '$25.00',
    status: 'Completed',
    rating: 5
  }
]

export default function RideHistoryPage() {
  return (
    <div className="min-h-screen bg-slateUrban">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-softWhite">Ride History</h1>
            <Button variant="outline" className="border-softWhite text-softWhite hover:bg-softWhite hover:text-indigoNight">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
          
          {/* Summary Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <Card className="bg-softWhite">
              <CardContent className="p-4 text-center">
                <p className="text-2xl font-bold text-electricPink">24</p>
                <p className="text-sm text-coolGray">Total Rides</p>
              </CardContent>
            </Card>
            <Card className="bg-softWhite">
              <CardContent className="p-4 text-center">
                <p className="text-2xl font-bold text-green-600">$156</p>
                <p className="text-sm text-coolGray">Money Saved</p>
              </CardContent>
            </Card>
            <Card className="bg-softWhite">
              <CardContent className="p-4 text-center">
                <p className="text-2xl font-bold text-blue-600">4.9</p>
                <p className="text-sm text-coolGray">Avg Rating</p>
              </CardContent>
            </Card>
            <Card className="bg-softWhite">
              <CardContent className="p-4 text-center">
                <p className="text-2xl font-bold text-purple-600">48kg</p>
                <p className="text-sm text-coolGray">CO₂ Saved</p>
              </CardContent>
            </Card>
          </div>

          {/* Ride History List */}
          <div className="space-y-4">
            {rideHistory.map((ride) => (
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
                          <MapPin className="h-4 w-4" />
                          <span>{ride.route}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-coolGray">
                          <Clock className="h-4 w-4" />
                          <span>{ride.time}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col md:flex-row md:items-center space-y-2 md:space-y-0 md:space-x-6">
                      <div className="text-center">
                        <p className="text-sm text-mutedViolet">{ride.date}</p>
                        <Badge variant="secondary" className="bg-green-100 text-green-800">
                          {ride.status}
                        </Badge>
                      </div>

                      <div className="text-center">
                        <p className="text-xl font-bold text-electricPink">{ride.price}</p>
                        <div className="flex items-center justify-center space-x-1">
                          {[...Array(ride.rating)].map((_, i) => (
                            <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                          ))}
                        </div>
                      </div>

                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-8">
            <Button variant="outline" className="border-softWhite text-softWhite hover:bg-softWhite hover:text-indigoNight">
              Load More Rides
            </Button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
