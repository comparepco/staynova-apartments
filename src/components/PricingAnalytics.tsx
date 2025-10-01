'use client'

import { useState, useEffect } from 'react'
import { TrendingUp, TrendingDown, DollarSign, Calendar, BarChart3, Target } from 'lucide-react'

interface PricingAnalyticsProps {
  propertyId?: string
}

interface AnalyticsData {
  totalRevenue: number
  averagePrice: number
  priceChanges: number
  occupancyRate: number
  seasonalTrends: {
    month: string
    averagePrice: number
    bookings: number
  }[]
  topPerformingDays: {
    day: string
    averagePrice: number
    bookings: number
  }[]
}

export default function PricingAnalytics({ propertyId }: PricingAnalyticsProps) {
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [timeRange, setTimeRange] = useState('30d')

  useEffect(() => {
    loadAnalytics()
  }, [propertyId, timeRange])

  const loadAnalytics = async () => {
    try {
      setIsLoading(true)
      const url = propertyId 
        ? `/api/admin/analytics/pricing?propertyId=${propertyId}&range=${timeRange}`
        : `/api/admin/analytics/pricing?range=${timeRange}`
      
      const response = await fetch(url)
      
      if (response.ok) {
        const data = await response.json()
        setAnalytics(data)
      } else {
        console.error('Failed to load analytics:', response.statusText)
        setAnalytics(null)
      }
    } catch (error) {
      console.error('Error loading analytics:', error)
      setAnalytics(null)
    } finally {
      setIsLoading(false)
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: 'GBP'
    }).format(amount)
  }

  const formatPercentage = (value: number) => {
    return `${value > 0 ? '+' : ''}${value.toFixed(1)}%`
  }

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-center py-8">
          <div className="w-6 h-6 border-2 border-black border-t-transparent rounded-full animate-spin" />
        </div>
      </div>
    )
  }

  if (!analytics) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="text-center py-8 text-gray-500">
          No analytics data available
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-black flex items-center gap-2">
          <BarChart3 className="w-5 h-5" />
          Pricing Analytics
        </h3>
        <select
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-black"
        >
          <option value="7d">Last 7 days</option>
          <option value="30d">Last 30 days</option>
          <option value="90d">Last 90 days</option>
          <option value="1y">Last year</option>
        </select>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="p-2 bg-green-100 rounded-lg">
              <DollarSign className="w-4 h-4 text-green-600" />
            </div>
            <span className={`text-sm font-medium ${
              analytics.priceChanges >= 0 ? 'text-green-600' : 'text-red-600'
            }`}>
              {formatPercentage(analytics.priceChanges)}
            </span>
          </div>
          <div className="text-2xl font-bold text-black">{formatCurrency(analytics.totalRevenue)}</div>
          <div className="text-sm text-gray-600">Total Revenue</div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Target className="w-4 h-4 text-blue-600" />
            </div>
            <span className={`text-sm font-medium ${
              analytics.priceChanges >= 0 ? 'text-green-600' : 'text-red-600'
            }`}>
              {formatPercentage(analytics.priceChanges)}
            </span>
          </div>
          <div className="text-2xl font-bold text-black">{formatCurrency(analytics.averagePrice)}</div>
          <div className="text-sm text-gray-600">Average Price</div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Calendar className="w-4 h-4 text-purple-600" />
            </div>
            <span className="text-sm font-medium text-gray-600">
              {analytics.occupancyRate.toFixed(1)}%
            </span>
          </div>
          <div className="text-2xl font-bold text-black">{analytics.occupancyRate.toFixed(1)}%</div>
          <div className="text-sm text-gray-600">Occupancy Rate</div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="p-2 bg-orange-100 rounded-lg">
              <TrendingUp className="w-4 h-4 text-orange-600" />
            </div>
            <span className="text-sm font-medium text-gray-600">
              {analytics.seasonalTrends.length} months
            </span>
          </div>
          <div className="text-2xl font-bold text-black">
            {analytics.seasonalTrends.length > 0 
              ? formatCurrency(analytics.seasonalTrends[analytics.seasonalTrends.length - 1]?.averagePrice || 0)
              : '$0'
            }
          </div>
          <div className="text-sm text-gray-600">Current Trend</div>
        </div>
      </div>

      {/* Seasonal Trends Chart */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h4 className="text-lg font-semibold text-black mb-4">Seasonal Price Trends</h4>
        <div className="space-y-3">
          {analytics.seasonalTrends.map((trend, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="font-medium text-black">{trend.month}</span>
              </div>
              <div className="flex items-center gap-6 text-sm">
                <div className="text-right">
                  <div className="font-medium text-black">{formatCurrency(trend.averagePrice)}</div>
                  <div className="text-gray-600">avg price</div>
                </div>
                <div className="text-right">
                  <div className="font-medium text-black">{trend.bookings}</div>
                  <div className="text-gray-600">bookings</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Performing Days */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h4 className="text-lg font-semibold text-black mb-4">Top Performing Days</h4>
        <div className="space-y-3">
          {analytics.topPerformingDays.map((day, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center text-xs font-bold text-green-800">
                  {index + 1}
                </div>
                <span className="font-medium text-black">{day.day}</span>
              </div>
              <div className="flex items-center gap-6 text-sm">
                <div className="text-right">
                  <div className="font-medium text-black">{formatCurrency(day.averagePrice)}</div>
                  <div className="text-gray-600">avg price</div>
                </div>
                <div className="text-right">
                  <div className="font-medium text-black">{day.bookings}</div>
                  <div className="text-gray-600">bookings</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recommendations */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h4 className="text-lg font-semibold text-black mb-4">Pricing Recommendations</h4>
        <div className="space-y-3">
          {analytics.priceChanges < 0 && (
            <div className="flex items-start gap-3 p-3 bg-red-50 border border-red-200 rounded-lg">
              <TrendingDown className="w-5 h-5 text-red-600 mt-0.5" />
              <div>
                <div className="font-medium text-red-800">Price Optimization Opportunity</div>
                <div className="text-sm text-red-600">
                  Your prices have decreased by {Math.abs(analytics.priceChanges).toFixed(1)}%. 
                  Consider adjusting your pricing strategy to maximize revenue.
                </div>
              </div>
            </div>
          )}
          
          {analytics.occupancyRate < 70 && (
            <div className="flex items-start gap-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <Target className="w-5 h-5 text-yellow-600 mt-0.5" />
              <div>
                <div className="font-medium text-yellow-800">Low Occupancy Alert</div>
                <div className="text-sm text-yellow-600">
                  Your occupancy rate is {analytics.occupancyRate.toFixed(1)}%. 
                  Consider dynamic pricing to increase bookings.
                </div>
              </div>
            </div>
          )}

          {analytics.priceChanges > 5 && (
            <div className="flex items-start gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
              <TrendingUp className="w-5 h-5 text-green-600 mt-0.5" />
              <div>
                <div className="font-medium text-green-800">Great Performance!</div>
                <div className="text-sm text-green-600">
                  Your prices have increased by {analytics.priceChanges.toFixed(1)}%. 
                  Keep up the excellent pricing strategy!
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
