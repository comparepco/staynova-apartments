import { NextRequest, NextResponse } from 'next/server';
import { FirebaseAuthService } from '@/lib/firebase-auth';

export async function POST(request: NextRequest) {
  try {
    const { email, password, name } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    // Create user with Firebase Auth
    const firebaseUser = await FirebaseAuthService.signUp(email, password, name);

    return NextResponse.json({
      success: true,
      user: firebaseUser,
      message: 'User created successfully'
    });

  } catch (error: any) {
    console.error('Firebase signup error:', error);
    
    // Handle specific Firebase errors
    let errorMessage = 'An error occurred during signup';
    
    if (error.code === 'auth/email-already-in-use') {
      errorMessage = 'Email is already in use';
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
