'use client'

import { useState } from 'react'
import Navigation from '@/components/Navigation'
import { Mail, CheckCircle, Star, TrendingUp, MapPin, Calendar, Send, Heart } from 'lucide-react'

export default function NewsletterPage() {
  const [email, setEmail] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      // Simulate newsletter subscription
      await new Promise(resolve => setTimeout(resolve, 1000))
      setSubmitStatus('success')
      setEmail('')
    } catch (error) {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const newsletterFeatures = [
    {
      icon: <Star className="w-8 h-8 text-white" />,
      title: 'Exclusive Deals',
      description: 'Get access to special discounts and early-bird offers on premium properties.'
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-white" />,
      title: 'Market Insights',
      description: 'Stay updated with the latest trends in apartment rentals and travel.'
    },
    {
      icon: <MapPin className="w-8 h-8 text-white" />,
      title: 'Destination Guides',
      description: 'Discover hidden gems and local recommendations in top destinations.'
    },
    {
      icon: <Calendar className="w-8 h-8 text-white" />,
      title: 'Booking Tips',
      description: 'Learn insider tips for finding and booking the perfect apartment.'
    }
  ]

  const recentNewsletters = [
    {
      title: 'Winter Getaway Destinations',
      date: 'December 15, 2024',
      preview: 'Discover the best winter destinations for your next apartment stay...',
      readTime: '5 min read'
    },
    {
      title: 'Hosting Success Stories',
      date: 'December 8, 2024',
      preview: 'Learn from successful hosts who have built thriving rental businesses...',
      readTime: '7 min read'
    },
    {
      title: 'Safety Tips for Travelers',
      date: 'December 1, 2024',
      preview: 'Essential safety guidelines for a secure and comfortable stay...',
      readTime: '4 min read'
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-black mb-6">
              Stay Connected
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Get the latest updates, exclusive deals, and insider tips delivered 
              straight to your inbox.
            </p>
            
            {/* Newsletter Signup Form */}
            <div className="max-w-2xl mx-auto">
              {submitStatus === 'success' && (
                <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 mr-2" />
                    Thank you for subscribing! Check your email for confirmation.
                  </div>
                </div>
              )}
              
              {submitStatus === 'error' && (
                <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
                  Sorry, there was an error subscribing. Please try again.
                </div>
              )}
              
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    required
                    className="w-full px-6 py-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent text-lg"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-black text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Subscribing...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      Subscribe
                    </>
                  )}
                </button>
              </form>
              
              <p className="text-sm text-gray-500 mt-4">
                Join 50,000+ subscribers. Unsubscribe anytime.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Features */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
              What You'll Get
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our newsletter is packed with valuable content to enhance your travel and hosting experience.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {newsletterFeatures.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 bg-black rounded-full flex items-center justify-center mx-auto mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-black mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Newsletters */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
              Recent Newsletters
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Get a preview of the valuable content we share with our subscribers.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recentNewsletters.map((newsletter, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-gray-500">{newsletter.date}</span>
                  <span className="text-sm text-gray-500">{newsletter.readTime}</span>
                </div>
                <h3 className="text-xl font-semibold text-black mb-4">{newsletter.title}</h3>
                <p className="text-gray-600 mb-6">{newsletter.preview}</p>
                <button className="text-black font-semibold hover:text-gray-600 transition-colors">
                  Read More →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Stats */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
              Join Our Community
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Be part of a growing community of travelers and hosts who trust STAYNOVA-APARTMENTS.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-black mb-2">50,000+</div>
              <div className="text-xl text-gray-600 mb-2">Subscribers</div>
              <div className="text-gray-500">And growing every day</div>
            </div>
            
            <div className="text-center">
              <div className="text-4xl font-bold text-black mb-2">95%</div>
              <div className="text-xl text-gray-600 mb-2">Open Rate</div>
              <div className="text-gray-500">Our content is highly engaging</div>
            </div>
            
            <div className="text-center">
              <div className="text-4xl font-bold text-black mb-2">Weekly</div>
              <div className="text-xl text-gray-600 mb-2">Updates</div>
              <div className="text-gray-500">Fresh content delivered regularly</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
              What Our Subscribers Say
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Don't just take our word for it - hear from our community.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 italic mb-4">
                "The newsletter has helped me discover amazing properties I never would have found otherwise. 
                The exclusive deals are incredible!"
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gray-200 rounded-full mr-3"></div>
                <div>
                  <div className="font-semibold text-black">Sarah M.</div>
                  <div className="text-sm text-gray-500">Frequent Traveler</div>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 italic mb-4">
                "As a host, the market insights and tips have been invaluable for growing my business. 
                Highly recommend subscribing!"
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gray-200 rounded-full mr-3"></div>
                <div>
                  <div className="font-semibold text-black">Michael R.</div>
                  <div className="text-sm text-gray-500">Property Host</div>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 italic mb-4">
                "The destination guides are fantastic! They've helped me plan amazing trips 
                and discover hidden gems in every city."
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gray-200 rounded-full mr-3"></div>
                <div>
                  <div className="font-semibold text-black">Emily L.</div>
                  <div className="text-sm text-gray-500">Travel Enthusiast</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Join thousands of travelers and hosts who rely on our newsletter for the latest 
            updates and exclusive content.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#newsletter-signup" 
              className="bg-white text-black px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center"
            >
              <Mail className="w-5 h-5 mr-2" />
              Subscribe Now
            </a>
            <a 
              href="/contact" 
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-black transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
