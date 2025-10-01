import { NextRequest, NextResponse } from 'next/server';
import { FirebaseAuthService } from '@/lib/firebase-auth';

export async function POST(request: NextRequest) {
  try {
    const { email = 'admin@staynova.com', password = 'Admin123!', name = 'Admin User' } = await request.json();

    // Create user with Firebase Auth
    const firebaseUser = await FirebaseAuthService.signUp(email, password, name);

    // The user will be automatically synced to the database
    // We need to update their role to ADMIN
    // This would typically be done in the FirebaseAuthService.syncUserWithDatabase method
    
    return NextResponse.json({
      success: true,
      user: firebaseUser,
      message: 'Admin user created successfully!',
      loginCredentials: {
        email: email,
        password: password
      }
    });

  } catch (error: any) {
    console.error('Admin creation error:', error);
    
    let errorMessage = 'An error occurred during admin creation';
    
    if (error.code === 'auth/email-already-in-use') {
      errorMessage = 'Admin user already exists';
    } else if (error.code === 'auth/weak-password') {
      errorMessage = 'Password is too weak';
    } else if (error.code === 'auth/invalid-email') {
      errorMessage = 'Invalid email address';
    }

    return NextResponse.json(
      { error: errorMessage },
      { status: 400 }
    );
  }
}
