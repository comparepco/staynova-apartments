'use client'

import { useState } from 'react'
import { Calendar, Users, CreditCard, Star } from 'lucide-react'
import GuestCheckoutForm from './GuestCheckoutForm'

interface Property {
  id: string
  title: string
  price: number
  rating: number
  guests: number
}

interface PropertyBookingProps {
  property: Property
}

export default function PropertyBooking({ property }: PropertyBookingProps) {
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState(1)
  const [isBooking, setIsBooking] = useState(false)
  const [bookedDates, setBookedDates] = useState<string[]>([])
  const [showGuestCheckout, setShowGuestCheckout] = useState(false)

  const calculateNights = () => {
    if (!checkIn || !checkOut) return 0
    const start = new Date(checkIn)
    const end = new Date(checkOut)
    const diffTime = Math.abs(end.getTime() - start.getTime())
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  }

  const calculateTotal = () => {
    const nights = calculateNights()
    return nights * property.price
  }

  const isDateAvailable = (date: string) => {
    return !bookedDates.includes(date)
  }

  const isDateRangeAvailable = (startDate: string, endDate: string) => {
    const start = new Date(startDate)
    const end = new Date(endDate)
    const current = new Date(start)
    
    while (current < end) {
      const dateString = current.toISOString().split('T')[0]
      if (!isDateAvailable(dateString)) {
        return false
      }
      current.setDate(current.getDate() + 1)
    }
    return true
  }

  const handleBooking = async () => {
    if (!checkIn || !checkOut) {
      alert('Please select check-in and check-out dates')
      return
    }

    if (guests > property.guests) {
      alert(`Maximum ${property.guests} guests allowed`)
      return
    }

    if (!isDateRangeAvailable(checkIn, checkOut)) {
      alert('Selected dates are not available. Please choose different dates.')
      return
    }

    // Show guest checkout form
    setShowGuestCheckout(true)
  }

  const handleGuestCheckoutSuccess = (bookingId: string) => {
    setShowGuestCheckout(false)
    // Redirect to confirmation page or show success message
    window.location.href = `/booking-confirmation?booking_id=${bookingId}`
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-2xl font-bold text-black">£{property.price}</div>
          <div className="text-gray-600">per night</div>
        </div>
        <div className="flex items-center gap-1">
          <Star className="w-4 h-4 text-yellow-400 fill-current" />
          <span className="text-sm text-gray-600">{property.rating}</span>
        </div>
      </div>

      <form onSubmit={(e) => { e.preventDefault(); handleBooking(); }} className="space-y-4">
        {/* Date Selection */}
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Check-in
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Check-out
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                required
              />
            </div>
          </div>
        </div>

        {/* Guests */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Guests
          </label>
          <div className="relative">
            <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <select
              value={guests}
              onChange={(e) => setGuests(parseInt(e.target.value))}
              className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            >
              {Array.from({ length: property.guests }, (_, i) => i + 1).map(num => (
                <option key={num} value={num}>{num} guest{num !== 1 ? 's' : ''}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Price Breakdown */}
        {calculateNights() > 0 && (
          <div className="border-t border-gray-200 pt-4">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>£{property.price} × {calculateNights()} nights</span>
                <span>£{calculateTotal()}</span>
              </div>
              <div className="flex justify-between">
                <span>Cleaning fee</span>
                <span>£25</span>
              </div>
              <div className="flex justify-between">
                <span>Service fee</span>
                <span>£{Math.round(calculateTotal() * 0.1)}</span>
              </div>
              <div className="border-t border-gray-200 pt-2">
                <div className="flex justify-between font-semibold text-lg">
                  <span>Total</span>
                  <span>£{calculateTotal() + 25 + Math.round(calculateTotal() * 0.1)}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Book Button */}
        <button
          type="submit"
          disabled={isBooking || !checkIn || !checkOut}
          className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isBooking ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Processing...
            </>
          ) : (
            <>
              <CreditCard className="w-4 h-4" />
              Reserve
            </>
          )}
        </button>

        <p className="text-xs text-gray-500 text-center">
          You won't be charged yet
        </p>
      </form>

      {/* Guest Checkout Modal */}
      {showGuestCheckout && (
        <GuestCheckoutForm
          property={{
            id: property.id,
            title: property.title,
            price: property.price,
            address: '', // You might want to pass this from the parent
            city: '',
            state: '',
            maxGuests: property.guests,
            bedrooms: 0, // You might want to pass this from the parent
            bathrooms: 0 // You might want to pass this from the parent
          }}
          checkIn={checkIn}
          checkOut={checkOut}
          guests={guests}
          totalAmount={calculateTotal() + 25 + Math.round(calculateTotal() * 0.1)}
          onSuccess={handleGuestCheckoutSuccess}
          onClose={() => setShowGuestCheckout(false)}
        />
      )}
    </div>
  )
}
