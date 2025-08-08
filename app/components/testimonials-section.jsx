import { Star } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

const testimonials = [
  {
    name: 'Emily Chen',
    role: 'Software Engineer',
    content: 'SheRides has been a game-changer for my daily commute. I feel safe and have made great friends along the way!',
    rating: 5,
    avatar: '/placeholder.svg?height=40&width=40'
  },
  {
    name: 'Sarah Johnson',
    role: 'Marketing Manager',
    content: 'The safety features and women-only community make this the only rideshare app I trust. Highly recommended!',
    rating: 5,
    avatar: '/placeholder.svg?height=40&width=40'
  },
  {
    name: 'Maria Rodriguez',
    role: 'Teacher',
    content: 'Affordable, safe, and reliable. SheRides has helped me save money while meeting amazing women in my city.',
    rating: 5,
    avatar: '/placeholder.svg?height=40&width=40'
  }
]

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-indigoNight">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-softWhite mb-4">
            What Our Community Says
          </h2>
          <p className="text-xl text-mutedViolet">
            Join thousands of women who trust SheRides for their daily travels
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-softWhite p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-coolGray mb-6">"{testimonial.content}"</p>
              <div className="flex items-center">
                <Avatar className="h-10 w-10 mr-3">
                  <AvatarImage src={testimonial.avatar || "/placeholder.svg"} alt={testimonial.name} />
                  <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-indigoNight">{testimonial.name}</p>
                  <p className="text-sm text-mutedViolet">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
