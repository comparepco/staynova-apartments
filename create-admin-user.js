// Simple script to create admin user
const { initializeApp } = require('firebase/app');
const { getAuth, createUserWithEmailAndPassword } = require('firebase/auth');

const firebaseConfig = {
  apiKey: "AIzaSyBRGocfMg86VYfA0D1IIGZn-7FagS6vD-g",
  authDomain: "staynovaapartments.firebaseapp.com",
  projectId: "staynovaapartments",
  storageBucket: "staynovaapartments.firebasestorage.app",
  messagingSenderId: "422560424639",
  appId: "1:422560424639:web:021df73a4094f0bb6c5c0a"
};

async function createAdminUser() {
  try {
    // Initialize Firebase
    const app = initializeApp(firebaseConfig);
    const auth = getAuth(app);

    console.log('🔥 Creating admin user...');
    
    // Create user with email and password
    const userCredential = await createUserWithEmailAndPassword(
      auth, 
      'admin@staynova.com', 
      'Admin123!'
    );

    const user = userCredential.user;
    
    console.log('✅ Admin user created successfully!');
    console.log(`   Email: ${user.email}`);
    console.log(`   UID: ${user.uid}`);
    console.log('');
    console.log('🔑 Login credentials:');
    console.log('   Email: admin@staynova.com');
    console.log('   Password: Admin123!');
    console.log('');
    console.log('🌐 You can now login at: http://localhost:3001/auth/signin');

  } catch (error) {
    console.error('❌ Error creating admin user:', error.message);
    
    if (error.code === 'auth/email-already-in-use') {
      console.log('ℹ️  Admin user already exists!');
      console.log('🔑 You can login with:');
      console.log('   Email: admin@staynova.com');
      console.log('   Password: Admin123!');
    }
  }
}

createAdminUser();
