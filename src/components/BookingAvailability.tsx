'use client'

import { useState, useEffect } from 'react'
import { Calendar, CheckCircle, XCircle, Clock } from 'lucide-react'

interface BookingAvailabilityProps {
  propertyId: string
  onDateSelect?: (date: string) => void
  onAvailabilityCheck?: (date: string) => boolean
}

interface Booking {
  id: string
  checkIn: string
  checkOut: string
  status: string
}

export default function BookingAvailability({ 
  propertyId, 
  onDateSelect,
  onAvailabilityCheck 
}: BookingAvailabilityProps) {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedDate, setSelectedDate] = useState<string>('')
  const [currentMonth, setCurrentMonth] = useState(new Date())

  useEffect(() => {
    loadBookings()
  }, [propertyId])

  const loadBookings = async () => {
    try {
      setLoading(true)
      const response = await fetch(`/api/properties/${propertyId}/bookings`)
      if (response.ok) {
        const data = await response.json()
        setBookings(data)
      }
    } catch (error) {
      console.error('Error loading bookings:', error)
    } finally {
      setLoading(false)
    }
  }

  const isDateBooked = (date: string) => {
    const targetDate = new Date(date)
    
    return bookings.some(booking => {
      if (booking.status === 'cancelled') return false
      
      const checkIn = new Date(booking.checkIn)
      const checkOut = new Date(booking.checkOut)
      
      return targetDate >= checkIn && targetDate < checkOut
    })
  }

  const isDateAvailable = (date: string) => {
    return !isDateBooked(date)
  }

  const getDateStatus = (date: string) => {
    if (isDateBooked(date)) {
      return 'booked'
    }
    return 'available'
  }

  const generateCalendarDays = () => {
    const year = currentMonth.getFullYear()
    const month = currentMonth.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    const days = []
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null)
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day)
      const dateString = date.toISOString().split('T')[0]
      const status = getDateStatus(dateString)
      
      days.push({
        day,
        date: dateString,
        status,
        isToday: dateString === new Date().toISOString().split('T')[0],
        isPast: date < new Date(new Date().setHours(0, 0, 0, 0))
      })
    }
    
    return days
  }

  const handleDateClick = (date: string, status: string) => {
    if (status === 'available' && !isDateBooked(date)) {
      setSelectedDate(date)
      onDateSelect?.(date)
    }
  }

  const getDateColor = (day: any) => {
    if (day.isPast) {
      return 'bg-gray-100 text-gray-400 cursor-not-allowed'
    }
    
    if (day.status === 'booked') {
      return 'bg-red-100 text-red-600 border-red-200 cursor-not-allowed'
    }
    
    if (day.date === selectedDate) {
      return 'bg-black text-white border-black'
    }
    
    return 'bg-green-100 text-green-600 border-green-200 hover:bg-green-200 cursor-pointer'
  }

  const getDateIcon = (day: any) => {
    if (day.isPast) {
      return <Clock className="w-3 h-3" />
    }
    
    if (day.status === 'booked') {
      return <XCircle className="w-3 h-3" />
    }
    
    return <CheckCircle className="w-3 h-3" />
  }

  const calendarDays = generateCalendarDays()
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ]

  if (loading) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-center py-8">
          <div className="w-6 h-6 border-2 border-black border-t-transparent rounded-full animate-spin" />
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-black flex items-center gap-2">
          <Calendar className="w-5 h-5" />
          Availability Calendar
        </h3>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            ←
          </button>
          <span className="font-medium min-w-[120px] text-center">
            {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
          </span>
          <button
            onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            →
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1 mb-6">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="p-2 text-center text-sm font-medium text-gray-600">
            {day}
          </div>
        ))}
        {calendarDays.map((day, index) => (
          <div
            key={index}
            className={`p-2 text-center text-sm border rounded-lg transition-colors ${getDateColor(day)}`}
            onClick={() => day && handleDateClick(day.date, day.status)}
          >
            {day && (
              <div className="flex flex-col items-center gap-1">
                <span className="font-medium">{day.day}</span>
                <div className="flex items-center justify-center">
                  {getDateIcon(day)}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="pt-4 border-t">
        <h4 className="font-medium text-black mb-3">Availability Status</h4>
        <div className="flex flex-wrap gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-100 border border-green-200 rounded flex items-center justify-center">
              <CheckCircle className="w-2 h-2 text-green-600" />
            </div>
            <span>Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-100 border border-red-200 rounded flex items-center justify-center">
              <XCircle className="w-2 h-2 text-red-600" />
            </div>
            <span>Booked</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-gray-100 border border-gray-200 rounded flex items-center justify-center">
              <Clock className="w-2 h-2 text-gray-400" />
            </div>
            <span>Past Date</span>
          </div>
        </div>
      </div>

      {selectedDate && (
        <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-green-600" />
            <span className="text-green-800 font-medium">
              Selected: {new Date(selectedDate).toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </span>
          </div>
        </div>
      )}
    </div>
  )
}
