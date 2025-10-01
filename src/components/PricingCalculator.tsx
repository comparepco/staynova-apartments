'use client'

import { useState } from 'react'
import { Calculator, DollarSign, Percent, Plus, Minus } from 'lucide-react'

interface PricingCalculatorProps {
  basePrice: number
  cleaningFee: number
  serviceFee: number
  vatRate: number
  currency: string
  nights: number
  guests: number
  extraGuestFee?: number
  petFee?: number
  onPriceChange?: (totalPrice: number) => void
}

export default function PricingCalculator({
  basePrice,
  cleaningFee,
  serviceFee,
  vatRate,
  currency,
  nights,
  guests,
  extraGuestFee = 0,
  petFee = 0,
  onPriceChange
}: PricingCalculatorProps) {
  const [showBreakdown, setShowBreakdown] = useState(false)

  const calculateSubtotal = () => {
    const baseTotal = basePrice * nights
    const cleaningTotal = cleaningFee
    const serviceTotal = serviceFee
    const extraGuestTotal = extraGuestFee * Math.max(0, guests - 1) * nights
    const petTotal = petFee * nights
    
    return baseTotal + cleaningTotal + serviceTotal + extraGuestTotal + petTotal
  }

  const calculateVAT = () => {
    return (calculateSubtotal() * vatRate) / 100
  }

  const calculateTotal = () => {
    return calculateSubtotal() + calculateVAT()
  }

  const formatCurrency = (amount: number) => {
    const symbols = {
      USD: '$',
      EUR: '€',
      GBP: '£',
      CAD: 'C$'
    }
    return `${symbols[currency as keyof typeof symbols] || currency}${amount.toFixed(2)}`
  }

  const subtotal = calculateSubtotal()
  const vatAmount = calculateVAT()
  const total = calculateTotal()

  // Notify parent component of price change
  if (onPriceChange) {
    onPriceChange(total)
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-black flex items-center gap-2">
          <Calculator className="w-5 h-5" />
          Price Calculator
        </h3>
        <button
          onClick={() => setShowBreakdown(!showBreakdown)}
          className="text-sm text-gray-600 hover:text-black transition-colors"
        >
          {showBreakdown ? 'Hide' : 'Show'} breakdown
        </button>
      </div>

      {showBreakdown && (
        <div className="space-y-3 mb-6">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Base price ({nights} night{nights !== 1 ? 's' : ''}):</span>
            <span>{formatCurrency(basePrice * nights)}</span>
          </div>
          
          {cleaningFee > 0 && (
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Cleaning fee:</span>
              <span>{formatCurrency(cleaningFee)}</span>
            </div>
          )}
          
          {serviceFee > 0 && (
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Service fee:</span>
              <span>{formatCurrency(serviceFee)}</span>
            </div>
          )}
          
          {extraGuestFee > 0 && guests > 1 && (
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Extra guest fee ({guests - 1} guest{guests - 1 !== 1 ? 's' : ''}):</span>
              <span>{formatCurrency(extraGuestFee * (guests - 1) * nights)}</span>
            </div>
          )}
          
          {petFee > 0 && (
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Pet fee:</span>
              <span>{formatCurrency(petFee * nights)}</span>
            </div>
          )}
          
          <div className="border-t pt-2">
            <div className="flex justify-between text-sm font-medium">
              <span>Subtotal:</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
          </div>
          
          {vatRate > 0 && (
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">VAT ({vatRate}%):</span>
              <span>{formatCurrency(vatAmount)}</span>
            </div>
          )}
        </div>
      )}

      <div className="border-t pt-4">
        <div className="flex justify-between items-center">
          <span className="text-lg font-semibold text-black">Total:</span>
          <span className="text-2xl font-bold text-black">{formatCurrency(total)}</span>
        </div>
        <p className="text-sm text-gray-600 mt-1">
          {nights} night{nights !== 1 ? 's' : ''} • {guests} guest{guests !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Price per night breakdown */}
      <div className="mt-4 p-3 bg-gray-50 rounded-lg">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Price per night:</span>
          <span className="font-medium">{formatCurrency(total / nights)}</span>
        </div>
      </div>
    </div>
  )
}
