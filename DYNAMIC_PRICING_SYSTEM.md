# Dynamic Pricing System Documentation

## Overview
The Dynamic Pricing System provides comprehensive pricing management capabilities for the STAYNOVA-APARTMENTS platform, including seasonal pricing, bulk updates, and analytics.

## Features

### 1. Dynamic Pricing Manager
- **Bulk Price Updates**: Update multiple properties at once with multipliers or fixed prices
- **Property Selection**: Choose specific properties for bulk operations
- **Real-time Updates**: See changes applied immediately

### 2. Seasonal Pricing Calendar
- **Date-based Pricing**: Set custom prices for specific dates
- **Price Types**: Base, Premium, and Discount pricing
- **Visual Calendar**: Easy-to-use calendar interface for price management
- **Reason Tracking**: Add reasons for price changes

### 3. Pricing Analytics
- **Revenue Tracking**: Monitor total revenue and average prices
- **Occupancy Rates**: Track property occupancy percentages
- **Seasonal Trends**: Analyze pricing patterns over time
- **Performance Metrics**: Identify top-performing days

## Components

### DynamicPricingManager.tsx
Main component for managing dynamic pricing rules and bulk updates.

**Key Features:**
- Create and manage pricing rules
- Bulk property selection
- Multiplier and fixed price updates
- Rule-based pricing automation

### SeasonalPricingCalendar.tsx
Calendar interface for setting seasonal pricing.

**Key Features:**
- Monthly calendar view
- Date-specific pricing
- Price type categorization
- Visual price indicators

### PricingAnalytics.tsx
Analytics dashboard for pricing insights.

**Key Features:**
- Revenue metrics
- Occupancy tracking
- Seasonal trend analysis
- Performance recommendations

## API Endpoints

### Pricing Rules
- `GET /api/admin/pricing-rules` - Fetch all pricing rules
- `POST /api/admin/pricing-rules` - Create new pricing rule
- `DELETE /api/admin/pricing-rules/[id]` - Delete pricing rule
- `PUT /api/admin/pricing-rules/[id]` - Update pricing rule

### Seasonal Pricing
- `GET /api/admin/seasonal-pricing/[propertyId]` - Get seasonal pricing for property
- `POST /api/admin/seasonal-pricing/[propertyId]` - Set seasonal price for date

### Bulk Operations
- `POST /api/admin/bulk-pricing` - Apply bulk pricing updates

### Analytics
- `GET /api/admin/analytics/pricing` - Get pricing analytics data

## Firebase Integration

### Collections
- `pricingRules` - Dynamic pricing rules
- `seasonalPricing` - Date-specific pricing
- `properties` - Property data with pricing
- `bookings` - Booking data for analytics

### Data Structure

#### Pricing Rule
```typescript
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
  createdAt: Timestamp
  updatedAt: Timestamp
}
```

#### Seasonal Price
```typescript
interface SeasonalPrice {
  id: string
  propertyId: string
  date: string
  price: number
  type: 'base' | 'premium' | 'discount'
  reason?: string
  createdAt: Timestamp
  updatedAt: Timestamp
}
```

## Usage Examples

### Creating a Seasonal Pricing Rule
1. Navigate to Admin Dashboard → Pricing tab
2. Click "Create Rule"
3. Fill in rule details:
   - Name: "Summer High Season"
   - Type: "Seasonal"
   - Start Date: "2024-06-01"
   - End Date: "2024-08-31"
   - Multiplier: 1.5
4. Save the rule

### Setting Custom Date Pricing
1. Go to Seasonal Pricing section
2. Click on a date in the calendar
3. Enter custom price
4. Select price type (Base/Premium/Discount)
5. Add reason (optional)
6. Save the price

### Bulk Price Updates
1. Select properties to update
2. Choose update method:
   - Multiplier: Apply percentage increase/decrease
   - Fixed Price: Set specific price
3. Click "Apply to X Properties"

## Error Handling

The system includes comprehensive error handling:

- **Array Safety**: All arrays are validated before use
- **API Error Handling**: Proper error responses and fallbacks
- **Error Boundary**: Catches and displays React errors gracefully
- **Loading States**: Shows loading indicators during operations

## Currency Support

The system supports British Pounds (£) with proper formatting:
- All prices displayed in GBP format
- Currency symbols consistent across components
- Proper number formatting for UK locale

## Mobile Responsiveness

All components are optimized for mobile devices:
- Touch-friendly interfaces
- Responsive layouts
- Mobile-specific styling
- Optimized for small screens

## Performance Considerations

- **Lazy Loading**: Components load data only when needed
- **Caching**: API responses cached for better performance
- **Optimistic Updates**: UI updates immediately, syncs with server
- **Error Recovery**: Graceful handling of network issues

## Security

- **Role-based Access**: Only ADMIN users can access pricing features
- **Input Validation**: All inputs validated before processing
- **Firebase Security**: Rules ensure data integrity
- **Error Sanitization**: Sensitive data not exposed in errors

## Future Enhancements

- **AI-powered Pricing**: Machine learning for optimal pricing
- **Market Analysis**: Integration with market data
- **Competitor Tracking**: Monitor competitor pricing
- **Automated Rules**: Smart pricing rule suggestions
- **Advanced Analytics**: More detailed reporting and insights
