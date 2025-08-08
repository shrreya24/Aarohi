'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, MapPin, Navigation } from 'lucide-react'
import Link from 'next/link'

export default function HeroSection() {
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = (e) => {
    e.preventDefault()
    // Handle search functionality
    console.log('Searching for:', searchQuery)
  }

  return (
    <section className="relative bg-gradient-to-br from-slateUrban to-indigoNight py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-electricPink mb-6">
            Safe & Reliable
            <br />
            <span className="text-softWhite">Women-Only</span>
            <br />
            Carpooling
          </h1>
          <p className="text-xl text-softWhite mb-8 max-w-2xl mx-auto">
            Connect with fellow women travelers for safe, affordable, and eco-friendly rides. 
            Your safety is our priority.
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-8">
            <div className="flex flex-col sm:flex-row gap-4 p-2 bg-softWhite rounded-lg shadow-lg">
              <div className="flex-1 flex items-center space-x-2 px-4">
                <MapPin className="h-5 w-5 text-coolGray" />
                <Input
                  type="text"
                  placeholder="Where are you going?"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="border-0 focus-visible:ring-0 text-lg"
                />
              </div>
              <Button type="submit" size="lg" className="bg-electricPink hover:bg-vibrantTeal text-softWhite">
                <Search className="h-5 w-5 mr-2" />
                Search Rides
              </Button>
            </div>
          </form>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/book-ride">
              <Button size="lg" className="bg-electricPink hover:bg-vibrantTeal text-softWhite text-lg px-8">
                <Navigation className="h-5 w-5 mr-2" />
                Book a Ride
              </Button>
            </Link>
            <Link href="/signup">
              <Button size="lg" variant="outline" className="text-lg px-8 border-softWhite text-softWhite hover:bg-softWhite hover:text-indigoNight">
                Join SheRides
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-20 h-20 bg-electricPink/20 rounded-full opacity-20"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-vibrantTeal/20 rounded-full opacity-20"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-mutedViolet/10 rounded-full opacity-10"></div>
      </div>
    </section>
  )
}
