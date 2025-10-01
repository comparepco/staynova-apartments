import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/firebase';
import { collection, addDoc, getDocs, query, where, orderBy, serverTimestamp } from 'firebase/firestore';

export async function GET(
  req: NextRequest,
  { params }: { params: { propertyId: string } }
) {
  try {
    const { searchParams } = new URL(req.url);
    const month = searchParams.get('month');
    
    const seasonalPricingRef = collection(db, 'seasonalPricing');
    
    // For now, let's get all seasonal pricing for the property
    // We can add month filtering later if needed
    const q = query(
      seasonalPricingRef,
      where('propertyId', '==', params.propertyId)
    );
    
    const snapshot = await getDocs(q);
    const pricing = snapshot.docs.map(doc => ({ 
      id: doc.id, 
      ...doc.data() 
    }));
    
    console.log(`Found ${pricing.length} seasonal pricing entries for property ${params.propertyId}`);
    
    return NextResponse.json(pricing);
  } catch (error) {
    console.error('Error fetching seasonal pricing:', error);
    return NextResponse.json({ error: 'Failed to fetch seasonal pricing' }, { status: 500 });
  }
}

export async function POST(
  req: NextRequest,
  { params }: { params: { propertyId: string } }
) {
  try {
    const { date, price, type, reason } = await req.json();
    
    if (!date || !price || !type) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const seasonalPricingData = {
      propertyId: params.propertyId,
      date,
      price: parseFloat(price),
      type,
      reason: reason || '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    };

    const docRef = await addDoc(collection(db, 'seasonalPricing'), seasonalPricingData);
    
    return NextResponse.json({ 
      message: 'Seasonal pricing created successfully', 
      id: docRef.id 
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating seasonal pricing:', error);
    return NextResponse.json({ error: 'Failed to create seasonal pricing' }, { status: 500 });
  }
}
