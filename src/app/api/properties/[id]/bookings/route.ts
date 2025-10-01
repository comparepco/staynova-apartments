import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/firebase';
import { collection, getDocs, query, where } from 'firebase/firestore';

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const propertyId = params.id;
    
    // Get all bookings
    const bookingsRef = collection(db, 'bookings');
    const snapshot = await getDocs(bookingsRef);
    const allBookings = snapshot.docs.map(doc => ({ 
      id: doc.id, 
      ...doc.data() 
    }));

    // Get properties to match by name
    const propertiesRef = collection(db, 'properties');
    const propertiesSnapshot = await getDocs(propertiesRef);
    const properties = propertiesSnapshot.docs.map(doc => ({ 
      id: doc.id, 
      ...doc.data() 
    }));

    // Find the property
    const property = properties.find(p => p.id === propertyId);
    if (!property) {
      return NextResponse.json({ error: 'Property not found' }, { status: 404 });
    }

    // Filter bookings for this property
    const propertyBookings = allBookings.filter(booking => 
      booking.propertyId === propertyId || 
      booking.propertyName === property.title
    );

    // Format the bookings for availability checking
    const formattedBookings = propertyBookings.map(booking => ({
      id: booking.id,
      checkIn: booking.checkIn || booking.checkInDate,
      checkOut: booking.checkOut || booking.checkOutDate,
      status: booking.status || 'confirmed',
      guestName: booking.guestName,
      guestEmail: booking.guestEmail,
      total: booking.total || booking.totalAmount || booking.price
    }));

    return NextResponse.json(formattedBookings);
  } catch (error) {
    console.error('Error fetching property bookings:', error);
    return NextResponse.json({ error: 'Failed to fetch property bookings' }, { status: 500 });
  }
}
