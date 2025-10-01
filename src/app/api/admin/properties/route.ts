import { NextRequest, NextResponse } from 'next/server';
import { db, storage } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp, getDocs, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

export async function GET() {
  try {
    const propertiesRef = collection(db, 'properties');
    const snapshot = await getDocs(propertiesRef);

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

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    
    // Extract form fields
    const title = formData.get('title') as string;
    const description = formData.get('description') as string;
    const address = formData.get('address') as string;
    const city = formData.get('city') as string;
    const state = formData.get('state') as string;
    const zipCode = formData.get('zipCode') as string;
    const price = Number(formData.get('price'));
    const maxGuests = Number(formData.get('maxGuests'));
    const bedrooms = Number(formData.get('bedrooms'));
    const bathrooms = Number(formData.get('bathrooms'));
    const propertyType = formData.get('propertyType') as string;
    const amenities = JSON.parse(formData.get('amenities') as string || '[]');

    // Validate required fields
    if (!title || !description || !address || !city || !state || !zipCode || !price || !maxGuests) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Handle image uploads
    const imageUrls: string[] = [];
    
    // Get all image files from form data
    const imageFiles: File[] = [];
    for (const [key, value] of formData.entries()) {
      if (key.startsWith('image_') && value instanceof File) {
        imageFiles.push(value);
      }
    }

    // Upload images to Firebase Storage
    for (let i = 0; i < imageFiles.length; i++) {
      const file = imageFiles[i];
      const fileName = `${Date.now()}_${i}_${file.name}`;
      const storageRef = ref(storage, `properties/${fileName}`);
      
      try {
        const snapshot = await uploadBytes(storageRef, file);
        const downloadURL = await getDownloadURL(snapshot.ref);
        imageUrls.push(downloadURL);
      } catch (error) {
        console.error(`Error uploading image ${i}:`, error);
        // Continue with other images even if one fails
      }
    }

    // Create property document
    const propertyData = {
      title,
      description,
      address,
      city,
      state,
      zipCode,
      price,
      maxGuests,
      bedrooms,
      bathrooms,
      propertyType,
      amenities,
      images: imageUrls,
      status: 'active',
      rating: 0,
      totalBookings: 0,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    };

    // Add to Firestore
    const propertiesRef = collection(db, 'properties');
    const docRef = await addDoc(propertiesRef, propertyData);

    return NextResponse.json({
      message: 'Property created successfully',
      id: docRef.id,
      property: {
        id: docRef.id,
        ...propertyData
      }
    }, { status: 201 });

  } catch (error) {
    console.error('Error creating property:', error);
    return NextResponse.json({ 
      error: 'Failed to create property',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}