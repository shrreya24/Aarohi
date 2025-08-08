'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { Menu, Car, User, LogOut } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userName, setUserName] = useState('Sarah Johnson')

  const handleLogin = () => {
    setIsLoggedIn(true)
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
  }

  const NavLinks = () => (
    <>
      <Link href="/book-ride" className="text-sm font-medium text-softWhite hover:text-electricPink transition-colors">
        Book Ride
      </Link>
      <Link href="/track-ride" className="text-sm font-medium text-softWhite hover:text-electricPink transition-colors">
        Track Ride
      </Link>
      <Link href="/need-help" className="text-sm font-medium text-softWhite hover:text-electricPink transition-colors">
        Need Help
      </Link>
      <Link href="/ride-history" className="text-sm font-medium text-softWhite hover:text-electricPink transition-colors">
        Ride History
      </Link>
    </>
  )

  return (
    <header className="sticky top-0 z-50 w-full border-b border-coolGray/20 bg-slateUrban/95 backdrop-blur supports-[backdrop-filter]:bg-slateUrban/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center space-x-2">
          <Car className="h-8 w-8 text-electricPink" />
          <span className="text-2xl font-bold text-electricPink">SheRides</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          <NavLinks />
        </nav>

        {/* Auth Section */}
        <div className="hidden md:flex items-center space-x-4">
          {isLoggedIn ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center space-x-2 text-softWhite hover:text-electricPink">
                  <User className="h-4 w-4 text-mutedViolet" />
                  <span>{userName}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-softWhite">
                <DropdownMenuItem className="text-indigoNight">
                  <User className="mr-2 h-4 w-4 text-coolGray" />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleLogout} className="text-indigoNight">
                  <LogOut className="mr-2 h-4 w-4 text-coolGray" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost" className="text-softWhite hover:text-electricPink">Login</Button>
              </Link>
              <Link href="/signup">
                <Button className="bg-electricPink hover:bg-vibrantTeal text-softWhite">Sign Up</Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile Navigation */}
        <Sheet>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon" className="text-softWhite">
              <Menu className="h-5 w-5 text-mutedViolet" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-softWhite">
            <div className="flex flex-col space-y-4 mt-8">
              <NavLinks />
              {isLoggedIn ? (
                <div className="pt-4 border-t text-indigoNight">
                  <p className="font-medium">{userName}</p>
                  <Button variant="ghost" onClick={handleLogout} className="mt-2 text-coolGray">
                    Logout
                  </Button>
                </div>
              ) : (
                <div className="pt-4 border-t space-y-2 text-indigoNight">
                  <Link href="/login">
                    <Button variant="ghost" className="w-full text-coolGray">Login</Button>
                  </Link>
                  <Link href="/signup">
                    <Button className="w-full bg-electricPink hover:bg-vibrantTeal text-softWhite">Sign Up</Button>
                  </Link>
                </div>
              )}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
