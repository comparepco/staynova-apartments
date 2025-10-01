const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function createAdminUser() {
  try {
    // Check if admin user already exists
    const existingAdmin = await prisma.user.findFirst({
      where: {
        OR: [
          { email: 'admin@staynova.com' },
          { role: 'ADMIN' }
        ]
      }
    });

    if (existingAdmin) {
      console.log('✅ Admin user already exists:');
      console.log(`   Email: ${existingAdmin.email}`);
      console.log(`   Name: ${existingAdmin.name}`);
      console.log(`   Role: ${existingAdmin.role}`);
      console.log(`   ID: ${existingAdmin.id}`);
      return;
    }

    // Create admin user
    const adminUser = await prisma.user.create({
      data: {
        id: 'admin-' + Date.now(), // Unique ID
        email: 'admin@staynova.com',
        name: 'Admin User',
        role: 'ADMIN',
        emailVerified: new Date(),
        image: null,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    });

    console.log('✅ Admin user created successfully!');
    console.log(`   Email: ${adminUser.email}`);
    console.log(`   Name: ${adminUser.name}`);
    console.log(`   Role: ${adminUser.role}`);
    console.log(`   ID: ${adminUser.id}`);
    console.log('');
    console.log('🔐 You can now login with:');
    console.log('   Email: admin@staynova.com');
    console.log('   Password: (use Firebase Auth to set password)');
    console.log('');
    console.log('📝 Note: You need to create this user in Firebase Console first:');
    console.log('   1. Go to Firebase Console → Authentication → Users');
    console.log('   2. Click "Add user"');
    console.log('   3. Email: admin@staynova.com');
    console.log('   4. Password: (choose a secure password)');
    console.log('   5. The user will be automatically synced to your database');

  } catch (error) {
    console.error('❌ Error creating admin user:', error);
  } finally {
    await prisma.$disconnect();
  }
}

createAdminUser();
