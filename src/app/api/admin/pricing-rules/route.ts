import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/firebase';
import { collection, addDoc, getDocs, serverTimestamp, doc, deleteDoc } from 'firebase/firestore';

export async function GET() {
  try {
    const pricingRulesRef = collection(db, 'pricingRules');
    const snapshot = await getDocs(pricingRulesRef);
    const rules = snapshot.docs.map(doc => ({ 
      id: doc.id, 
      ...doc.data() 
    }));
    
    return NextResponse.json(rules);
  } catch (error) {
    console.error('Error fetching pricing rules:', error);
    return NextResponse.json({ error: 'Failed to fetch pricing rules' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const ruleData = await req.json();
    
    // Validate required fields
    if (!ruleData.name || !ruleData.type || !ruleData.startDate || !ruleData.endDate) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Add timestamp and default values
    const newRule = {
      ...ruleData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      isActive: ruleData.isActive ?? true,
      properties: ruleData.properties ?? []
    };

    const docRef = await addDoc(collection(db, 'pricingRules'), newRule);
    
    return NextResponse.json({ 
      message: 'Pricing rule created successfully', 
      id: docRef.id 
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating pricing rule:', error);
    return NextResponse.json({ error: 'Failed to create pricing rule' }, { status: 500 });
  }
}
