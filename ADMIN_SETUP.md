# 🔐 Admin User Setup Guide

## Method 1: Create Admin User in Firebase Console (Recommended)

### Step 1: Go to Firebase Console
1. Open [Firebase Console](https://console.firebase.google.com/)
2. Select your project: `staynovaapartments`
3. Go to **Authentication** → **Users**

### Step 2: Create Admin User
1. Click **"Add user"**
2. Enter the following details:
   - **Email**: `admin@staynova.com`
   - **Password**: `Admin123!` (or your preferred secure password)
3. Click **"Add user"**

### Step 3: Verify User Creation
- The user should appear in the Firebase Authentication users list
- The user will be automatically synced to your PostgreSQL database when they first login

## Method 2: Create Admin User via API (Alternative)

### Step 1: Create Admin User via API
```bash
curl -X POST http://localhost:3001/api/auth/firebase-signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@staynova.com",
    "password": "Admin123!",
    "name": "Admin User"
  }'
```

### Step 2: Update User Role in Database
After the user is created, you'll need to update their role to ADMIN in your database.

## Method 3: Direct Database Insert (Advanced)

If you have database access, you can directly insert an admin user:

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

## 🔑 Login Credentials

Once created, you can login with:
- **Email**: `admin@staynova.com`
- **Password**: `Admin123!` (or whatever you set)

## 🎯 Admin Features

With the admin role, you'll have access to:
- **Admin Dashboard**: `/admin` (if implemented)
- **User Management**: View and manage all users
- **Property Management**: Create, edit, and delete properties
- **Booking Management**: View and manage all bookings
- **Analytics**: Access to admin-only analytics

## 🔧 Troubleshooting

### If you can't login:
1. Check Firebase Console → Authentication → Users
2. Verify the user exists and is enabled
3. Check your database for the synced user
4. Ensure the user role is set to 'ADMIN'

### If database sync fails:
1. Make sure your database is running
2. Check your DATABASE_URL in .env.local
3. Run `npx prisma generate` to update the Prisma client

## 📱 Test Admin Login

1. Go to `http://localhost:3001/auth/signin`
2. Enter:
   - Email: `admin@staynova.com`
   - Password: `Admin123!`
3. You should be logged in as an admin user

## 🛡️ Security Notes

- Change the default password after first login
- Consider using a more secure password
- Admin users have full access to the system
- Keep admin credentials secure

---

**Ready to go!** 🚀 Your admin user will be created and you can start managing your apartment rental platform.
