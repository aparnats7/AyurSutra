const User = require('../models/User');
const Patient = require('../models/Patient');
const TherapySession = require('../models/TherapySession');
const Billing = require('../models/Billing');
const Inventory = require('../models/Inventory');
const Practitioner = require('../models/Practitioner');
const bcrypt = require('bcryptjs');

// Notification schema (inline for now, could be moved to separate model)
const Notification = require('../models/Notification');

// Get dashboard stats
exports.getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalPatients = await Patient.countDocuments();
    const activeSessions = await TherapySession.countDocuments({ status: 'Scheduled' });
    const totalInventory = await Inventory.countDocuments();
    const pendingBills = await Billing.countDocuments({ paymentStatus: 'Pending' });

    res.json({
      stats: {
        totalUsers,
        totalPatients,
        activeSessions,
        totalInventory,
        pendingBills
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get all users
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json({ users });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update user
exports.updateUser = async (req, res) => {
  try {
    const { name, email, role, gender, age, contact } = req.body;
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { name, email, role, gender, age, contact },
      { new: true }
    ).select('-password');

    res.json({ message: 'User updated successfully', user });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Delete user
exports.deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Add admin
exports.addAdmin = async (req, res) => {
  try {
    const { name, email, password, gender, age, contact } = req.body;

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email });
    if (existingAdmin) {
      return res.status(400).json({ message: 'Admin with this email already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create admin user
    const admin = new User({
      name,
      email,
      password: hashedPassword,
      role: 'admin',
      gender,
      age,
      contact
    });

    await admin.save();

    // Remove password from response
    const adminResponse = admin.toObject();
    delete adminResponse.password;

    res.status(201).json({ 
      message: 'Admin added successfully', 
      admin: adminResponse 
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Add practitioner
exports.addPractitioner = async (req, res) => {
  try {
    const { 
      name, 
      email, 
      password, 
      gender, 
      age, 
      contact, 
      specialization,
      experienceYears,
      consultationFee,
      availabilitySlots
    } = req.body;

    // Check if practitioner already exists
    const existingPractitioner = await User.findOne({ email });
    if (existingPractitioner) {
      return res.status(400).json({ message: 'Practitioner with this email already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create practitioner user
    const practitionerUser = new User({
      name,
      email,
      password: hashedPassword,
      role: 'therapist',
      gender,
      age,
      contact,
      specialization
    });

    await practitionerUser.save();

    // Create practitioner profile
    const practitioner = new Practitioner({
      userId: practitionerUser._id,
      specialization,
      experienceYears,
      consultationFee,
      availabilitySlots: availabilitySlots || []
    });

    await practitioner.save();

    // Create notification
    await Notification.createNotification({
      title: 'New Practitioner Added',
      message: `${name} has been added as a new practitioner.`,
      type: 'system',
      targetRole: 'admin',
      relatedId: practitionerUser._id,
      relatedModel: 'User'
    });

    // Remove password from response
    const userResponse = practitionerUser.toObject();
    delete userResponse.password;

    res.status(201).json({ 
      message: 'Practitioner added successfully', 
      user: userResponse,
      practitioner
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get notifications
exports.getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.getNotificationsForRole('admin');
    res.json({ notifications });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Mark notification as read
exports.markNotificationAsRead = async (req, res) => {
  try {
    const notification = await Notification.findByIdAndUpdate(
      req.params.id,
      { read: true },
      { new: true }
    );
    
    if (!notification) {
      return res.status(404).json({ message: 'Notification not found' });
    }

    res.json({ message: 'Notification marked as read', notification });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Mark all notifications as read
exports.markAllNotificationsAsRead = async (req, res) => {
  try {
    await Notification.updateMany(
      { targetRole: 'admin', read: false },
      { read: true }
    );
    
    res.json({ message: 'All notifications marked as read' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
