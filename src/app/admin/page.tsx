'use client'

import { useState, useEffect } from 'react'
import Navigation from '@/components/Navigation'
import ProtectedRoute from '@/components/ProtectedRoute'
import AddPropertyForm from '@/components/AddPropertyForm'
import DynamicPricingManager from '@/components/DynamicPricingManager'
import SeasonalPricingCalendar from '@/components/SeasonalPricingCalendar'
import PricingAnalytics from '@/components/PricingAnalytics'
import ErrorBoundary from '@/components/ErrorBoundary'
import { 
  Home, 
  Users, 
  Calendar, 
  DollarSign,
  TrendingUp, 
  Plus, 
  Edit, 
  Trash2, 
  Eye,
  TrendingDown,
  Star,
  Loader2,
  X,
  Check,
  Clock
} from 'lucide-react'

interface Booking {
  id: string
  propertyName: string
  guestName: string
  checkIn: string
  checkOut: string
  total: number
  status: string
  createdAt?: string
  updatedAt?: string
  adminNotes?: string
}

interface Property {
  id: string
  title: string
  address: string
  price: number
  propertyType: string
  maxGuests: number
  bedrooms: number
  bathrooms: number
  status: string
  description?: string
  amenities?: string[]
  createdAt?: string
}

export default function AdminDashboard() {
  return (
    <ProtectedRoute requiredRole="ADMIN">
      <ErrorBoundary>
        <AdminDashboardContent />
      </ErrorBoundary>
    </ProtectedRoute>
  )
}

function AdminDashboardContent() {
  const [activeTab, setActiveTab] = useState('overview')
  const [stats, setStats] = useState({
    totalProperties: 0,
    totalBookings: 0,
    totalRevenue: 0,
    occupancyRate: 0,
    totalUsers: 0
  })
  const [recentBookings, setRecentBookings] = useState<Booking[]>([])
  const [properties, setProperties] = useState<Property[]>([])
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [showAddPropertyForm, setShowAddPropertyForm] = useState(false)
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null)
  const [showBookingModal, setShowBookingModal] = useState(false)
  const [showEditBookingModal, setShowEditBookingModal] = useState(false)
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null)
  const [showPropertyModal, setShowPropertyModal] = useState(false)
  const [showEditPropertyModal, setShowEditPropertyModal] = useState(false)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      
      // Fetch all data in parallel
      const [statsRes, bookingsRes, propertiesRes, usersRes] = await Promise.all([
        fetch('/api/admin/stats'),
        fetch('/api/admin/bookings'),
        fetch('/api/admin/properties'),
        fetch('/api/admin/users')
      ])

      const [statsData, bookingsData, propertiesData, usersData] = await Promise.all([
        statsRes.json(),
        bookingsRes.json(),
        propertiesRes.json(),
        usersRes.json()
      ])

      setStats(statsData)
      setRecentBookings(bookingsData)
      setProperties(propertiesData)
      setUsers(usersData)
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handlePropertyAdded = () => {
    // Refresh data after property is added
    fetchData()
  }

  const handleViewBooking = (booking: Booking) => {
    setSelectedBooking(booking)
    setShowBookingModal(true)
  }

  const handleEditBooking = (booking: Booking) => {
    setSelectedBooking(booking)
    setShowEditBookingModal(true)
  }

  const handleViewProperty = (property: Property) => {
    setSelectedProperty(property)
    setShowPropertyModal(true)
  }

  const handleEditProperty = (property: Property) => {
    setSelectedProperty(property)
    setShowEditPropertyModal(true)
  }

  const handleDeleteProperty = async (property: Property) => {
    if (confirm(`Are you sure you want to delete "${property.title}"? This action cannot be undone.`)) {
      try {
        const response = await fetch(`/api/admin/properties/${property.id}`, {
          method: 'DELETE'
        })
        
        if (response.ok) {
          // Refresh properties data
          const propertiesRes = await fetch('/api/admin/properties')
          const propertiesData = await propertiesRes.json()
          setProperties(propertiesData)
          alert('Property deleted successfully!')
        } else {
          const errorData = await response.json()
          alert(`Error: ${errorData.error}`)
        }
      } catch (error) {
        console.error('Error deleting property:', error)
        alert('Failed to delete property')
      }
    }
  }

  const handleBookingStatusUpdate = async (bookingId: string, newStatus: string, adminNotes?: string) => {
    try {
      const response = await fetch(`/api/admin/bookings/${bookingId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus, adminNotes })
      })
      
      if (response.ok) {
        // Refresh bookings data
        const bookingsRes = await fetch('/api/admin/bookings')
        const bookingsData = await bookingsRes.json()
        setRecentBookings(bookingsData)
        setShowEditBookingModal(false)
        
        // Show success message
        alert(`Booking ${newStatus} successfully!`)
      } else {
        const errorData = await response.json()
        alert(`Error: ${errorData.error}`)
      }
    } catch (error) {
      console.error('Error updating booking status:', error)
      alert('Failed to update booking status')
    }
  }

  const handleConfirmBooking = (booking: Booking) => {
    setSelectedBooking(booking)
    setShowEditBookingModal(true)
  }

  const handleRejectBooking = (booking: Booking) => {
    setSelectedBooking(booking)
    setShowEditBookingModal(true)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'cancelled':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getPropertyStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800'
      case 'inactive':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-black" />
              <p className="text-gray-600">Loading dashboard data...</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20 lg:pb-8">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-8">
        {/* Mobile Header */}
        <div className="mb-6 md:mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-black">Admin Dashboard</h1>
          <p className="text-gray-600 mt-2 text-sm md:text-base">Manage your properties and bookings</p>
        </div>

        {/* Mobile Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
          <div className="bg-white rounded-xl md:rounded-2xl shadow-lg p-4 md:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs md:text-sm font-medium text-gray-600">Properties</p>
                <p className="text-xl md:text-2xl font-bold text-black">{stats.totalProperties}</p>
              </div>
              <div className="w-8 h-8 md:w-12 md:h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Home className="w-4 h-4 md:w-6 md:h-6 text-blue-600" />
              </div>
            </div>
            <div className="flex items-center mt-1 md:mt-2">
              <span className="text-xs md:text-sm text-gray-500">Active</span>
            </div>
          </div>

          <div className="bg-white rounded-xl md:rounded-2xl shadow-lg p-4 md:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs md:text-sm font-medium text-gray-600">Bookings</p>
                <p className="text-xl md:text-2xl font-bold text-black">{stats.totalBookings}</p>
              </div>
              <div className="w-8 h-8 md:w-12 md:h-12 bg-green-100 rounded-full flex items-center justify-center">
                <Calendar className="w-4 h-4 md:w-6 md:h-6 text-green-600" />
              </div>
            </div>
            <div className="flex items-center mt-1 md:mt-2">
              <span className="text-xs md:text-sm text-gray-500">Total</span>
            </div>
          </div>

          <div className="bg-white rounded-xl md:rounded-2xl shadow-lg p-4 md:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs md:text-sm font-medium text-gray-600">Revenue</p>
                <p className="text-lg md:text-2xl font-bold text-black">£{stats.totalRevenue.toLocaleString()}</p>
              </div>
              <div className="w-8 h-8 md:w-12 md:h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                <DollarSign className="w-4 h-4 md:w-6 md:h-6 text-yellow-600" />
              </div>
            </div>
            <div className="flex items-center mt-1 md:mt-2">
              <span className="text-xs md:text-sm text-gray-500">Total</span>
            </div>
          </div>

          <div className="bg-white rounded-xl md:rounded-2xl shadow-lg p-4 md:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs md:text-sm font-medium text-gray-600">Occupancy</p>
                <p className="text-xl md:text-2xl font-bold text-black">{stats.occupancyRate}%</p>
              </div>
              <div className="w-8 h-8 md:w-12 md:h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <Users className="w-4 h-4 md:w-6 md:h-6 text-purple-600" />
              </div>
            </div>
            <div className="flex items-center mt-1 md:mt-2">
              <span className="text-xs md:text-sm text-gray-500">Rate</span>
            </div>
          </div>
        </div>

        {/* Mobile Tabs */}
        <div className="bg-white rounded-xl md:rounded-2xl shadow-lg">
          <div className="border-b border-gray-200">
            <nav className="flex overflow-x-auto px-4 md:px-6">
              {[
                { id: 'overview', label: 'Overview', icon: Home },
                { id: 'properties', label: 'Properties', icon: Home },
                { id: 'pricing', label: 'Pricing', icon: TrendingUp },
                { id: 'bookings', label: 'Bookings', icon: Calendar },
                { id: 'users', label: 'Users', icon: Users }
              ].map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 py-3 px-2 md:px-4 border-b-2 font-medium text-xs md:text-sm whitespace-nowrap ${
                      activeTab === tab.id
                        ? 'border-black text-black'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="hidden sm:inline">{tab.label}</span>
                  </button>
                )
              })}
            </nav>
          </div>

          <div className="p-4 md:p-6">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-black">Recent Bookings</h2>
                  <button className="text-black hover:text-gray-600 text-sm font-medium">
                    View all
                  </button>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Property
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Guest
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Dates
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Total
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {recentBookings.length > 0 ? (
                        recentBookings.map((booking: any) => (
                          <tr key={booking.id}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-black">
                              {booking.propertyName || 'N/A'}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                              {booking.guestName || 'N/A'}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                              {booking.checkIn} - {booking.checkOut}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                              £{booking.total || 0}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(booking.status)}`}>
                                {booking.status || 'pending'}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                              <div className="flex items-center gap-1">
                                <button 
                                  onClick={() => handleViewBooking(booking)}
                                  className="hover:text-black p-1 rounded hover:bg-gray-100 transition-colors"
                                  title="View booking details"
                                >
                                  <Eye className="w-4 h-4" />
                                </button>
                                {booking.status === 'pending' && (
                                  <>
                                    <button 
                                      onClick={() => handleConfirmBooking(booking)}
                                      className="hover:text-green-600 p-1 rounded hover:bg-green-50 transition-colors"
                                      title="Confirm booking"
                                    >
                                      <Check className="w-4 h-4" />
                                    </button>
                                    <button 
                                      onClick={() => handleRejectBooking(booking)}
                                      className="hover:text-red-600 p-1 rounded hover:bg-red-50 transition-colors"
                                      title="Reject booking"
                                    >
                                      <X className="w-4 h-4" />
                                    </button>
                                  </>
                                )}
                                <button 
                                  onClick={() => handleEditBooking(booking)}
                                  className="hover:text-black p-1 rounded hover:bg-gray-100 transition-colors"
                                  title="Edit booking"
                                >
                                  <Edit className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={6} className="px-6 py-4 text-center text-gray-500">
                            No bookings found
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'properties' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-black">Properties</h2>
                  <button 
                    onClick={() => setShowAddPropertyForm(true)}
                    className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Add Property
                  </button>
                </div>
                
                {properties.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {properties.map((property: any) => (
                      <div key={property.id} className="bg-gray-50 rounded-2xl p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-lg font-semibold text-black">{property.title || 'Untitled Property'}</h3>
                            <p className="text-gray-600 text-sm">{property.address || 'No address'}</p>
                          </div>
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPropertyStatusColor(property.status || 'active')}`}>
                            {property.status || 'active'}
                          </span>
                        </div>
                        
                        <div className="space-y-2 mb-4">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Price</span>
                            <span className="font-semibold text-black">£{property.price || 0}/night</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Type</span>
                            <span className="font-semibold text-black">{property.type || 'Apartment'}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Guests</span>
                            <span className="font-semibold text-black">{property.maxGuests || 'N/A'}</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <button 
                            onClick={() => handleEditProperty(property)}
                            className="flex-1 bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition-colors text-sm font-medium"
                          >
                            <Edit className="w-4 h-4 inline mr-1" />
                            Edit
                          </button>
                          <button 
                            onClick={() => handleViewProperty(property)}
                            className="px-3 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                            title="View property details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => handleDeleteProperty(property)}
                            className="px-3 py-2 text-red-600 hover:text-red-800 transition-colors"
                            title="Delete property"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Home className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-600 mb-2">No Properties Found</h3>
                    <p className="text-gray-500 mb-4">Get started by adding your first property</p>
                    <button className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors">
                      Add Property
                    </button>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'pricing' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-black">Dynamic Pricing</h2>
                </div>
                
                <DynamicPricingManager
                  properties={properties.map((p: any) => ({
                    id: p.id,
                    title: p.title || 'Untitled Property',
                    basePrice: p.basePrice || p.price || 0,
                    currentPrice: p.currentPrice || p.price || 0
                  }))}
                  onPricingUpdate={(propertyId, newPrice) => {
                    // Update property price
                    const updatedProperties = properties.map((p: any) => 
                      p.id === propertyId ? { ...p, currentPrice: newPrice } : p
                    )
                    setProperties(updatedProperties as any)
                  }}
                  onBulkUpdate={async (updates) => {
                    try {
                      const response = await fetch('/api/admin/bulk-pricing', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ updates })
                      })
                      
                      if (response.ok) {
                        // Refresh properties data
                        fetchData()
                      }
                    } catch (error) {
                      console.error('Error updating bulk pricing:', error)
                    }
                  }}
                />

                {/* Pricing Analytics */}
                <PricingAnalytics />

                {/* Seasonal Pricing Calendar for each property */}
                {properties.length > 0 && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-black">Seasonal Pricing</h3>
                    {properties.slice(0, 3).map((property: any) => (
                      <SeasonalPricingCalendar
                        key={property.id}
                        propertyId={property.id}
                        basePrice={property.basePrice || property.price || 0}
                        onPriceUpdate={(date, price) => {
                          console.log(`Updated price for ${property.title} on ${date}: $${price}`)
                        }}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'bookings' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-black">All Bookings</h2>
                  <div className="flex items-center gap-2">
                    <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm">
                      <option>All Status</option>
                      <option>Confirmed</option>
                      <option>Pending</option>
                      <option>Cancelled</option>
                    </select>
                    <input
                      type="date"
                      className="border border-gray-200 rounded-lg px-3 py-2 text-sm"
                      placeholder="Filter by date"
                    />
                  </div>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Booking ID
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Property
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Guest
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Check-in
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Check-out
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Total
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {recentBookings.length > 0 ? (
                        recentBookings.map((booking: any) => (
                          <tr key={booking.id}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-black">
                              #{booking.id}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                              {booking.propertyName || 'N/A'}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                              {booking.guestName || 'N/A'}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                              {booking.checkIn || 'N/A'}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                              {booking.checkOut || 'N/A'}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                              £{booking.total || 0}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(booking.status || 'pending')}`}>
                                {booking.status || 'pending'}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                              <div className="flex items-center gap-1">
                                <button 
                                  onClick={() => handleViewBooking(booking)}
                                  className="hover:text-black p-1 rounded hover:bg-gray-100 transition-colors"
                                  title="View booking details"
                                >
                                  <Eye className="w-4 h-4" />
                                </button>
                                {booking.status === 'pending' && (
                                  <>
                                    <button 
                                      onClick={() => handleConfirmBooking(booking)}
                                      className="hover:text-green-600 p-1 rounded hover:bg-green-50 transition-colors"
                                      title="Confirm booking"
                                    >
                                      <Check className="w-4 h-4" />
                                    </button>
                                    <button 
                                      onClick={() => handleRejectBooking(booking)}
                                      className="hover:text-red-600 p-1 rounded hover:bg-red-50 transition-colors"
                                      title="Reject booking"
                                    >
                                      <X className="w-4 h-4" />
                                    </button>
                                  </>
                                )}
                                <button 
                                  onClick={() => handleEditBooking(booking)}
                                  className="hover:text-black p-1 rounded hover:bg-gray-100 transition-colors"
                                  title="Edit booking"
                                >
                                  <Edit className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={8} className="px-6 py-4 text-center text-gray-500">
                            No bookings found
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'users' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-black">Users</h2>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      placeholder="Search users..."
                      className="border border-gray-200 rounded-lg px-3 py-2 text-sm"
                    />
                    <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm">
                      <option>All Roles</option>
                      <option>Admin</option>
                      <option>Customer</option>
                      <option>Host</option>
                    </select>
                  </div>
                </div>
                
                {users.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Name
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Email
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Role
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Created
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {users.map((user: any) => (
                          <tr key={user.id}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-black">
                              {user.name || 'N/A'}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                              {user.email || 'N/A'}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                                user.role === 'ADMIN' ? 'bg-purple-100 text-purple-800' :
                                user.role === 'HOST' ? 'bg-blue-100 text-blue-800' :
                                'bg-gray-100 text-gray-800'
                              }`}>
                                {user.role || 'CUSTOMER'}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                              {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                              <button className="hover:text-black mr-2">
                                <Eye className="w-4 h-4" />
                              </button>
                              <button className="hover:text-black">
                                <Edit className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-600 mb-2">No Users Found</h3>
                    <p className="text-gray-500">Users will appear here once they register</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Add Property Form Modal */}
      <AddPropertyForm
        isOpen={showAddPropertyForm}
        onClose={() => setShowAddPropertyForm(false)}
        onSuccess={handlePropertyAdded}
      />

      {/* View Booking Modal */}
      {showBookingModal && selectedBooking && (
        <div className="fixed inset-0 bg-white/20 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-black">Booking Details</h2>
              <button
                onClick={() => setShowBookingModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-black mb-4">Booking Information</h3>
                  <div className="space-y-3">
                    <div>
                      <span className="text-sm text-gray-600">Booking ID:</span>
                      <p className="font-medium">#{selectedBooking.id}</p>
                    </div>
                    <div>
                      <span className="text-sm text-gray-600">Property:</span>
                      <p className="font-medium">{selectedBooking.propertyName || 'N/A'}</p>
                    </div>
                    <div>
                      <span className="text-sm text-gray-600">Guest:</span>
                      <p className="font-medium">{selectedBooking.guestName || 'N/A'}</p>
                    </div>
                    <div>
                      <span className="text-sm text-gray-600">Check-in:</span>
                      <p className="font-medium">{selectedBooking.checkIn || 'N/A'}</p>
                    </div>
                    <div>
                      <span className="text-sm text-gray-600">Check-out:</span>
                      <p className="font-medium">{selectedBooking.checkOut || 'N/A'}</p>
                    </div>
                    <div>
                      <span className="text-sm text-gray-600">Total:</span>
                      <p className="font-medium text-lg">£{selectedBooking.total || 0}</p>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-black mb-4">Status</h3>
                  <div className="flex items-center gap-2 mb-4">
                    <span className={`px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(selectedBooking.status)}`}>
                      {selectedBooking.status || 'pending'}
                    </span>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <span className="text-sm text-gray-600">Created:</span>
                      <p className="font-medium">{selectedBooking.createdAt ? new Date(selectedBooking.createdAt).toLocaleDateString() : 'N/A'}</p>
                    </div>
                    <div>
                      <span className="text-sm text-gray-600">Last Updated:</span>
                      <p className="font-medium">{selectedBooking.updatedAt ? new Date(selectedBooking.updatedAt).toLocaleDateString() : 'N/A'}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200">
              <button
                onClick={() => setShowBookingModal(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setShowBookingModal(false)
                  handleEditBooking(selectedBooking)
                }}
                className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors"
              >
                Edit Booking
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Booking Modal */}
      {showEditBookingModal && selectedBooking && (
        <div className="fixed inset-0 bg-white/20 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-black">Manage Booking</h2>
              <button
                onClick={() => setShowEditBookingModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <div className="mb-6">
                <p className="text-sm text-gray-600 mb-2">Booking #{selectedBooking.id}</p>
                <p className="font-medium text-lg">{selectedBooking.propertyName}</p>
                <p className="text-sm text-gray-600">{selectedBooking.guestName}</p>
                <p className="text-sm text-gray-600">
                  {selectedBooking.checkIn} - {selectedBooking.checkOut}
                </p>
              </div>
              
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Status
                </label>
                <select 
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
                  defaultValue={selectedBooking.status}
                  onChange={(e) => {
                    const newStatus = e.target.value
                    handleBookingStatusUpdate(selectedBooking.id, newStatus)
                  }}
                >
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="cancelled">Cancelled</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Admin Notes (Optional)
                </label>
                <textarea
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
                  rows={3}
                  placeholder="Add notes about this booking..."
                  onChange={(e) => {
                    // Store admin notes for when status is updated
                    selectedBooking.adminNotes = e.target.value
                  }}
                />
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    handleBookingStatusUpdate(selectedBooking.id, 'confirmed')
                  }}
                  className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                >
                  <Check className="w-4 h-4" />
                  Confirm Booking
                </button>
                <button
                  onClick={() => {
                    handleBookingStatusUpdate(selectedBooking.id, 'rejected')
                  }}
                  className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
                >
                  <X className="w-4 h-4" />
                  Reject Booking
                </button>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200">
              <button
                onClick={() => setShowEditBookingModal(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Property Modal */}
      {showPropertyModal && selectedProperty && (
        <div className="fixed inset-0 bg-white/20 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-black">Property Details</h2>
              <button
                onClick={() => setShowPropertyModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-black mb-4">Property Information</h3>
                  <div className="space-y-3">
                    <div>
                      <span className="text-sm text-gray-600">Title:</span>
                      <p className="font-medium">{selectedProperty.title || 'N/A'}</p>
                    </div>
                    <div>
                      <span className="text-sm text-gray-600">Address:</span>
                      <p className="font-medium">{selectedProperty.address || 'N/A'}</p>
                    </div>
                    <div>
                      <span className="text-sm text-gray-600">Price:</span>
                      <p className="font-medium text-lg">£{selectedProperty.price || 0}/night</p>
                    </div>
                    <div>
                      <span className="text-sm text-gray-600">Type:</span>
                      <p className="font-medium">{selectedProperty.propertyType || 'Apartment'}</p>
                    </div>
                    <div>
                      <span className="text-sm text-gray-600">Max Guests:</span>
                      <p className="font-medium">{selectedProperty.maxGuests || 'N/A'}</p>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-black mb-4">Property Details</h3>
                  <div className="space-y-3">
                    <div>
                      <span className="text-sm text-gray-600">Bedrooms:</span>
                      <p className="font-medium">{selectedProperty.bedrooms || 'N/A'}</p>
                    </div>
                    <div>
                      <span className="text-sm text-gray-600">Bathrooms:</span>
                      <p className="font-medium">{selectedProperty.bathrooms || 'N/A'}</p>
                    </div>
                    <div>
                      <span className="text-sm text-gray-600">Status:</span>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPropertyStatusColor(selectedProperty.status || 'active')}`}>
                        {selectedProperty.status || 'active'}
                      </span>
                    </div>
                    <div>
                      <span className="text-sm text-gray-600">Created:</span>
                      <p className="font-medium">{selectedProperty.createdAt ? new Date(selectedProperty.createdAt).toLocaleDateString() : 'N/A'}</p>
                    </div>
                  </div>
                </div>
              </div>
              {selectedProperty.description && (
                <div>
                  <h3 className="text-lg font-semibold text-black mb-2">Description</h3>
                  <p className="text-gray-700">{selectedProperty.description}</p>
                </div>
              )}
              {selectedProperty.amenities && selectedProperty.amenities.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-black mb-2">Amenities</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProperty.amenities.map((amenity: string) => (
                      <span key={amenity} className="px-2 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200">
              <button
                onClick={() => setShowPropertyModal(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setShowPropertyModal(false)
                  handleEditProperty(selectedProperty)
                }}
                className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors"
              >
                Edit Property
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Property Modal */}
      {showEditPropertyModal && selectedProperty && (
        <div className="fixed inset-0 bg-white/20 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-black">Edit Property</h2>
              <button
                onClick={() => setShowEditPropertyModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <div className="mb-4">
                <p className="text-sm text-gray-600 mb-2">Property</p>
                <p className="font-medium">{selectedProperty.title}</p>
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Status
                </label>
                <select 
                  id="edit-status"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
                  defaultValue={selectedProperty.status || 'active'}
                >
                  <option value="active">Active</option>
                  <option value="maintenance">Maintenance</option>
                  <option value="rented">Rented</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Price per Night (£)
                </label>
                <input
                  id="edit-price"
                  type="number"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
                  defaultValue={selectedProperty.price}
                  placeholder="Enter price"
                />
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200">
              <button
                onClick={() => setShowEditPropertyModal(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={async () => {
                  const status = (document.getElementById('edit-status') as HTMLSelectElement)?.value;
                  const price = (document.getElementById('edit-price') as HTMLInputElement)?.value;
                  
                  try {
                    const response = await fetch(`/api/admin/properties/${selectedProperty.id}`, {
                      method: 'PATCH',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ 
                        status, 
                        price: parseFloat(price)
                      })
                    });
                    
                    if (response.ok) {
                      // Refresh properties data
                      const propertiesRes = await fetch('/api/admin/properties');
                      const propertiesData = await propertiesRes.json();
                      setProperties(propertiesData);
                      setShowEditPropertyModal(false);
                      alert('Property updated successfully!');
                    } else {
                      const errorData = await response.json();
                      alert(`Error: ${errorData.error}`);
                    }
                  } catch (error) {
                    console.error('Error updating property:', error);
                    alert('Failed to update property');
                  }
                }}
                className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
