'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import Navigation from '@/components/Navigation'
import { Calendar, MapPin, Users, DollarSign, Star, Eye, MessageCircle, Loader2 } from 'lucide-react'

interface Property {
  id: string
  title: string
  address: string
  image: string
  rating: number
}

interface Booking {
  id: string
  property: Property
  checkIn: string
  checkOut: string
  guests: number
  total: number
  status: 'confirmed' | 'pending' | 'completed' | 'cancelled'
  bookingDate: string
}

interface BookingsData {
  upcoming: Booking[]
  past: Booking[]
  cancelled: Booking[]
}

export default function BookingsPage() {
  const [activeTab, setActiveTab] = useState('upcoming')
  const [bookings, setBookings] = useState<BookingsData>({
    upcoming: [],
    past: [],
    cancelled: []
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { data: session } = useSession()

  useEffect(() => {
    const fetchBookings = async () => {
      if (!session?.user?.email) {
        setLoading(false)
        return
      }

      try {
        setLoading(true)
        setError(null)
        
        const response = await fetch(`/api/bookings?userId=${encodeURIComponent(session.user.email)}`)
        if (!response.ok) {
          throw new Error('Failed to fetch bookings')
        }
        
        const data = await response.json()
        // Ensure the data has the expected structure
        setBookings({
          upcoming: data.upcoming || [],
          past: data.past || [],
          cancelled: data.cancelled || []
        })
      } catch (err) {
        console.error('Error fetching bookings:', err)
        setError('Failed to load bookings. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchBookings()
  }, [session?.user?.email])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'completed':
        return 'bg-blue-100 text-blue-800'
      case 'cancelled':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'Confirmed'
      case 'pending':
        return 'Pending'
      case 'completed':
        return 'Completed'
      case 'cancelled':
        return 'Cancelled'
      default:
        return status
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const getCurrentBookings = () => {
    switch (activeTab) {
      case 'upcoming':
        return bookings.upcoming || []
      case 'past':
        return bookings.past || []
      case 'cancelled':
        return bookings.cancelled || []
      default:
        return []
    }
  }

  if (!session) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-600 mb-2">
              Please sign in to view your bookings
            </h3>
            <p className="text-gray-500">
              You need to be signed in to access your booking history.
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-black">My Bookings</h1>
          <p className="text-gray-600 mt-2">Manage your apartment reservations</p>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl shadow-lg mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {[
                { id: 'upcoming', label: 'Upcoming', count: bookings.upcoming?.length || 0 },
                { id: 'past', label: 'Past', count: bookings.past?.length || 0 },
                { id: 'cancelled', label: 'Cancelled', count: bookings.cancelled?.length || 0 }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-black text-black'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab.label}
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    activeTab === tab.id
                      ? 'bg-black text-white'
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {tab.count}
                  </span>
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {loading ? (
              <div className="text-center py-12">
                <Loader2 className="w-8 h-8 text-gray-400 mx-auto mb-4 animate-spin" />
                <h3 className="text-lg font-medium text-gray-600 mb-2">
                  Loading your bookings...
                </h3>
                <p className="text-gray-500">
                  Please wait while we fetch your booking information.
                </p>
              </div>
            ) : error ? (
              <div className="text-center py-12">
                <Calendar className="w-12 h-12 text-red-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-red-600 mb-2">
                  Error loading bookings
                </h3>
                <p className="text-gray-500 mb-4">{error}</p>
                <button 
                  onClick={() => window.location.reload()}
                  className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors"
                >
                  Try Again
                </button>
              </div>
            ) : getCurrentBookings().length === 0 ? (
              <div className="text-center py-12">
                <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-600 mb-2">
                  No {activeTab} bookings
                </h3>
                <p className="text-gray-500">
                  {activeTab === 'upcoming' 
                    ? "You don't have any upcoming bookings yet."
                    : `You don't have any ${activeTab} bookings.`
                  }
                </p>
                {activeTab === 'upcoming' && (
                  <a 
                    href="/properties"
                    className="inline-block mt-4 bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors"
                  >
                    Browse Properties
                  </a>
                )}
              </div>
            ) : (
              <div className="space-y-6">
                {getCurrentBookings().map((booking) => (
                  <div key={booking.id} className="bg-gray-50 rounded-2xl p-6">
                    <div className="flex flex-col lg:flex-row gap-6">
                      {/* Property Image */}
                      <div className="lg:w-1/3">
                        <div className="h-48 bg-gray-200 rounded-2xl relative overflow-hidden">
                          {booking.property.image ? (
                            <img 
                              src={booking.property.image} 
                              alt={booking.property.title}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                              <Calendar className="w-12 h-12 text-gray-400" />
                            </div>
                          )}
                          <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-sm font-medium">
                            £{booking.total}
                          </div>
                        </div>
                      </div>

                      {/* Booking Details */}
                      <div className="lg:w-2/3">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-xl font-semibold text-black mb-2">
                              {booking.property.title}
                            </h3>
                            <div className="flex items-center text-gray-600 mb-2">
                              <MapPin className="w-4 h-4 mr-1" />
                              <span className="text-sm">{booking.property.address}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 text-yellow-400 fill-current" />
                              <span className="text-sm text-gray-600">{booking.property.rating}</span>
                            </div>
                          </div>
                          <span className={`px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(booking.status)}`}>
                            {getStatusText(booking.status)}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                          <div>
                            <p className="text-sm text-gray-600">Check-in</p>
                            <p className="font-medium text-black">{formatDate(booking.checkIn)}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Check-out</p>
                            <p className="font-medium text-black">{formatDate(booking.checkOut)}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Guests</p>
                            <div className="flex items-center">
                              <Users className="w-4 h-4 mr-1 text-gray-600" />
                              <span className="font-medium text-black">{booking.guests}</span>
                            </div>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Total</p>
                            <p className="font-medium text-black">£{booking.total}</p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="text-sm text-gray-600">
                            Booked on {formatDate(booking.bookingDate)}
                          </div>
                          <div className="flex items-center gap-2">
                            <button className="flex items-center gap-1 text-gray-600 hover:text-black transition-colors">
                              <Eye className="w-4 h-4" />
                              <span className="text-sm">View Details</span>
                            </button>
                            {booking.status === 'confirmed' && (
                              <button className="flex items-center gap-1 text-gray-600 hover:text-black transition-colors">
                                <MessageCircle className="w-4 h-4" />
                                <span className="text-sm">Contact Host</span>
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
