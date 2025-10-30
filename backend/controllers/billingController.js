const Billing = require('../models/Billing');
const Patient = require('../models/Patient');

// Get all bills (admin)
exports.getAllBills = async (req, res) => {
  try {
    const bills = await Billing.find()
      .populate({
        path: 'patientId',
        populate: { path: 'userId', select: 'name email contact' }
      })
      .populate('sessionId')
      .sort({ date: -1 });

    res.json({ bills });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get patient bills
exports.getPatientBills = async (req, res) => {
  try {
    const patient = await Patient.findOne({ userId: req.user._id });
    if (!patient) {
      return res.status(404).json({ message: 'Patient profile not found' });
    }

    const bills = await Billing.find({ patientId: patient._id })
      .populate('sessionId')
      .sort({ date: -1 });

    res.json({ bills });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Create bill
exports.createBill = async (req, res) => {
  try {
    const { patientId, sessionId, amount, paymentMethod } = req.body;

    // Generate invoice number
    const invoiceNumber = `INV-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    const bill = await Billing.create({
      patientId,
      sessionId,
      amount,
      paymentMethod,
      invoiceNumber,
      paymentStatus: 'Pending'
    });

    res.status(201).json({
      message: 'Bill created successfully',
      bill
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update bill status
exports.updateBillStatus = async (req, res) => {
  try {
    const { paymentStatus, paymentMethod } = req.body;

    const bill = await Billing.findByIdAndUpdate(
      req.params.id,
      { paymentStatus, paymentMethod },
      { new: true }
    );

    res.json({
      message: 'Bill updated successfully',
      bill
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
