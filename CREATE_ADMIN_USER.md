# 🔐 Create Admin User - STAYNOVA-APARTMENTS

## ✅ Firebase CLI Connected Successfully!

You're now logged in as: **bookstaynovaapartments@gmail.com**
Project: **staynovaapartments**

## 🚀 Create Admin User (3 Easy Steps)

### Step 1: Open Firebase Console
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select project: **staynovaapartments**
3. Go to **Authentication** → **Users**

### Step 2: Add Admin User
1. Click **"Add user"** button
2. Enter these details:
   - **Email**: `admin@staynova.com`
   - **Password**: `Admin123!`
3. Click **"Add user"**

### Step 3: Test Login
1. Go to your app: `http://localhost:3001/auth/signin`
2. Login with:
   - **Email**: `admin@staynova.com`
   - **Password**: `Admin123!`

## 🎯 Alternative: Use Firebase CLI

You can also create the user programmatically:

```bash
# Create admin user via API
curl -X POST http://localhost:3001/api/auth/firebase-signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@staynova.com",
    "password": "Admin123!",
    "name": "Admin User"
  }'
```

## 🔑 Admin Credentials

- **Email**: `admin@staynova.com`
- **Password**: `Admin123!`
- **Role**: `ADMIN` (will be set automatically)

## 🎉 You're All Set!

Once you create the admin user:
1. ✅ Firebase Authentication will handle the user
2. ✅ Your app will automatically sync the user to your database
3. ✅ The user will have ADMIN role privileges
4. ✅ You can login and manage your apartment rental platform

## 🔧 Troubleshooting

If you have issues:
1. Make sure you're in the correct Firebase project
2. Check that Authentication is enabled in Firebase Console
3. Verify your app is running on `http://localhost:3001`
4. Check the browser console for any errors

---

**Ready to create your admin user!** 🚀
