import { Shield, Users, Clock, MapPin, Star, Heart } from 'lucide-react'

const features = [
  {
    icon: Shield,
    title: 'Safety First',
    description: 'Verified women-only community with background checks and real-time safety features.'
  },
  {
    icon: Users,
    title: 'Trusted Community',
    description: 'Connect with verified female drivers and passengers in your area.'
  },
  {
    icon: Clock,
    title: 'Flexible Timing',
    description: 'Find rides that match your schedule with our smart matching system.'
  },
  {
    icon: MapPin,
    title: 'Real-time Tracking',
    description: 'Track your ride in real-time and share your location with trusted contacts.'
  },
  {
    icon: Star,
    title: 'Rated Drivers',
    description: 'All drivers are rated and reviewed by the community for your peace of mind.'
  },
  {
    icon: Heart,
    title: 'Support Network',
    description: '24/7 emergency support and instant help features for your safety.'
  }
]

export default function FeaturesSection() {
  return (
    <section className="py-20 bg-slateUrban">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-softWhite mb-4">
            Why Choose SheRides?
          </h2>
          <p className="text-xl text-mutedViolet max-w-2xl mx-auto">
            We're committed to providing the safest and most reliable carpooling experience for women.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon
            return (
              <div key={index} className="text-center p-6 rounded-lg hover:shadow-lg transition-shadow bg-softWhite/5 hover:bg-softWhite/10">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-electricPink/20 rounded-full mb-4">
                  <IconComponent className="h-8 w-8 text-electricPink" />
                </div>
                <h3 className="text-xl font-semibold text-softWhite mb-2">{feature.title}</h3>
                <p className="text-mutedViolet">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
