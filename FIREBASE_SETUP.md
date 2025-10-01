# Firebase Integration Setup Guide

## 🚀 Firebase Setup Instructions

### 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project"
3. Enter project name: `staynova-apartments` (or your preferred name)
4. Enable Google Analytics (optional)
5. Click "Create project"

### 2. Enable Authentication

1. In Firebase Console, go to "Authentication" → "Sign-in method"
2. Enable "Email/Password" provider
3. Optionally enable "Google" provider for OAuth

### 3. Get Firebase Configuration

1. Go to Project Settings (gear icon) → "General" tab
2. Scroll down to "Your apps" section
3. Click "Add app" → Web app (</>) icon
4. Register your app with name: `staynova-apartments-web`
5. Copy the Firebase configuration object

### 4. Environment Variables

Add these to your `.env.local` file:

```bash
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY="your-firebase-api-key"
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="your-project.firebaseapp.com"
NEXT_PUBLIC_FIREBASE_PROJECT_ID="your-project-id"
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="your-project.appspot.com"
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="123456789"
NEXT_PUBLIC_FIREBASE_APP_ID="your-firebase-app-id"

# Keep your existing variables
DATABASE_URL="postgresql://username:password@localhost:5432/apartment_rental"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-nextauth-secret-here"
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
```

### 5. Test the Integration

1. Start your development server: `npm run dev`
2. Go to `/auth/signup` and create a test account
3. Check Firebase Console → Authentication → Users to see the new user
4. Check your PostgreSQL database to see the synced user data

## 🔧 What's Been Integrated

### ✅ Firebase Authentication
- Email/Password authentication
- User creation and sign-in
- Automatic user sync with Prisma database

### ✅ NextAuth Integration
- Firebase credentials provider
- Seamless integration with existing NextAuth setup
- JWT session management

### ✅ Database Sync
- Firebase users automatically synced to PostgreSQL
- User data stored in both Firebase and Prisma
- Maintains existing database schema

## 🎯 Benefits

1. **Enhanced Security**: Firebase handles authentication security
2. **Real-time Features**: Ready for real-time notifications
3. **Scalability**: Firebase scales automatically
4. **User Management**: Easy user management in Firebase Console
5. **Multi-platform**: Same auth works across web, mobile, etc.

## 🔄 Migration Path

If you want to fully migrate to Firebase Firestore later:

1. **Phase 1** (Current): Firebase Auth + Prisma/PostgreSQL
2. **Phase 2** (Optional): Add Firestore for real-time features
3. **Phase 3** (Optional): Migrate data from PostgreSQL to Firestore

## 📱 Next Steps

1. Set up Firebase project following the steps above
2. Add environment variables
3. Test user registration and login
4. Consider adding Firebase Firestore for real-time features like:
   - Live booking updates
   - Real-time chat
   - Push notifications
   - Live property availability

## 🛠️ Troubleshooting

### Common Issues:

1. **"Firebase not initialized"**: Check environment variables
2. **"User not found"**: Ensure Firebase Auth is enabled
3. **Database sync issues**: Check Prisma connection

### Debug Steps:

1. Check browser console for Firebase errors
2. Verify environment variables are loaded
3. Check Firebase Console for user creation
4. Check PostgreSQL for user sync
