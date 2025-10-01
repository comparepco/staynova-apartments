'use client'

import { useState, useMemo } from 'react'
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react'

interface BookingCalendarProps {
  propertyId: string
  onDateSelect: (checkIn: string, checkOut: string) => void
  blockedDates?: string[]
  minDate?: Date
  maxDate?: Date
}

export default function BookingCalendar({ 
  propertyId, 
  onDateSelect, 
  blockedDates = [],
  minDate = new Date(),
  maxDate = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000) // 1 year from now
}: BookingCalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDates, setSelectedDates] = useState<{ start: Date | null; end: Date | null }>({
    start: null,
    end: null
  })

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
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
      days.push(new Date(year, month, day))
    }
    
    return days
  }

  const isDateBlocked = (date: Date) => {
    const dateString = date.toISOString().split('T')[0]
    return blockedDates.includes(dateString)
  }

  const isDateInRange = (date: Date) => {
    if (!selectedDates.start || !selectedDates.end) return false
    return date >= selectedDates.start && date <= selectedDates.end
  }

  const isDateSelected = (date: Date) => {
    if (!selectedDates.start) return false
    if (selectedDates.start && !selectedDates.end) {
      return date.getTime() === selectedDates.start.getTime()
    }
    return date.getTime() === selectedDates.start.getTime() || 
           date.getTime() === selectedDates.end.getTime()
  }

  const isDateDisabled = (date: Date) => {
    return date < minDate || date > maxDate || isDateBlocked(date)
  }

  const handleDateClick = (date: Date) => {
    if (isDateDisabled(date)) return

    if (!selectedDates.start || (selectedDates.start && selectedDates.end)) {
      // Start new selection
      setSelectedDates({ start: date, end: null })
    } else {
      // Complete selection
      if (date < selectedDates.start) {
        setSelectedDates({ start: date, end: selectedDates.start })
      } else {
        setSelectedDates({ start: selectedDates.start, end: date })
      }
    }
  }

  const handleDateSelection = () => {
    if (selectedDates.start && selectedDates.end) {
      onDateSelect(
        selectedDates.start.toISOString().split('T')[0],
        selectedDates.end.toISOString().split('T')[0]
      )
    }
  }

  const navigateMonth = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate)
    if (direction === 'prev') {
      newDate.setMonth(newDate.getMonth() - 1)
    } else {
      newDate.setMonth(newDate.getMonth() + 1)
    }
    setCurrentDate(newDate)
  }

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ]

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  const days = getDaysInMonth(currentDate)

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-black">Select Dates</h3>
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigateMonth('prev')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => navigateMonth('next')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="mb-4">
        <h4 className="text-lg font-medium text-black">
          {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
        </h4>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-4">
        {dayNames.map((day) => (
          <div key={day} className="text-center text-sm font-medium text-gray-600 py-2">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {days.map((day, index) => {
          if (!day) {
            return <div key={index} className="h-10" />
          }

          const isBlocked = isDateBlocked(day)
          const isDisabled = isDateDisabled(day)
          const isSelected = isDateSelected(day)
          const isInRange = isDateInRange(day)
          const isToday = day.toDateString() === new Date().toDateString()

          return (
            <button
              key={day.toISOString()}
              onClick={() => handleDateClick(day)}
              disabled={isDisabled}
              className={`
                h-10 w-10 rounded-lg text-sm font-medium transition-colors
                ${isDisabled 
                  ? 'text-gray-300 cursor-not-allowed' 
                  : isBlocked
                  ? 'text-red-500 bg-red-50 cursor-not-allowed'
                  : isSelected
                  ? 'bg-black text-white'
                  : isInRange
                  ? 'bg-gray-200 text-black'
                  : isToday
                  ? 'bg-gray-100 text-black border-2 border-black'
                  : 'text-gray-700 hover:bg-gray-100'
                }
              `}
            >
              {day.getDate()}
            </button>
          )
        })}
      </div>

      {selectedDates.start && selectedDates.end && (
        <div className="mt-6 pt-4 border-t border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-gray-600">Selected dates</p>
              <p className="font-medium text-black">
                {selectedDates.start.toLocaleDateString()} - {selectedDates.end.toLocaleDateString()}
              </p>
            </div>
            <button
              onClick={handleDateSelection}
              className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors text-sm font-medium"
            >
              Confirm Dates
            </button>
          </div>
        </div>
      )}

      <div className="mt-4 text-xs text-gray-500">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-gray-200 rounded"></div>
            <span>Available</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-red-50 rounded"></div>
            <span>Blocked</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-black rounded"></div>
            <span>Selected</span>
          </div>
        </div>
      </div>
    </div>
  )
}
