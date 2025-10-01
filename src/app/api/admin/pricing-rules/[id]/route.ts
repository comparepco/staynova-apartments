import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/firebase';
import { doc, deleteDoc, updateDoc, getDoc } from 'firebase/firestore';

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const ruleId = params.id;
    const ruleRef = doc(db, 'pricingRules', ruleId);
    
    // Check if rule exists
    const ruleDoc = await getDoc(ruleRef);
    if (!ruleDoc.exists()) {
      return NextResponse.json({ error: 'Pricing rule not found' }, { status: 404 });
    }

    await deleteDoc(ruleRef);
    
    return NextResponse.json({ message: 'Pricing rule deleted successfully' });
  } catch (error) {
    console.error('Error deleting pricing rule:', error);
    return NextResponse.json({ error: 'Failed to delete pricing rule' }, { status: 500 });
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const ruleId = params.id;
    const updateData = await req.json();
    
    const ruleRef = doc(db, 'pricingRules', ruleId);
    
    // Check if rule exists
    const ruleDoc = await getDoc(ruleRef);
    if (!ruleDoc.exists()) {
      return NextResponse.json({ error: 'Pricing rule not found' }, { status: 404 });
    }

    // Add updated timestamp
    const updatedRule = {
      ...updateData,
      updatedAt: new Date()
    };

    await updateDoc(ruleRef, updatedRule);
    
    return NextResponse.json({ message: 'Pricing rule updated successfully' });
  } catch (error) {
    console.error('Error updating pricing rule:', error);
    return NextResponse.json({ error: 'Failed to update pricing rule' }, { status: 500 });
  }
}
