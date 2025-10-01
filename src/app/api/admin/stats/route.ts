import { NextResponse } from 'next/server';
import { db } from '@/lib/firebase';
import { collection, getDocs, query, where } from 'firebase/firestore';

export async function GET() {
  try {
    // Get stats from Firebase Firestore
    const propertiesRef = collection(db, 'properties');
    const bookingsRef = collection(db, 'bookings');
    const usersRef = collection(db, 'users');

    const [propertiesSnapshot, bookingsSnapshot, usersSnapshot] = await Promise.all([
      getDocs(propertiesRef),
      getDocs(bookingsRef),
      getDocs(usersRef)
    ]);

    const totalProperties = propertiesSnapshot.size;
    const totalBookings = bookingsSnapshot.size;
    const totalUsers = usersSnapshot.size;

    // Calculate revenue from bookings
    let totalRevenue = 0;
    bookingsSnapshot.forEach((doc) => {
      const booking = doc.data();
      if (booking.total && booking.status === 'confirmed') {
        totalRevenue += booking.total;
      }
    });

    // Calculate occupancy rate (simplified)
    const occupancyRate = totalBookings > 0 ? Math.round((totalBookings / (totalProperties * 30)) * 100) : 0;

    return NextResponse.json({
      totalProperties,
      totalBookings,
      totalRevenue,
      occupancyRate,
      totalUsers
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 });
  }
}
