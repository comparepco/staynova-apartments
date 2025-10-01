import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/firebase';
import { collection, getDocs, doc, updateDoc, serverTimestamp } from 'firebase/firestore';

export async function POST(req: NextRequest) {
  try {
    const { updates, operation, multiplier, fixedPrice } = await req.json();
    
    if (!updates || !Array.isArray(updates)) {
      return NextResponse.json({ error: 'Invalid updates data' }, { status: 400 });
    }

    const propertiesRef = collection(db, 'properties');
    const snapshot = await getDocs(propertiesRef);
    const properties = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

    const updatePromises = updates.map(async (update: { propertyId: string; newPrice: number }) => {
      const propertyRef = doc(db, 'properties', update.propertyId);
      
      // Get current property data
      const property = properties.find(p => p.id === update.propertyId);
      if (!property) {
        throw new Error(`Property ${update.propertyId} not found`);
      }

      // Calculate new price based on operation
      let newPrice = update.newPrice;
      
      if (operation === 'multiply' && multiplier) {
        newPrice = (property.basePrice || property.price) * multiplier;
      } else if (operation === 'fixed' && fixedPrice) {
        newPrice = parseFloat(fixedPrice);
      }

      // Update property with new pricing
      await updateDoc(propertyRef, {
        currentPrice: newPrice,
        updatedAt: serverTimestamp(),
        lastPricingUpdate: {
          operation,
          multiplier: operation === 'multiply' ? multiplier : null,
          fixedPrice: operation === 'fixed' ? fixedPrice : null,
          previousPrice: property.currentPrice || property.price,
          updatedAt: new Date()
        }
      });

      return {
        propertyId: update.propertyId,
        oldPrice: property.currentPrice || property.price,
        newPrice: newPrice
      };
    });

    const results = await Promise.all(updatePromises);
    
    return NextResponse.json({ 
      message: 'Bulk pricing update completed successfully',
      updatedCount: results.length,
      results 
    });
  } catch (error) {
    console.error('Error updating bulk pricing:', error);
    return NextResponse.json({ error: 'Failed to update pricing' }, { status: 500 });
  }
}
