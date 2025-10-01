import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/firebase';
import { collection, getDocs, query, where, orderBy, addDoc } from 'firebase/firestore';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
    }

    // Fetch all bookings for the user
    const bookingsRef = collection(db, 'bookings');
    const q = query(
      bookingsRef, 
      where('guestDetails.email', '==', userId),
      orderBy('createdAt', 'desc')
    );
    
    const snapshot = await getDocs(q);
    const allBookings = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    // Categorize bookings based on status and dates
    const now = new Date();
    const upcoming: any[] = [];
    const past: any[] = [];
    const cancelled: any[] = [];

    allBookings.forEach(booking => {
      if (booking.status === 'cancelled') {
        cancelled.push(booking);
      } else {
        const checkOutDate = new Date(booking.checkOut);
        if (checkOutDate < now) {
          past.push(booking);
        } else {
          upcoming.push(booking);
        }
      }
    });

    const bookingsData = {
      upcoming,
      past,
      cancelled
    };

    return NextResponse.json(bookingsData);

  } catch (error) {
    console.error('Error fetching bookings:', error);
    return NextResponse.json({ 
      error: 'Failed to fetch bookings',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    
    const {
      propertyId,
      propertyName,
      propertyAddress,
      checkIn,
      checkOut,
      guests,
      total,
      status,
      guestDetails,
      isGuestBooking
    } = body;

    // Validate required fields
    if (!propertyId || !checkIn || !checkOut || !guests || !total || !guestDetails) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Validate guest details
    const requiredGuestFields = ['firstName', 'lastName', 'email', 'phone', 'address', 'city', 'state', 'zipCode', 'dateOfBirth'];
    const missingFields = requiredGuestFields.filter(field => !guestDetails[field]);
    
    if (missingFields.length > 0) {
      return NextResponse.json({ 
        error: `Missing guest details: ${missingFields.join(', ')}` 
      }, { status: 400 });
    }

    // Create booking document
    const bookingData = {
      propertyId,
      propertyName: propertyName || 'Unknown Property',
      propertyAddress: propertyAddress || 'Unknown Address',
      checkIn,
      checkOut,
      guests: parseInt(guests),
      total: parseFloat(total),
      status: status || 'pending',
      guestDetails: {
        ...guestDetails,
        fullName: `${guestDetails.firstName} ${guestDetails.lastName}`
      },
      isGuestBooking: isGuestBooking || false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    // Add to Firestore
    const bookingsRef = collection(db, 'bookings');
    const docRef = await addDoc(bookingsRef, bookingData);

    return NextResponse.json({
      message: 'Booking created successfully',
      id: docRef.id,
      booking: {
        id: docRef.id,
        ...bookingData
      }
    }, { status: 201 });

  } catch (error) {
    console.error('Error creating booking:', error);
    return NextResponse.json({ 
      error: 'Failed to create booking',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}