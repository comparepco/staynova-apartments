import Link from 'next/link'
import { Star, MapPin } from 'lucide-react'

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
}

interface PropertyCardProps {
  property: Property
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const imageUrl = property.images && property.images.length > 0 
    ? property.images[0] 
    : '/api/placeholder/400/300'

  return (
    <Link href={`/properties/${property.id}`} className="block">
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
        <div className="h-64 bg-gray-200 relative">
          <img 
            src={imageUrl} 
            alt={property.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement
              target.src = '/api/placeholder/400/300'
            }}
          />
          <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-sm font-medium">
            £{property.price}/night
          </div>
        </div>
        <div className="p-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-2xl font-semibold text-black">{property.title}</h3>
            <div className="flex items-center gap-1">
              <Star className="w-5 h-5 text-yellow-400 fill-current" />
              <span className="text-lg text-gray-600 font-medium">{property.rating || 4.5}</span>
            </div>
          </div>
          <p className="text-gray-600 mb-6 text-lg">
            {property.bedrooms} bedroom{property.bedrooms !== 1 ? 's' : ''} • {property.bathrooms} bathroom{property.bathrooms !== 1 ? 's' : ''} • {property.guests} guest{property.guests !== 1 ? 's' : ''}
          </p>
          <div className="flex items-center gap-2 text-gray-500 text-base">
            <MapPin className="w-4 h-4" />
            <span>{property.city} • {property.state}</span>
          </div>
        </div>
      </div>
    </Link>
  )
}