import { NextResponse } from 'next/server';
import { db } from '@/lib/firebase';
import { collection, getDocs, query, where, limit } from 'firebase/firestore';

export async function GET() {
  try {
    const propertiesRef = collection(db, 'properties');
    
    // Get only active properties for public consumption
    const q = query(
      propertiesRef,
      where('isActive', '==', true),
      limit(20) // Limit to 20 properties for performance
    );
    
    const snapshot = await getDocs(q);

    const properties = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    return NextResponse.json(properties);
  } catch (error) {
    console.error('Error fetching properties:', error);
    return NextResponse.json({ error: 'Failed to fetch properties' }, { status: 500 });
  }
}
