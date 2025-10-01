'use client'

import { useState, useEffect } from 'react'
import { Calendar, DollarSign, TrendingUp, Save, RefreshCw } from 'lucide-react'

interface SeasonalPrice {
  date: string
  price: number
  type: 'base' | 'premium' | 'discount'
  reason?: string
}

interface SeasonalPricingCalendarProps {
  propertyId: string
  basePrice: number
  onPriceUpdate: (date: string, price: number) => void
}

export default function SeasonalPricingCalendar({ 
  propertyId, 
  basePrice, 
  onPriceUpdate 
}: SeasonalPricingCalendarProps) {
  const [selectedMonth, setSelectedMonth] = useState(new Date())
  const [seasonalPrices, setSeasonalPrices] = useState<SeasonalPrice[]>([])
  const [selectedDate, setSelectedDate] = useState<string>('')
  const [customPrice, setCustomPrice] = useState('')
  const [priceType, setPriceType] = useState<'base' | 'premium' | 'discount'>('base')
  const [reason, setReason] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  // Ensure seasonalPrices is always an array
  const safeSeasonalPrices = Array.isArray(seasonalPrices) ? seasonalPrices : []

  // Load seasonal pricing data
  useEffect(() => {
    loadSeasonalPricing()
  }, [propertyId, selectedMonth])

  const loadSeasonalPricing = async () => {
    try {
      setIsLoading(true)
      const response = await fetch(`/api/admin/seasonal-pricing/${propertyId}?month=${selectedMonth.toISOString()}`)
      
      if (response.ok) {
        const data = await response.json()
        // Ensure data is an array
        setSeasonalPrices(Array.isArray(data) ? data : [])
      } else {
        console.error('Failed to load seasonal pricing:', response.statusText)
        setSeasonalPrices([])
      }
    } catch (error) {
      console.error('Error loading seasonal pricing:', error)
      setSeasonalPrices([])
    } finally {
      setIsLoading(false)
    }
  }

  const saveSeasonalPrice = async () => {
    if (!selectedDate || !customPrice) return

    try {
      setIsLoading(true)
      const response = await fetch(`/api/admin/seasonal-pricing/${propertyId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          date: selectedDate,
          price: parseFloat(customPrice),
          type: priceType,
          reason
        })
      })

      if (response.ok) {
        await loadSeasonalPricing()
        onPriceUpdate(selectedDate, parseFloat(customPrice))
        setSelectedDate('')
        setCustomPrice('')
        setReason('')
      }
    } catch (error) {
      console.error('Error saving seasonal price:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const getPriceForDate = (date: string) => {
    const seasonalPrice = safeSeasonalPrices.find(sp => sp.date === date)
    return seasonalPrice ? seasonalPrice.price : basePrice
  }

  const getPriceTypeForDate = (date: string) => {
    const seasonalPrice = safeSeasonalPrices.find(sp => sp.date === date)
    return seasonalPrice ? seasonalPrice.type : 'base'
  }

  const generateCalendarDays = () => {
    const year = selectedMonth.getFullYear()
    const month = selectedMonth.getMonth()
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
      days.push({
        day,
        date: dateString,
        price: getPriceForDate(dateString),
        type: getPriceTypeForDate(dateString)
      })
    }
    
    return days
  }

  const formatPrice = (price: number) => {
    return `£${price.toFixed(0)}`
  }

  const getPriceColor = (type: string) => {
    switch (type) {
      case 'premium': return 'bg-red-100 text-red-800 border-red-200'
      case 'discount': return 'bg-green-100 text-green-800 border-green-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const calendarDays = generateCalendarDays()
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ]

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-black flex items-center gap-2">
          <Calendar className="w-5 h-5" />
          Seasonal Pricing Calendar
        </h3>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setSelectedMonth(new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() - 1))}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            ←
          </button>
          <span className="font-medium">
            {monthNames[selectedMonth.getMonth()]} {selectedMonth.getFullYear()}
          </span>
          <button
            onClick={() => setSelectedMonth(new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() + 1))}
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
            className={`p-2 text-center text-sm border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors ${
              day ? getPriceColor(day.type) : 'bg-transparent'
            } ${selectedDate === day?.date ? 'ring-2 ring-black' : ''}`}
            onClick={() => day && setSelectedDate(day.date)}
          >
            {day && (
              <div>
                <div className="font-medium">{day.day}</div>
                <div className="text-xs">{formatPrice(day.price)}</div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Price Controls */}
      {selectedDate && (
        <div className="border-t pt-6">
          <h4 className="font-medium text-black mb-4">
            Set Price for {new Date(selectedDate).toLocaleDateString()}
          </h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Custom Price
              </label>
              <input
                type="number"
                value={customPrice}
                onChange={(e) => setCustomPrice(e.target.value)}
                min="0"
                step="0.01"
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                placeholder={`Base: £${basePrice}`}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Price Type
              </label>
              <select
                value={priceType}
                onChange={(e) => setPriceType(e.target.value as any)}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              >
                <option value="base">Base Price</option>
                <option value="premium">Premium</option>
                <option value="discount">Discount</option>
              </select>
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Reason (Optional)
            </label>
            <input
              type="text"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              placeholder="e.g., Holiday weekend, Special event"
            />
          </div>

          <div className="flex gap-3 mt-4">
            <button
              onClick={saveSeasonalPrice}
              disabled={!customPrice || isLoading}
              className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isLoading ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              Save Price
            </button>
            <button
              onClick={() => setSelectedDate('')}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="mt-6 pt-4 border-t">
        <h4 className="font-medium text-black mb-3">Price Types</h4>
        <div className="flex flex-wrap gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-gray-100 border border-gray-200 rounded"></div>
            <span>Base Price</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-100 border border-red-200 rounded"></div>
            <span>Premium</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-100 border border-green-200 rounded"></div>
            <span>Discount</span>
          </div>
        </div>
      </div>
    </div>
  )
}
