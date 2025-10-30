const User = require('../models/User');
const Patient = require('../models/Patient');
const TherapySession = require('../models/TherapySession');
const Billing = require('../models/Billing');
const Inventory = require('../models/Inventory');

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
