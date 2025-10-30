require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('./models/User');
const Patient = require('./models/Patient');
const TherapySession = require('./models/TherapySession');
const Feedback = require('./models/Feedback');
const Inventory = require('./models/Inventory');
const Billing = require('./models/Billing');
const Assessment = require('./models/Assessment');
const Recommendation = require('./models/Recommendation');
const Article = require('./models/Article');
const Appointment = require('./models/Appointment');
const Contact = require('./models/Contact');

const seed = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Promise.all([
      User.deleteMany(),
      Patient.deleteMany(),
      TherapySession.deleteMany(),
      Feedback.deleteMany(),
      Inventory.deleteMany(),
      Billing.deleteMany(),
      Assessment.deleteMany(),
      Recommendation.deleteMany(),
      Article.deleteMany(),
      Appointment.deleteMany(),
      Contact.deleteMany()
    ]);
    console.log('🗑️  Cleared existing data');

    // Hash password
    const hashedPassword = await bcrypt.hash('password123', 10);

    // Create Users
    const admin = await User.create({
      name: 'Anjali Salunkhe',
      email: 'admin@ayursutra.com',
      password: hashedPassword,
      role: 'admin',
      gender: 'female',
      age: 35,
      contact: '+91-9876543210'
    });

    const doctor1 = await User.create({
      name: 'Dr. Meera Rao',
      email: 'meera@ayursutra.com',
      password: hashedPassword,
      role: 'doctor',
      gender: 'female',
      age: 42,
      contact: '+91-9876543211',
      specialization: 'Panchakarma Specialist'
    });

    const doctor2 = await User.create({
      name: 'Dr. Kavita Deshmukh',
      email: 'kavita@ayursutra.com',
      password: hashedPassword,
      role: 'doctor',
      gender: 'female',
      age: 38,
      contact: '+91-9876543212',
      specialization: 'Ayurvedic Physician'
    });

    const therapist1 = await User.create({
      name: 'Rajesh Patil',
      email: 'rajesh@ayursutra.com',
      password: hashedPassword,
      role: 'therapist',
      gender: 'male',
      age: 30,
      contact: '+91-9876543213'
    });

    const therapist2 = await User.create({
      name: 'Priya Sharma',
      email: 'priya@ayursutra.com',
      password: hashedPassword,
      role: 'therapist',
      gender: 'female',
      age: 28,
      contact: '+91-9876543214'
    });

    const patient1 = await User.create({
      name: 'Rahul Patil',
      email: 'rahul@ayursutra.com',
      password: hashedPassword,
      role: 'patient',
      gender: 'male',
      age: 25,
      contact: '+91-9876543215',
      healthGoals: 'Stress management and better sleep'
    });

    const patient2 = await User.create({
      name: 'Anjali Joshi',
      email: 'anjali@ayursutra.com',
      password: hashedPassword,
      role: 'patient',
      gender: 'female',
      age: 32,
      contact: '+91-9876543216',
      healthGoals: 'Weight management and digestive health'
    });

    const patient3 = await User.create({
      name: 'Vikram Singh',
      email: 'vikram@ayursutra.com',
      password: hashedPassword,
      role: 'patient',
      gender: 'male',
      age: 45,
      contact: '+91-9876543217',
      healthGoals: 'Joint pain relief'
    });

    console.log('👥 Created users');

    // Create Patient Profiles
    const patientProfile1 = await Patient.create({
      userId: patient1._id,
      ailment: 'Stress & Fatigue',
      doshaType: 'Vata'
    });

    const patientProfile2 = await Patient.create({
      userId: patient2._id,
      ailment: 'Digestive Issues',
      doshaType: 'Pitta'
    });

    const patientProfile3 = await Patient.create({
      userId: patient3._id,
      ailment: 'Joint Pain',
      doshaType: 'Kapha'
    });

    console.log('🏥 Created patient profiles');

    // Create Assessments
    await Assessment.create({
      userId: patient1._id,
      answers: {
        weight: 70,
        height: 175,
        dietType: 'Vegetarian',
        sleepHours: 5,
        stressLevel: 'high',
        activityLevel: 'low',
        currentIssues: ['Stress', 'Insomnia', 'Fatigue']
      },
      doshaType: 'Vata',
      recommendations: 'Your dosha type is Vata'
    });

    await Assessment.create({
      userId: patient2._id,
      answers: {
        weight: 65,
        height: 160,
        dietType: 'Mixed',
        sleepHours: 7,
        stressLevel: 'medium',
        activityLevel: 'medium',
        currentIssues: ['Acidity', 'Bloating']
      },
      doshaType: 'Pitta',
      recommendations: 'Your dosha type is Pitta'
    });

    console.log('📋 Created assessments');

    // Create Recommendations
    await Recommendation.create({
      userId: patient1._id,
      doshaType: 'Vata',
      herbs: ['Ashwagandha', 'Tulsi', 'Brahmi'],
      yogaPoses: ['Vrikshasana', 'Balasana', 'Shavasana'],
      dietPlan: 'Warm, cooked foods. Include ghee, soups, and root vegetables. Avoid cold, raw foods.',
      lifestyleChanges: ['Regular sleep schedule', 'Warm oil massage', 'Meditation']
    });

    await Recommendation.create({
      userId: patient2._id,
      doshaType: 'Pitta',
      herbs: ['Neem', 'Aloe Vera', 'Sandalwood'],
      yogaPoses: ['Sheetali Pranayama', 'Moon Salutation', 'Shavasana'],
      dietPlan: 'Cool, refreshing foods. Include cucumber, coconut, and sweet fruits. Avoid spicy foods.',
      lifestyleChanges: ['Avoid excessive heat', 'Practice cooling breathing', 'Stay hydrated']
    });

    console.log('💊 Created recommendations');

    // Create Therapy Sessions
    const therapy1 = await TherapySession.create({
      patientId: patientProfile1._id,
      doctorId: doctor1._id,
      therapistId: therapist1._id,
      therapyType: 'Abhyanga (Oil Massage)',
      date: new Date('2025-11-01'),
      time: '10:00 AM',
      status: 'Completed',
      notes: 'Full-body relaxation therapy completed successfully',
      duration: 60,
      cost: 2500
    });

    const therapy2 = await TherapySession.create({
      patientId: patientProfile2._id,
      doctorId: doctor2._id,
      therapistId: therapist2._id,
      therapyType: 'Shirodhara',
      date: new Date('2025-11-05'),
      time: '11:00 AM',
      status: 'Scheduled',
      notes: 'Stress relief therapy',
      duration: 45,
      cost: 3000
    });

    const therapy3 = await TherapySession.create({
      patientId: patientProfile3._id,
      doctorId: doctor1._id,
      therapistId: therapist1._id,
      therapyType: 'Kati Basti',
      date: new Date('2025-10-28'),
      time: '02:00 PM',
      status: 'Completed',
      notes: 'Lower back pain relief therapy',
      duration: 40,
      cost: 2000
    });

    console.log('💆 Created therapy sessions');

    // Create Appointments
    await Appointment.create({
      doctorId: doctor1._id,
      userId: patient1._id,
      date: new Date('2025-11-10'),
      time: '10:00 AM',
      issue: 'Consultation for stress management',
      status: 'confirmed'
    });

    await Appointment.create({
      doctorId: doctor2._id,
      userId: patient2._id,
      date: new Date('2025-11-12'),
      time: '03:00 PM',
      issue: 'Follow-up for digestive issues',
      status: 'pending'
    });

    console.log('📅 Created appointments');

    // Create Feedback
    await Feedback.create({
      patientId: patientProfile1._id,
      sessionId: therapy1._id,
      rating: 5,
      comments: 'Amazing therapy experience! Felt very relaxed and rejuvenated.'
    });

    await Feedback.create({
      patientId: patientProfile3._id,
      sessionId: therapy3._id,
      rating: 4,
      comments: 'Good therapy, pain has reduced significantly.'
    });

    console.log('⭐ Created feedback');

    // Create Inventory
    await Inventory.create([
      {
        itemName: 'Sesame Oil',
        quantity: 10,
        unit: 'Liters',
        expiryDate: new Date('2026-01-01'),
        category: 'Oils',
        minStockLevel: 5
      },
      {
        itemName: 'Herbal Powder Mix',
        quantity: 25,
        unit: 'Packs',
        expiryDate: new Date('2025-12-10'),
        category: 'Herbs',
        minStockLevel: 10
      },
      {
        itemName: 'Ashwagandha',
        quantity: 50,
        unit: 'Bottles',
        expiryDate: new Date('2026-06-15'),
        category: 'Supplements',
        minStockLevel: 15
      },
      {
        itemName: 'Brahmi Oil',
        quantity: 8,
        unit: 'Bottles',
        expiryDate: new Date('2025-12-31'),
        category: 'Oils',
        minStockLevel: 5
      },
      {
        itemName: 'Massage Table',
        quantity: 3,
        unit: 'Units',
        category: 'Equipment',
        minStockLevel: 2
      }
    ]);

    console.log('📦 Created inventory items');

    // Create Billing
    await Billing.create({
      patientId: patientProfile1._id,
      sessionId: therapy1._id,
      amount: 2500,
      paymentStatus: 'Paid',
      paymentMethod: 'UPI',
      date: new Date('2025-11-01'),
      invoiceNumber: 'INV-2025-001'
    });

    await Billing.create({
      patientId: patientProfile2._id,
      sessionId: therapy2._id,
      amount: 3000,
      paymentStatus: 'Pending',
      date: new Date('2025-11-05'),
      invoiceNumber: 'INV-2025-002'
    });

    await Billing.create({
      patientId: patientProfile3._id,
      sessionId: therapy3._id,
      amount: 2000,
      paymentStatus: 'Paid',
      paymentMethod: 'Cash',
      date: new Date('2025-10-28'),
      invoiceNumber: 'INV-2025-003'
    });

    console.log('💰 Created billing records');

    // Create Articles
    await Article.create([
      {
        doctorId: doctor1._id,
        title: 'Ayurvedic Herbs for Better Sleep',
        content: 'Ashwagandha and Brahmi are powerful herbs that can promote relaxation and improve sleep quality. Ashwagandha helps reduce stress and anxiety, while Brahmi calms the mind and enhances cognitive function. For best results, take these herbs 30 minutes before bedtime with warm milk.',
        tags: ['Herbs', 'Sleep', 'Wellness'],
        category: 'Herbs'
      },
      {
        doctorId: doctor2._id,
        title: 'Yoga for Digestive Health',
        content: 'Practicing specific yoga poses can significantly improve digestive health. Try Pavanamuktasana (Wind-Relieving Pose) and Surya Namaskar (Sun Salutation) daily. These poses massage the abdominal organs, improve blood circulation, and aid in better digestion.',
        tags: ['Yoga', 'Digestive Health', 'Exercise'],
        category: 'Yoga'
      },
      {
        doctorId: doctor1._id,
        title: 'Understanding Your Dosha Type',
        content: 'According to Ayurveda, there are three doshas: Vata, Pitta, and Kapha. Each person has a unique combination of these doshas that determines their physical and mental characteristics. Understanding your dosha helps in choosing the right diet, lifestyle, and treatments.',
        tags: ['Dosha', 'Ayurveda', 'Wellness'],
        category: 'General'
      },
      {
        doctorId: doctor2._id,
        title: 'Benefits of Abhyanga (Oil Massage)',
        content: 'Abhyanga is a traditional Ayurvedic oil massage that offers numerous benefits including improved circulation, detoxification, stress relief, and better sleep. Regular practice of Abhyanga nourishes the skin, strengthens the immune system, and promotes overall well-being.',
        tags: ['Therapy', 'Massage', 'Wellness'],
        category: 'Therapy'
      },
      {
        doctorId: doctor1._id,
        title: 'Ayurvedic Diet for Weight Management',
        content: 'Ayurveda emphasizes eating according to your dosha type for optimal weight management. Include warm, cooked foods, avoid processed items, and eat mindfully. Spices like ginger, turmeric, and cumin boost metabolism and aid digestion.',
        tags: ['Diet', 'Weight Management', 'Nutrition'],
        category: 'Diet'
      }
    ]);

    console.log('📰 Created articles');

    // Create Contact Messages
    await Contact.create([
      {
        name: 'Suresh Kumar',
        email: 'suresh@example.com',
        message: 'I would like to know more about Panchakarma therapy. Can you provide more details?',
        status: 'new'
      },
      {
        name: 'Lakshmi Iyer',
        email: 'lakshmi@example.com',
        message: 'Do you offer online consultations? I am located in Bangalore.',
        status: 'read'
      }
    ]);

    console.log('📧 Created contact messages');

    console.log('\n✅ AyurSutra demo data seeded successfully!');
    console.log('\n📝 Test Credentials:');
    console.log('Admin: admin@ayursutra.com / password123');
    console.log('Doctor: meera@ayursutra.com / password123');
    console.log('Therapist: rajesh@ayursutra.com / password123');
    console.log('Patient: rahul@ayursutra.com / password123');

    mongoose.connection.close();
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
};

seed();
