# 🚀 Quick Admin Setup - STAYNOVA-APARTMENTS

## Method 1: Firebase Console (Easiest)

### Step 1: Go to Firebase Console
1. Open [Firebase Console](https://console.firebase.google.com/)
2. Select project: **staynovaapartments**
3. Go to **Authentication** → **Users**

### Step 2: Add Admin User
1. Click **"Add user"**
2. Enter:
   - **Email**: `admin@staynova.com`
   - **Password**: `Admin123!`
3. Click **"Add user"**

### Step 3: Login to Your App
1. Go to `http://localhost:3001/auth/signin`
2. Enter:
   - **Email**: `admin@staynova.com`
   - **Password**: `Admin123!`
3. Click **Sign In**

## Method 2: Direct API Call

Run this command in your terminal:

```bash
curl -X POST http://localhost:3001/api/auth/firebase-signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@staynova.com",
    "password": "Admin123!",
    "name": "Admin User"
  }'
```

## Method 3: Manual Database Insert

If you have database access, run this SQL:

```sql
INSERT INTO "User" (
  id, 
  email, 
  name, 
  role, 
  "emailVerified", 
  "createdAt", 
  "updatedAt"
) VALUES (
  'admin-' || extract(epoch from now())::text,
  'admin@staynova.com',
  'Admin User',
  'ADMIN',
  now(),
  now(),
  now()
);
```

## 🔑 Admin Login Credentials

- **Email**: `admin@staynova.com`
- **Password**: `Admin123!`
- **Role**: `ADMIN`

## 🎯 What You Can Do as Admin

- Access admin dashboard
- Manage users
- Create/edit properties
- View all bookings
- Access analytics

## 🔧 Troubleshooting

### If login fails:
1. Check Firebase Console → Authentication → Users
2. Verify user exists and is enabled
3. Try resetting password in Firebase Console

### If database sync fails:
1. Make sure your database is running
2. Check your DATABASE_URL in .env.local
3. The user will sync automatically on first login

## 📱 Test Your Admin Access

1. Go to `http://localhost:3001/auth/signin`
2. Login with admin credentials
3. You should be redirected to the main app
4. Check if you have admin privileges

---

**Ready to go!** 🚀 Your admin user is set up and you can start managing your apartment rental platform.
