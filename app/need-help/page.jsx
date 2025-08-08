'use client'

import { useState } from 'react'
import Navbar from '../components/navbar'
import Footer from '../components/footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Shield, Phone, MessageCircle, AlertTriangle, MapPin, Clock, Users, Bell } from 'lucide-react'

export default function NeedHelpPage() {
  const [emergencyAlert, setEmergencyAlert] = useState(false)
  const [message, setMessage] = useState('')
  const [location, setLocation] = useState('')

  const handleEmergencyAlert = () => {
    setEmergencyAlert(true)
    // Simulate sending alert to admin
    setTimeout(() => {
      setEmergencyAlert(false)
    }, 5000)
  }

  const handleSendMessage = (e) => {
    e.preventDefault()
    // Handle sending message to admin
    alert('Your message has been sent to our support team. We will respond within 5 minutes.')
    setMessage('')
    setLocation('')
  }

  return (
    <div className="min-h-screen bg-slateUrban">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-softWhite mb-8 text-center">Need Help?</h1>
          
          {emergencyAlert && (
            <Alert className="mb-6 border-red-500 bg-red-50">
              <AlertTriangle className="h-4 w-4 text-red-600" />
              <AlertDescription className="text-red-800">
                🚨 Emergency alert sent! Our support team and your emergency contacts have been notified. 
                Help is on the way. Stay safe!
              </AlertDescription>
            </Alert>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Emergency Actions */}
            <Card className="border-red-200 bg-softWhite">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-red-600">
                  <AlertTriangle className="h-5 w-5" />
                  <span>Emergency Actions</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button 
                  onClick={handleEmergencyAlert}
                  className="w-full bg-red-600 hover:bg-red-700 text-lg py-6 text-softWhite"
                  disabled={emergencyAlert}
                >
                  <Bell className="h-6 w-6 mr-2" />
                  {emergencyAlert ? 'Alert Sent!' : 'Emergency Alert'}
                </Button>
                
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" className="border-red-200 text-red-600">
                    <Phone className="h-4 w-4 mr-2" />
                    Call 911
                  </Button>
                  <Button variant="outline" className="border-red-200 text-red-600">
                    <MapPin className="h-4 w-4 mr-2" />
                    Share Location
                  </Button>
                </div>
                
                <p className="text-sm text-coolGray">
                  Emergency alert will immediately notify our support team, your emergency contacts, 
                  and local authorities if needed.
                </p>
              </CardContent>
            </Card>

            {/* Safety Features */}
            <Card className="bg-softWhite">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-indigoNight">
                  <Shield className="h-5 w-5 text-electricPink" />
                  <span>Safety Features</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 p-3 bg-electricPink/5 rounded-lg">
                    <MapPin className="h-5 w-5 text-electricPink" />
                    <div>
                      <p className="font-medium text-indigoNight">Live Location Sharing</p>
                      <p className="text-sm text-coolGray">Share your real-time location with trusted contacts</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3 p-3 bg-electricPink/5 rounded-lg">
                    <Users className="h-5 w-5 text-electricPink" />
                    <div>
                      <p className="font-medium text-indigoNight">Trusted Contacts</p>
                      <p className="text-sm text-coolGray">Add family/friends to receive safety updates</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3 p-3 bg-electricPink/5 rounded-lg">
                    <Clock className="h-5 w-5 text-electricPink" />
                    <div>
                      <p className="font-medium text-indigoNight">Check-in Reminders</p>
                      <p className="text-sm text-coolGray">Automatic safety check-ins during rides</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Support */}
          <Card className="bg-softWhite">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-indigoNight">
                <MessageCircle className="h-5 w-5 text-electricPink" />
                <span>Contact Support</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSendMessage} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2 text-indigoNight">Current Location (Optional)</label>
                  <Input
                    type="text"
                    placeholder="Enter your current location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2 text-indigoNight">Describe your situation</label>
                  <Textarea
                    placeholder="Please describe what help you need..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={4}
                    required
                  />
                </div>
                
                <Button type="submit" className="w-full bg-electricPink hover:bg-vibrantTeal text-softWhite">
                  Send Message to Support
                </Button>
              </form>
              
              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <h3 className="font-semibold mb-2 text-indigoNight">24/7 Support Available</h3>
                <div className="space-y-2 text-sm">
                  <p className="text-coolGray">📞 Emergency Hotline: <strong>1-800-SHE-RIDE</strong></p>
                  <p className="text-coolGray">💬 Live Chat: Available in app</p>
                  <p className="text-coolGray">📧 Email: support@sherides.com</p>
                  <p className="text-vibrantTeal font-medium">Average response time: Under 2 minutes</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  )
}
