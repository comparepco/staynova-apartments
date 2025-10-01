'use client'

import { useState, useEffect } from 'react'
import Navigation from '@/components/Navigation'
import PropertyCard from '@/components/PropertyCard'
import Link from 'next/link'
import { Search, MapPin, Calendar, Star, ArrowRight, Loader2 } from 'lucide-react'

interface Property {
  id: string
  title: string
  description: string
  price: number
  address: string
  city: string
  state: string
  bedrooms: number
  bathrooms: number
  guests: number
  rating: number
  images: string[]
  amenities: string[]
}

export default function Home() {
  const [featuredProperties, setFeaturedProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchFeaturedProperties = async () => {
      try {
        setLoading(true)
        setError(null)
        
        const response = await fetch('/api/properties')
        if (!response.ok) {
          throw new Error('Failed to fetch properties')
        }
        
        const data = await response.json()
        // Take first 3 properties as featured
        setFeaturedProperties(data.slice(0, 3))
      } catch (err) {
        console.error('Error fetching featured properties:', err)
        setError('Failed to load featured properties')
      } finally {
        setLoading(false)
      }
    }

    fetchFeaturedProperties()
  }, [])
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Mobile Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-50 to-white py-8 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-6xl lg:text-7xl font-bold text-black mb-6 md:mb-8">
              Find Your Perfect
              <span className="block">Apartment Stay</span>
            </h1>
            <p className="text-lg md:text-2xl text-gray-600 mb-8 md:mb-12 max-w-3xl mx-auto">
              Discover amazing apartments in the best locations. Book your next stay with confidence.
            </p>
            
            {/* Mobile Search Bar */}
            <div className="max-w-3xl mx-auto mb-8">
              <div className="bg-white rounded-2xl shadow-lg p-4 md:p-6 flex flex-col md:flex-row gap-4 md:gap-6">
                <div className="flex-1">
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      placeholder="Where are you going?"
                      className="w-full pl-10 pr-4 py-4 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black text-lg"
                    />
                  </div>
                </div>
                <div className="flex flex-col md:flex-row gap-3">
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="date"
                      className="w-full pl-10 pr-4 py-4 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black text-lg"
                    />
                  </div>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="date"
                      className="w-full pl-10 pr-4 py-4 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black text-lg"
                    />
                  </div>
                  <button className="bg-black text-white px-6 md:px-8 py-4 rounded-lg hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 text-lg font-medium" style={{ color: 'white' }}>
                    <Search className="w-5 h-5 text-white" style={{ color: 'white' }} />
                    Search
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
              Featured Properties
            </h2>
            <p className="text-gray-600 text-xl">
              Handpicked apartments for your perfect stay
            </p>
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-black" />
              <span className="ml-3 text-lg text-gray-600">Loading featured properties...</span>
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-red-600 text-lg mb-4">{error}</p>
              <button 
                onClick={() => window.location.reload()} 
                className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors"
              >
                Try Again
              </button>
            </div>
          ) : featuredProperties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {featuredProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No featured properties available at the moment.</p>
            </div>
          )}

          <div className="text-center mt-16">
            <Link
              href="/properties"
              className="inline-flex items-center gap-3 bg-black text-white px-10 py-5 rounded-lg hover:bg-gray-800 transition-colors text-xl font-medium"
              style={{ color: 'white' }}
            >
              View All Properties
              <ArrowRight className="w-6 h-6 text-white" style={{ color: 'white' }} />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
              Why Choose Us?
            </h2>
            <p className="text-gray-600 text-xl">
              We make finding and booking apartments simple and secure
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-20 h-20 bg-black rounded-full flex items-center justify-center mx-auto mb-8">
                <Search className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-semibold text-black mb-6">Easy Search</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Find the perfect apartment with our advanced search filters and location-based results.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-black rounded-full flex items-center justify-center mx-auto mb-8">
                <Calendar className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-semibold text-black mb-6">Instant Booking</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Book your stay instantly with our secure payment system and real-time availability.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-black rounded-full flex items-center justify-center mx-auto mb-8">
                <Star className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-semibold text-black mb-6">Verified Properties</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                All our properties are verified and reviewed by real guests for your peace of mind.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                  <Search className="w-5 h-5 text-black" />
                </div>
                <span className="text-xl font-bold">STAYNOVA-APARTMENTS</span>
              </div>
              <p className="text-gray-400">
                Find your perfect apartment stay with confidence.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/about" className="hover:text-white transition-colors">About</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                <li><Link href="/careers" className="hover:text-white transition-colors">Careers</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/help" className="hover:text-white transition-colors">Help Center</Link></li>
                <li><Link href="/safety" className="hover:text-white transition-colors">Safety</Link></li>
                <li><Link href="/terms" className="hover:text-white transition-colors">Terms</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Connect</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/newsletter" className="hover:text-white transition-colors">Newsletter</Link></li>
                <li><Link href="/blog" className="hover:text-white transition-colors">Blog</Link></li>
                <li><Link href="/social" className="hover:text-white transition-colors">Social Media</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 STAYNOVA-APARTMENTS. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
