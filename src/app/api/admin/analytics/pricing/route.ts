import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/firebase';
import { collection, getDocs, query, where, orderBy, limit } from 'firebase/firestore';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const propertyId = searchParams.get('propertyId');
    const range = searchParams.get('range') || '30d';
    
    // Calculate date range
    const now = new Date();
    const daysBack = range === '7d' ? 7 : range === '30d' ? 30 : range === '90d' ? 90 : 365;
    const startDate = new Date(now.getTime() - (daysBack * 24 * 60 * 60 * 1000));
    
    // Get real data from Firebase
    const [propertiesSnapshot, bookingsSnapshot, seasonalPricingSnapshot] = await Promise.all([
      getDocs(collection(db, 'properties')),
      getDocs(collection(db, 'bookings')),
      getDocs(collection(db, 'seasonalPricing'))
    ]);
    
    const properties = propertiesSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    const bookings = bookingsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    const seasonalPricing = seasonalPricingSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    
    // Filter by property if specified
    const filteredBookings = propertyId 
      ? bookings.filter(booking => booking.propertyId === propertyId)
      : bookings;
    
    // Calculate analytics from real data
    const totalRevenue = filteredBookings.reduce((sum, booking) => sum + (booking.totalAmount || booking.price || 0), 0);
    const averagePrice = properties.length > 0 
      ? properties.reduce((sum, prop) => sum + (prop.currentPrice || prop.price || 0), 0) / properties.length 
      : 0;
    
    // Calculate price changes (compare current vs base prices)
    const priceChanges = properties.length > 0 
      ? properties.reduce((sum, prop) => {
          const currentPrice = prop.currentPrice || prop.price || 0;
          const basePrice = prop.basePrice || prop.price || 0;
          return sum + ((currentPrice - basePrice) / basePrice * 100);
        }, 0) / properties.length
      : 0;
    
    // Calculate occupancy rate
    const totalDays = daysBack;
    const bookedDays = filteredBookings.length;
    const occupancyRate = totalDays > 0 ? (bookedDays / totalDays) * 100 : 0;
    
    // Generate seasonal trends from real data
    const seasonalTrends = [];
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 
                   'July', 'August', 'September', 'October', 'November', 'December'];
    
    for (let i = 0; i < 6; i++) {
      const monthDate = new Date(now.getFullYear(), now.getMonth() - 5 + i, 1);
      const monthBookings = filteredBookings.filter(booking => {
        const bookingDate = new Date(booking.checkIn || booking.createdAt?.seconds * 1000);
        return bookingDate.getMonth() === monthDate.getMonth() && 
               bookingDate.getFullYear() === monthDate.getFullYear();
      });
      
      const monthProperties = propertyId ? [properties.find(p => p.id === propertyId)].filter(Boolean) : properties;
      const avgPrice = monthProperties.length > 0 
        ? monthProperties.reduce((sum, prop) => sum + (prop.currentPrice || prop.price || 0), 0) / monthProperties.length
        : 0;
      
      seasonalTrends.push({
        month: months[monthDate.getMonth()],
        averagePrice: Math.round(avgPrice),
        bookings: monthBookings.length
      });
    }
    
    // Generate top performing days from real data
    const dayStats = {};
    filteredBookings.forEach(booking => {
      const dayOfWeek = new Date(booking.checkIn || booking.createdAt?.seconds * 1000).toLocaleDateString('en-US', { weekday: 'long' });
      if (!dayStats[dayOfWeek]) {
        dayStats[dayOfWeek] = { totalPrice: 0, count: 0 };
      }
      dayStats[dayOfWeek].totalPrice += booking.totalAmount || booking.price || 0;
      dayStats[dayOfWeek].count += 1;
    });
    
    const topPerformingDays = Object.entries(dayStats)
      .map(([day, stats]) => ({
        day,
        averagePrice: Math.round(stats.totalPrice / stats.count),
        bookings: stats.count
      }))
      .sort((a, b) => b.averagePrice - a.averagePrice)
      .slice(0, 5);
    
    const analytics = {
      totalRevenue: Math.round(totalRevenue),
      averagePrice: Math.round(averagePrice),
      priceChanges: Math.round(priceChanges * 10) / 10,
      occupancyRate: Math.round(occupancyRate * 10) / 10,
      seasonalTrends,
      topPerformingDays
    };
    
    return NextResponse.json(analytics);
  } catch (error) {
    console.error('Error fetching pricing analytics:', error);
    return NextResponse.json({ error: 'Failed to fetch analytics' }, { status: 500 });
  }
}
