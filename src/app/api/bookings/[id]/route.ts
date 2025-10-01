import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/firebase';
import { doc, getDoc } from 'firebase/firestore';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    
    const bookingRef = doc(db, 'bookings', id);
    const bookingDoc = await getDoc(bookingRef);
    
    if (!bookingDoc.exists()) {
      return NextResponse.json({ error: 'Booking not found' }, { status: 404 });
    }

    const booking = {
      id: bookingDoc.id,
      ...bookingDoc.data()
    };

    return NextResponse.json(booking);

  } catch (error) {
    console.error('Error fetching booking:', error);
    return NextResponse.json({ 
      error: 'Failed to fetch booking',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}
