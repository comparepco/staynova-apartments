'use client'

import { useState } from 'react'
import { Star, MapPin, Users, Bed, Bath, Wifi, Car, Coffee } from 'lucide-react'
import Image from 'next/image'

interface Property {
  id: string
  title: string
  description: string
  address: string
  city: string
  state: string
  price: number
  maxGuests: number
  bedrooms: number
  bathrooms: number
  propertyType: string
  amenities: string[]
  images: string[]
  rating: number
  totalBookings: number
  status: string
}

interface MobilePropertyCardProps {
  property: Property
  onEdit?: (property: Property) => void
  onDelete?: (property: Property) => void
  showActions?: boolean
}

export default function MobilePropertyCard({ 
  property, 
  onEdit, 
  onDelete, 
  showActions = false 
}: MobilePropertyCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const getAmenityIcon = (amenity: string) => {
    switch (amenity.toLowerCase()) {
      case 'wifi':
        return <Wifi className="w-4 h-4" />
      case 'parking':
        return <Car className="w-4 h-4" />
      case 'kitchen':
        return <Coffee className="w-4 h-4" />
      default:
        return <Star className="w-4 h-4" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800'
      case 'inactive':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden mobile-card">
      {/* Image Carousel */}
      {property.images && property.images.length > 0 && (
        <div className="relative h-48 md:h-56">
          <Image
            src={property.images[currentImageIndex]}
            alt={property.title}
            fill
            className="object-cover"
          />
          
          {/* Image Navigation */}
          {property.images.length > 1 && (
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1">
              {property.images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-2 h-2 rounded-full ${
                    index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          )}

          {/* Status Badge */}
          <div className="absolute top-2 right-2">
            <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(property.status)}`}>
              {property.status}
            </span>
          </div>
        </div>
      )}

      {/* Content */}
      <div className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-black mb-1 line-clamp-1">
              {property.title}
            </h3>
            <div className="flex items-center text-gray-600 text-sm mb-2">
              <MapPin className="w-4 h-4 mr-1" />
              <span className="line-clamp-1">{property.address}, {property.city}</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xl font-bold text-black">£{property.price}</div>
            <div className="text-sm text-gray-600">per night</div>
          </div>
        </div>

        {/* Property Details */}
        <div className="flex items-center space-x-4 mb-3 text-sm text-gray-600">
          <div className="flex items-center">
            <Users className="w-4 h-4 mr-1" />
            <span>{property.maxGuests} guests</span>
          </div>
          <div className="flex items-center">
            <Bed className="w-4 h-4 mr-1" />
            <span>{property.bedrooms} bed{property.bedrooms !== 1 ? 's' : ''}</span>
          </div>
          <div className="flex items-center">
            <Bath className="w-4 h-4 mr-1" />
            <span>{property.bathrooms} bath{property.bathrooms !== 1 ? 's' : ''}</span>
          </div>
        </div>

        {/* Amenities */}
        {property.amenities && property.amenities.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {property.amenities.slice(0, 3).map((amenity, index) => (
              <div key={index} className="flex items-center text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded">
                {getAmenityIcon(amenity)}
                <span className="ml-1">{amenity}</span>
              </div>
            ))}
            {property.amenities.length > 3 && (
              <div className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                +{property.amenities.length - 3} more
              </div>
            )}
          </div>
        )}

        {/* Rating and Bookings */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
            <span className="text-sm font-medium">{property.rating}</span>
            <span className="text-sm text-gray-600 ml-1">({property.totalBookings} bookings)</span>
          </div>
        </div>

        {/* Actions */}
        {showActions && (
          <div className="flex space-x-2">
            <button
              onClick={() => onEdit?.(property)}
              className="flex-1 bg-black text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete?.(property)}
              className="px-4 py-2 text-red-600 hover:text-red-800 transition-colors text-sm font-medium"
            >
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
