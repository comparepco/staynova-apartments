# Environment Variables Setup

## 🔧 Required Environment Variables

Create a `.env.local` file in your project root with the following variables:

```bash
# Firebase Configuration (Your Project)
NEXT_PUBLIC_FIREBASE_API_KEY="AIzaSyBRGocfMg86VYfA0D1IIGZn-7FagS6vD-g"
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="staynovaapartments.firebaseapp.com"
NEXT_PUBLIC_FIREBASE_DATABASE_URL="https://staynovaapartments-default-rtdb.firebaseio.com"
NEXT_PUBLIC_FIREBASE_PROJECT_ID="staynovaapartments"
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="staynovaapartments.firebasestorage.app"
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="422560424639"
NEXT_PUBLIC_FIREBASE_APP_ID="1:422560424639:web:021df73a4094f0bb6c5c0a"
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID="G-Z2N3JV32XG"

# Database (Update with your actual database URL)
DATABASE_URL="postgresql://username:password@localhost:5432/apartment_rental"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-nextauth-secret-here"

# Google OAuth (Optional - if you want Google sign-in)
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# Stripe (Optional - for payments)
STRIPE_PUBLISHABLE_KEY="your-stripe-publishable-key"
STRIPE_SECRET_KEY="your-stripe-secret-key"
STRIPE_WEBHOOK_SECRET="your-stripe-webhook-secret"
```

## 🚀 Quick Setup Steps

1. **Create `.env.local` file** in your project root
2. **Copy the Firebase variables** from above (they're already configured for your project)
3. **Update DATABASE_URL** with your actual PostgreSQL connection string
4. **Add NEXTAUTH_SECRET** - generate a random string
5. **Restart your development server**: `npm run dev`

## ✅ Test Firebase Integration

1. Go to `http://localhost:3000/auth/signup`
2. Create a test account with:
   - Name: Test User
   - Email: test@example.com
   - Password: password123
3. Check Firebase Console → Authentication → Users to see the new user
4. Check your PostgreSQL database to see the synced user data

## 🔍 Troubleshooting

### If you get Firebase errors:
- Check that all environment variables are set correctly
- Ensure Firebase project is properly configured
- Check browser console for specific error messages

### If database sync fails:
- Verify DATABASE_URL is correct
- Ensure Prisma is set up: `npx prisma generate`
- Check database connection

## 🎯 What's Working Now

✅ **Firebase Authentication** - Email/password signup and signin
✅ **Database Sync** - Users automatically synced to PostgreSQL
✅ **NextAuth Integration** - Seamless session management
✅ **UI Integration** - Signup page uses Firebase
✅ **Error Handling** - Proper Firebase error messages

Your apartment rental app now has Firebase authentication integrated! 🎉
