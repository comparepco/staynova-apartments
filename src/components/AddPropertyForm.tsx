'use client'

import { useState } from 'react'
import { X, Upload, MapPin, DollarSign, Users, Home, Calendar, Star, CreditCard } from 'lucide-react'
import StripePaymentForm from './StripePaymentForm'

interface PropertyFormData {
  title: string
  description: string
  address: string
  city: string
  state: string
  zipCode: string
  price: number
  maxGuests: number
  bedrooms: number
  bathrooms: number
  propertyType: string
  amenities: string[]
  images: File[]
  // Pricing fields
  basePrice: number
  cleaningFee: number
  securityDeposit: number
  serviceFee: number
  vatRate: number
  currency: string
  minimumStay: number
  maximumStay: number
  cancellationPolicy: string
  // Additional fees
  extraGuestFee: number
  petFee: number
  lateCheckoutFee: number
  earlyCheckinFee: number
}

interface AddPropertyFormProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
}

export default function AddPropertyForm({ isOpen, onClose, onSuccess }: AddPropertyFormProps) {
  const [formData, setFormData] = useState<PropertyFormData>({
    title: '',
    description: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    price: 0,
    maxGuests: 1,
    bedrooms: 1,
    bathrooms: 1,
    propertyType: 'apartment',
    amenities: [],
    images: [],
    // Pricing fields
    basePrice: 0,
    cleaningFee: 0,
    securityDeposit: 0,
    serviceFee: 0,
    vatRate: 20,
    currency: 'USD',
    minimumStay: 1,
    maximumStay: 30,
    cancellationPolicy: 'moderate',
    // Additional fees
    extraGuestFee: 0,
    petFee: 0,
    lateCheckoutFee: 0,
    earlyCheckinFee: 0,
  })

  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [previewImages, setPreviewImages] = useState<string[]>([])
  const [showPayment, setShowPayment] = useState(false)
  const [paymentSuccess, setPaymentSuccess] = useState(false)

  // Pricing calculations
  const calculateTotalPrice = () => {
    const basePrice = formData.basePrice || 0
    const cleaningFee = formData.cleaningFee || 0
    const serviceFee = formData.serviceFee || 0
    const subtotal = basePrice + cleaningFee + serviceFee
    const vatAmount = (subtotal * (formData.vatRate || 0)) / 100
    return subtotal + vatAmount
  }

  const calculateVATAmount = () => {
    const basePrice = formData.basePrice || 0
    const cleaningFee = formData.cleaningFee || 0
    const serviceFee = formData.serviceFee || 0
    const subtotal = basePrice + cleaningFee + serviceFee
    return (subtotal * (formData.vatRate || 0)) / 100
  }

  const handlePaymentSuccess = (paymentIntent: any) => {
    setPaymentSuccess(true)
    setShowPayment(false)
    // Proceed with property creation after successful payment
    handlePropertyCreation()
  }

  const handlePaymentError = (error: string) => {
    setError(`Payment failed: ${error}`)
    setShowPayment(false)
  }

  const handlePropertyCreation = async () => {
    try {
      setIsLoading(true)
      
      const data = new FormData()
      
      // Add all form data
      Object.entries(formData).forEach(([key, value]) => {
        if (key === 'amenities') {
          formData.amenities.forEach(amenity => data.append('amenities', amenity))
        } else if (key === 'images') {
          formData.images.forEach((file, index) => {
            data.append(`image_${index}`, file)
          })
        } else {
          data.append(key, value.toString())
        }
      })

      const response = await fetch('/api/admin/properties', {
        method: 'POST',
        body: data,
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'Failed to add property')
      }

      // Reset form
      setFormData({
        title: '',
        description: '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
        price: 0,
        maxGuests: 1,
        bedrooms: 1,
        bathrooms: 1,
        propertyType: 'apartment',
        amenities: [],
        images: [],
        basePrice: 0,
        cleaningFee: 0,
        securityDeposit: 0,
        serviceFee: 0,
        vatRate: 20,
        currency: 'USD',
        minimumStay: 1,
        maximumStay: 30,
        cancellationPolicy: 'moderate',
        extraGuestFee: 0,
        petFee: 0,
        lateCheckoutFee: 0,
        earlyCheckinFee: 0,
      })
      setPreviewImages([])
      setPaymentSuccess(false)
      
      onSuccess()
      onClose()
    } catch (error: any) {
      setError(error.message || 'Something went wrong. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const propertyTypes = [
    { value: 'apartment', label: 'Apartment' },
    { value: 'house', label: 'House' },
    { value: 'condo', label: 'Condo' },
    { value: 'studio', label: 'Studio' },
    { value: 'loft', label: 'Loft' }
  ]

  const availableAmenities = [
    'WiFi', 'Kitchen', 'Parking', 'Pool', 'Gym', 'Balcony', 'Garden', 'Air Conditioning',
    'Heating', 'Washer', 'Dryer', 'TV', 'Workspace', 'Pet Friendly', 'Smoking Allowed'
  ]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === 'price' || name === 'maxGuests' || name === 'bedrooms' || name === 'bathrooms' 
        ? Number(value) 
        : value
    }))
  }

  const handleAmenityToggle = (amenity: string) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }))
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    if (files.length > 0) {
      setFormData(prev => ({
        ...prev,
        images: [...prev.images, ...files]
      }))
      
      // Create preview URLs
      const newPreviews = files.map(file => URL.createObjectURL(file))
      setPreviewImages(prev => [...prev, ...newPreviews])
    }
  }

  const removeImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }))
    setPreviewImages(prev => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    // Validate required fields
    if (!formData.title || !formData.description || !formData.address || !formData.basePrice) {
      setError('Please fill in all required fields')
      return
    }

    // Show payment form if there's a cost
    if (calculateTotalPrice() > 0) {
      setShowPayment(true)
    } else {
      // No payment required, proceed directly
      handlePropertyCreation()
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-white/20 backdrop-blur-sm flex items-center justify-center z-50 p-2 md:p-4">
      <div className="bg-white rounded-xl md:rounded-2xl shadow-2xl w-full max-w-4xl max-h-[95vh] md:max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-4 md:px-6 py-3 md:py-4 flex items-center justify-between">
          <h2 className="text-xl md:text-2xl font-bold text-black">Add New Property</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 md:p-6 space-y-4 md:space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-red-600">{error}</p>
            </div>
          )}

          {/* Basic Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-black flex items-center gap-2">
              <Home className="w-5 h-5" />
              Basic Information
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Property Title *
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  placeholder="Enter property title"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Property Type *
                </label>
                <select
                  name="propertyType"
                  value={formData.propertyType}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                >
                  {propertyTypes.map(type => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                required
                rows={4}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                placeholder="Describe your property..."
              />
            </div>
          </div>

          {/* Location */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-black flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              Location
            </h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Street Address *
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                placeholder="Enter street address"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  City *
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  placeholder="City"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  State *
                </label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  placeholder="State"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  ZIP Code *
                </label>
                <input
                  type="text"
                  name="zipCode"
                  value={formData.zipCode}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  placeholder="ZIP Code"
                />
              </div>
            </div>
          </div>

          {/* Pricing & Capacity */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-black flex items-center gap-2">
              <DollarSign className="w-5 h-5" />
              Pricing & Capacity
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Base Price per Night (£) *
                </label>
                <input
                  type="number"
                  name="basePrice"
                  value={formData.basePrice}
                  onChange={handleInputChange}
                  required
                  min="0"
                  step="0.01"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  placeholder="0.00"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Max Guests *
                </label>
                <input
                  type="number"
                  name="maxGuests"
                  value={formData.maxGuests}
                  onChange={handleInputChange}
                  required
                  min="1"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  placeholder="1"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Bedrooms *
                </label>
                <input
                  type="number"
                  name="bedrooms"
                  value={formData.bedrooms}
                  onChange={handleInputChange}
                  required
                  min="0"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  placeholder="1"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Bathrooms *
                </label>
                <input
                  type="number"
                  name="bathrooms"
                  value={formData.bathrooms}
                  onChange={handleInputChange}
                  required
                  min="1"
                  step="0.5"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  placeholder="1"
                />
              </div>
            </div>
          </div>

          {/* Comprehensive Pricing */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-black flex items-center gap-2">
              <DollarSign className="w-5 h-5" />
              Detailed Pricing
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cleaning Fee (£)
                </label>
                <input
                  type="number"
                  name="cleaningFee"
                  value={formData.cleaningFee}
                  onChange={handleInputChange}
                  min="0"
                  step="0.01"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  placeholder="0.00"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Security Deposit (£)
                </label>
                <input
                  type="number"
                  name="securityDeposit"
                  value={formData.securityDeposit}
                  onChange={handleInputChange}
                  min="0"
                  step="0.01"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  placeholder="0.00"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Service Fee (£)
                </label>
                <input
                  type="number"
                  name="serviceFee"
                  value={formData.serviceFee}
                  onChange={handleInputChange}
                  min="0"
                  step="0.01"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  placeholder="0.00"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  VAT Rate (%)
                </label>
                <input
                  type="number"
                  name="vatRate"
                  value={formData.vatRate}
                  onChange={handleInputChange}
                  min="0"
                  max="100"
                  step="0.01"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  placeholder="20"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Extra Guest Fee (£)
                </label>
                <input
                  type="number"
                  name="extraGuestFee"
                  value={formData.extraGuestFee}
                  onChange={handleInputChange}
                  min="0"
                  step="0.01"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  placeholder="0.00"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Pet Fee (£)
                </label>
                <input
                  type="number"
                  name="petFee"
                  value={formData.petFee}
                  onChange={handleInputChange}
                  min="0"
                  step="0.01"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  placeholder="0.00"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Late Checkout Fee (£)
                </label>
                <input
                  type="number"
                  name="lateCheckoutFee"
                  value={formData.lateCheckoutFee}
                  onChange={handleInputChange}
                  min="0"
                  step="0.01"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  placeholder="0.00"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Early Check-in Fee (£)
                </label>
                <input
                  type="number"
                  name="earlyCheckinFee"
                  value={formData.earlyCheckinFee}
                  onChange={handleInputChange}
                  min="0"
                  step="0.01"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  placeholder="0.00"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Minimum Stay (nights)
                </label>
                <input
                  type="number"
                  name="minimumStay"
                  value={formData.minimumStay}
                  onChange={handleInputChange}
                  min="1"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  placeholder="1"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Maximum Stay (nights)
                </label>
                <input
                  type="number"
                  name="maximumStay"
                  value={formData.maximumStay}
                  onChange={handleInputChange}
                  min="1"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  placeholder="30"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Currency
                </label>
                <select
                  name="currency"
                  value={formData.currency}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                >
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                  <option value="CAD">CAD (C$)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Cancellation Policy
              </label>
              <select
                name="cancellationPolicy"
                value={formData.cancellationPolicy}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              >
                <option value="flexible">Flexible - Free cancellation up to 24h before check-in</option>
                <option value="moderate">Moderate - Free cancellation up to 5 days before check-in</option>
                <option value="strict">Strict - Free cancellation up to 7 days before check-in</option>
                <option value="super_strict">Super Strict - No free cancellation</option>
              </select>
            </div>

            {/* Price Summary */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="text-lg font-semibold text-black mb-3">Price Summary</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Base Price:</span>
                  <span className="font-medium">£{formData.basePrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Cleaning Fee:</span>
                  <span className="font-medium">£{formData.cleaningFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Service Fee:</span>
                  <span className="font-medium">£{formData.serviceFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal:</span>
                  <span className="font-medium">£{(formData.basePrice + formData.cleaningFee + formData.serviceFee).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">VAT ({formData.vatRate}%):</span>
                  <span className="font-medium">£{calculateVATAmount().toFixed(2)}</span>
                </div>
                <div className="border-t pt-2">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total Price:</span>
                    <span>£{calculateTotalPrice().toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Amenities */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-black flex items-center gap-2">
              <Star className="w-5 h-5" />
              Amenities
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {availableAmenities.map(amenity => (
                <label key={amenity} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.amenities.includes(amenity)}
                    onChange={() => handleAmenityToggle(amenity)}
                    className="w-4 h-4 text-black border-gray-300 rounded focus:ring-black"
                  />
                  <span className="text-sm text-gray-700">{amenity}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Images */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-black flex items-center gap-2">
              <Upload className="w-5 h-5" />
              Property Images
            </h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Upload Images (up to 10 images)
              </label>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageUpload}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            {previewImages.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {previewImages.map((preview, index) => (
                  <div key={index} className="relative">
                    <img
                      src={preview}
                      alt={`Preview ${index + 1}`}
                      className="w-full h-24 object-cover rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Submit Button */}
          <div className="flex items-center justify-end gap-4 pt-6 border-t border-gray-200">
            {/* Payment Section */}
            {showPayment && (
              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold text-black flex items-center gap-2 mb-4">
                  <CreditCard className="w-5 h-5" />
                  Payment Required
                </h3>
                <p className="text-gray-600 mb-4">
                  A one-time setup fee is required to list your property on our platform.
                </p>
                <StripePaymentForm
                  amount={calculateTotalPrice()}
                  currency={formData.currency}
                  onSuccess={handlePaymentSuccess}
                  onError={handlePaymentError}
                  propertyTitle={formData.title}
                />
              </div>
            )}

            {/* Success Message */}
            {paymentSuccess && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <span className="text-green-800 font-medium">Payment successful! Creating your property...</span>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 text-gray-600 hover:text-gray-800 transition-colors"
              disabled={isLoading}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading || showPayment}
              className="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Creating...
                </>
              ) : showPayment ? (
                <>
                  <CreditCard className="w-4 h-4" />
                  Proceed to Payment
                </>
              ) : (
                'Create Property'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
