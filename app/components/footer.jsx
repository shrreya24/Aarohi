import Link from 'next/link'
import { Car, Facebook, Twitter, Instagram, Mail, Phone } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-indigoNight text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Car className="h-8 w-8 text-electricPink" />
              <span className="text-2xl font-bold text-electricPink">SheRides</span>
            </div>
            <p className="text-softWhite mb-4 max-w-md">
              Empowering women with safe, reliable, and affordable carpooling solutions. 
              Join our community and travel with confidence.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-6 w-6 text-mutedViolet hover:text-vibrantTeal cursor-pointer" />
              <Twitter className="h-6 w-6 text-mutedViolet hover:text-vibrantTeal cursor-pointer" />
              <Instagram className="h-6 w-6 text-mutedViolet hover:text-vibrantTeal cursor-pointer" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-softWhite">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/book-ride" className="text-softWhite hover:text-vibrantTeal">Book Ride</Link></li>
              <li><Link href="/track-ride" className="text-softWhite hover:text-vibrantTeal">Track Ride</Link></li>
              <li><Link href="/need-help" className="text-softWhite hover:text-vibrantTeal">Need Help</Link></li>
              <li><Link href="/ride-history" className="text-softWhite hover:text-vibrantTeal">Ride History</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-softWhite">Contact Us</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-electricPink" />
                <span className="text-softWhite">support@sherides.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-electricPink" />
                <span className="text-softWhite">+1 (555) 123-4567</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slateUrban mt-8 pt-8 text-center">
          <p className="text-mutedViolet">
            © 2024 SheRides. All rights reserved. | Privacy Policy | Terms of Service
          </p>
        </div>
      </div>
    </footer>
  )
}
