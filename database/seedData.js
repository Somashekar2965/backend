const { db } = require('../firebaseAdmin');

const seedData = async () => {
  // Seed demo community
  await db.collection('communities').doc('demo-slum-1').set({
    name: 'Demo Slum Community 1',
    members: 150,
    waterSaved: 0,
    electricitySaved: 0,
    wasteReduced: 0,
    createdAt: new Date()
  });

  console.log('✅ Seed data created');
};

seedData().catch(console.error);