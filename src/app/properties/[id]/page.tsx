'use client'

import { useState, useEffect } from 'react'
import Navigation from '@/components/Navigation'
import PropertyBooking from '@/components/PropertyBooking'
import BookingAvailability from '@/components/BookingAvailability'
import { Star, MapPin, Users, Bed, Bath, Wifi, Car, Dumbbell, Waves, WashingMachine, Shield, Loader2 } from 'lucide-react'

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
  host: {
    name: string
    avatar: string
    rating: number
    responseTime: string
  }
}

export default function PropertyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const [property, setProperty] = useState<Property | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        setLoading(true)
        setError(null)
        
        const { id } = await params;
        const response = await fetch(`/api/properties/${id}`)
        if (!response.ok) {
          throw new Error('Property not found')
        }
        
        const data = await response.json()
        setProperty(data)
      } catch (err) {
        console.error('Error fetching property:', err)
        setError('Failed to load property details')
      } finally {
        setLoading(false)
      }
    }

    fetchProperty()
  }, [params])

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Navigation />
        <div className="flex justify-center items-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-black" />
          <span className="ml-3 text-lg text-gray-600">Loading property details...</span>
        </div>
      </div>
    )
  }

  if (error || !property) {
    return (
      <div className="min-h-screen bg-white">
        <Navigation />
        <div className="text-center py-20">
          <p className="text-red-600 text-lg mb-4">{error || 'Property not found'}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  const amenityIcons: { [key: string]: any } = {
    'WiFi': Wifi,
    'Parking': Car,
    'Gym': Dumbbell,
    'Pool': Waves,
    'Laundry': WashingMachine,
    'Concierge': Shield
  }

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Image Gallery */}
            <div className="mb-8">
              <div className="grid grid-cols-2 gap-2 h-96">
                <div className="col-span-2 bg-gray-200 rounded-2xl relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-sm font-medium">
                    £{property.price}/night
                  </div>
                </div>
                <div className="bg-gray-200 rounded-2xl"></div>
                <div className="bg-gray-200 rounded-2xl"></div>
              </div>
            </div>

            {/* Property Info */}
            <div className="mb-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-black mb-2">{property.title}</h1>
                  <div className="flex items-center text-gray-600 mb-4">
                    <MapPin className="w-4 h-4 mr-1" />
                    <span>{property.address}, {property.city}, {property.state}</span>
                  </div>
                  <div className="flex items-center gap-4 text-gray-600">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="font-medium">{property.rating}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Bed className="w-4 h-4" />
                      <span>{property.bedrooms} bed{property.bedrooms !== 1 ? 's' : ''}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Bath className="w-4 h-4" />
                      <span>{property.bathrooms} bath{property.bathrooms !== 1 ? 's' : ''}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      <span>{property.guests} guest{property.guests !== 1 ? 's' : ''}</span>
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-gray-700 text-lg leading-relaxed">
                {property.description}
              </p>
            </div>

            {/* Amenities */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-black mb-6">What this place offers</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {property.amenities.map((amenity) => {
                  const Icon = amenityIcons[amenity] || Shield
                  return (
                    <div key={amenity} className="flex items-center gap-3">
                      <Icon className="w-5 h-5 text-gray-600" />
                      <span className="text-gray-700">{amenity}</span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Host Info */}
            <div className="border-t border-gray-200 pt-8">
              <h2 className="text-2xl font-bold text-black mb-6">Meet your host</h2>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gray-200 rounded-full"></div>
                <div>
                  <h3 className="text-lg font-semibold text-black">{property.host.name}</h3>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span>{property.host.rating} rating</span>
                    <span>•</span>
                    <span>Responds {property.host.responseTime}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <BookingAvailability 
              propertyId={property.id}
              onDateSelect={(date) => {
                console.log('Selected date:', date)
              }}
            />
            <PropertyBooking property={property} />
          </div>
        </div>
      </div>
    </div>
  )
}
