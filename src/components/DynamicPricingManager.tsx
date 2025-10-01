'use client'

import { useState, useEffect } from 'react'
import { Calendar, DollarSign, TrendingUp, Settings, Save, RefreshCw, Plus, Trash2 } from 'lucide-react'

interface PricingRule {
  id: string
  name: string
  type: 'seasonal' | 'weekend' | 'holiday' | 'event' | 'demand'
  startDate: string
  endDate: string
  multiplier: number
  fixedPrice?: number
  daysOfWeek?: number[]
  isActive: boolean
  properties: string[]
}

interface Property {
  id: string
  title: string
  basePrice: number
  currentPrice: number
}

interface DynamicPricingManagerProps {
  properties: Property[]
  onPricingUpdate: (propertyId: string, newPrice: number) => void
  onBulkUpdate: (updates: { propertyId: string; newPrice: number }[]) => void
}

export default function DynamicPricingManager({ 
  properties, 
  onPricingUpdate, 
  onBulkUpdate 
}: DynamicPricingManagerProps) {
  const [pricingRules, setPricingRules] = useState<PricingRule[]>([])
  const [selectedProperties, setSelectedProperties] = useState<string[]>([])
  const [bulkMultiplier, setBulkMultiplier] = useState(1.0)
  const [bulkFixedPrice, setBulkFixedPrice] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [showCreateRule, setShowCreateRule] = useState(false)
  const [newRule, setNewRule] = useState<Partial<PricingRule>>({
    name: '',
    type: 'seasonal',
    startDate: '',
    endDate: '',
    multiplier: 1.0,
    isActive: true,
    properties: []
  })

  // Load pricing rules from Firebase
  useEffect(() => {
    loadPricingRules()
  }, [])

  const loadPricingRules = async () => {
    try {
      setIsLoading(true)
      const response = await fetch('/api/admin/pricing-rules')
      
      if (response.ok) {
        const rules = await response.json()
        // Ensure rules is an array
        setPricingRules(Array.isArray(rules) ? rules : [])
      } else {
        console.error('Failed to load pricing rules:', response.statusText)
        setPricingRules([])
      }
    } catch (error) {
      console.error('Error loading pricing rules:', error)
      setPricingRules([])
    } finally {
      setIsLoading(false)
    }
  }

  const createPricingRule = async () => {
    try {
      setIsLoading(true)
      const response = await fetch('/api/admin/pricing-rules', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newRule)
      })

      if (response.ok) {
        await loadPricingRules()
        setShowCreateRule(false)
        setNewRule({
          name: '',
          type: 'seasonal',
          startDate: '',
          endDate: '',
          multiplier: 1.0,
          isActive: true,
          properties: []
        })
      }
    } catch (error) {
      console.error('Error creating pricing rule:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const deletePricingRule = async (ruleId: string) => {
    try {
      setIsLoading(true)
      const response = await fetch(`/api/admin/pricing-rules/${ruleId}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        await loadPricingRules()
      }
    } catch (error) {
      console.error('Error deleting pricing rule:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const applyBulkChanges = async () => {
    try {
      setIsLoading(true)
      const updates = selectedProperties.map(propertyId => {
        const property = properties.find(p => p.id === propertyId)
        if (!property) return null

        let newPrice = property.basePrice
        if (bulkFixedPrice) {
          newPrice = parseFloat(bulkFixedPrice)
        } else {
          newPrice = property.basePrice * bulkMultiplier
        }

        return { propertyId, newPrice }
      }).filter(Boolean)

      await onBulkUpdate(updates as { propertyId: string; newPrice: number }[])
      setSelectedProperties([])
      setBulkMultiplier(1.0)
      setBulkFixedPrice('')
    } catch (error) {
      console.error('Error applying bulk changes:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const togglePropertySelection = (propertyId: string) => {
    setSelectedProperties(prev => 
      prev.includes(propertyId) 
        ? prev.filter(id => id !== propertyId)
        : [...prev, propertyId]
    )
  }

  const selectAllProperties = () => {
    setSelectedProperties(properties.map(p => p.id))
  }

  const clearSelection = () => {
    setSelectedProperties([])
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-black">Dynamic Pricing Manager</h2>
          <p className="text-gray-600">Manage seasonal pricing and bulk updates</p>
        </div>
        <button
          onClick={() => setShowCreateRule(true)}
          className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Create Rule
        </button>
      </div>

      {/* Bulk Update Section */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-black mb-4 flex items-center gap-2">
          <Settings className="w-5 h-5" />
          Bulk Price Updates
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Property Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Select Properties ({selectedProperties.length} selected)
            </label>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {properties.map(property => (
                <div key={property.id} className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id={`property-${property.id}`}
                    checked={selectedProperties.includes(property.id)}
                    onChange={() => togglePropertySelection(property.id)}
                    className="w-4 h-4 text-black border-gray-300 rounded focus:ring-black"
                  />
                  <label htmlFor={`property-${property.id}`} className="flex-1 text-sm">
                    {property.title} - £{property.currentPrice}
                  </label>
                </div>
              ))}
            </div>
            <div className="flex gap-2 mt-3">
              <button
                onClick={selectAllProperties}
                className="text-sm text-black hover:text-gray-600"
              >
                Select All
              </button>
              <button
                onClick={clearSelection}
                className="text-sm text-gray-600 hover:text-black"
              >
                Clear
              </button>
            </div>
          </div>

          {/* Bulk Update Controls */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Price Adjustment
              </label>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Multiplier</label>
                  <input
                    type="number"
                    value={bulkMultiplier}
                    onChange={(e) => setBulkMultiplier(parseFloat(e.target.value))}
                    min="0.1"
                    max="5"
                    step="0.1"
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                    placeholder="1.0"
                  />
                </div>
                <div className="text-sm text-gray-600">
                  or
                </div>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Fixed Price</label>
                  <input
                    type="number"
                    value={bulkFixedPrice}
                    onChange={(e) => setBulkFixedPrice(e.target.value)}
                    min="0"
                    step="0.01"
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                    placeholder="Enter fixed price"
                  />
                </div>
              </div>
            </div>

            <button
              onClick={applyBulkChanges}
              disabled={selectedProperties.length === 0 || isLoading}
              className="w-full bg-black text-white py-2 px-4 rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              Apply to {selectedProperties.length} Properties
            </button>
          </div>
        </div>
      </div>

      {/* Pricing Rules */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-black mb-4 flex items-center gap-2">
          <Calendar className="w-5 h-5" />
          Pricing Rules
        </h3>

        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <RefreshCw className="w-6 h-6 animate-spin text-gray-400" />
          </div>
        ) : (
          <div className="space-y-4">
            {pricingRules.map(rule => (
              <div key={rule.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="font-medium text-black">{rule.name}</h4>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        rule.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {rule.isActive ? 'Active' : 'Inactive'}
                      </span>
                      <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
                        {rule.type}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600">
                      {rule.startDate} - {rule.endDate}
                    </div>
                    <div className="text-sm text-gray-600">
                      {rule.fixedPrice ? `Fixed: £${rule.fixedPrice}` : `Multiplier: ${rule.multiplier}x`}
                    </div>
                  </div>
                  <button
                    onClick={() => deletePricingRule(rule.id)}
                    className="text-red-600 hover:text-red-800 p-2"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}

            {pricingRules.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                No pricing rules created yet
              </div>
            )}
          </div>
        )}
      </div>

      {/* Create Rule Modal */}
      {showCreateRule && (
        <div className="fixed inset-0 bg-white/20 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-black">Create Pricing Rule</h3>
                <button
                  onClick={() => setShowCreateRule(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Rule Name
                  </label>
                  <input
                    type="text"
                    value={newRule.name}
                    onChange={(e) => setNewRule(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                    placeholder="e.g., Summer High Season"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Type
                    </label>
                    <select
                      value={newRule.type}
                      onChange={(e) => setNewRule(prev => ({ ...prev, type: e.target.value as any }))}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                    >
                      <option value="seasonal">Seasonal</option>
                      <option value="weekend">Weekend</option>
                      <option value="holiday">Holiday</option>
                      <option value="event">Event</option>
                      <option value="demand">Demand-based</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Start Date
                    </label>
                    <input
                      type="date"
                      value={newRule.startDate}
                      onChange={(e) => setNewRule(prev => ({ ...prev, startDate: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      End Date
                    </label>
                    <input
                      type="date"
                      value={newRule.endDate}
                      onChange={(e) => setNewRule(prev => ({ ...prev, endDate: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Multiplier
                    </label>
                    <input
                      type="number"
                      value={newRule.multiplier}
                      onChange={(e) => setNewRule(prev => ({ ...prev, multiplier: parseFloat(e.target.value) }))}
                      min="0.1"
                      max="5"
                      step="0.1"
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                    />
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={createPricingRule}
                    disabled={isLoading}
                    className="flex-1 bg-black text-white py-2 px-4 rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-50"
                  >
                    {isLoading ? 'Creating...' : 'Create Rule'}
                  </button>
                  <button
                    onClick={() => setShowCreateRule(false)}
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
