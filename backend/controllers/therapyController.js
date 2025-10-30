const TherapySession = require('../models/TherapySession');
const Patient = require('../models/Patient');

// Get all therapy types (static data)
exports.getTherapyTypes = async (req, res) => {
  try {
    const therapies = [
      {
        id: 1,
        name: 'Abhyanga (Oil Massage)',
        description: 'Full-body warm oil massage for relaxation and detoxification',
        duration: 60,
        cost: 2500,
        category: 'Massage'
      },
      {
        id: 2,
        name: 'Shirodhara',
        description: 'Continuous stream of warm oil on forehead for mental clarity',
        duration: 45,
        cost: 3000,
        category: 'Therapy'
      },
      {
        id: 3,
        name: 'Panchakarma',
        description: 'Complete detoxification and rejuvenation program',
        duration: 120,
        cost: 8000,
        category: 'Detox'
      },
      {
        id: 4,
        name: 'Nasya',
        description: 'Nasal administration of medicated oils for respiratory health',
        duration: 30,
        cost: 1500,
        category: 'Therapy'
      },
      {
        id: 5,
        name: 'Kati Basti',
        description: 'Lower back therapy with warm medicated oil',
        duration: 40,
        cost: 2000,
        category: 'Pain Relief'
      }
    ];
    res.json({ therapies });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Create therapy session
exports.createTherapySession = async (req, res) => {
  try {
    const { therapyType, date, time, notes, doctorId, therapistId, duration, cost } = req.body;
    
    // Get patient profile
    const patient = await Patient.findOne({ userId: req.user._id });
    if (!patient) {
      return res.status(404).json({ message: 'Patient profile not found' });
    }

    const session = await TherapySession.create({
      patientId: patient._id,
      doctorId,
      therapistId,
      therapyType,
      date,
      time,
      notes,
      duration,
      cost,
      status: 'Scheduled'
    });

    // Add to patient's therapy history
    patient.therapyHistory.push(session._id);
    await patient.save();

    res.status(201).json({
      message: 'Therapy session booked successfully',
      session
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get patient therapy sessions
exports.getPatientSessions = async (req, res) => {
  try {
    const patient = await Patient.findOne({ userId: req.user._id });
    if (!patient) {
      return res.status(404).json({ message: 'Patient profile not found' });
    }

    const sessions = await TherapySession.find({ patientId: patient._id })
      .populate('doctorId', 'name specialization')
      .populate('therapistId', 'name')
      .sort({ date: -1 });

    res.json({ sessions });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get therapist sessions
exports.getTherapistSessions = async (req, res) => {
  try {
    const sessions = await TherapySession.find({ therapistId: req.user._id })
      .populate('patientId')
      .populate({
        path: 'patientId',
        populate: { path: 'userId', select: 'name age gender contact' }
      })
      .sort({ date: -1 });

    res.json({ sessions });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update session status
exports.updateSessionStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, notes } = req.body;

    const session = await TherapySession.findByIdAndUpdate(
      id,
      { status, notes },
      { new: true }
    );

    res.json({
      message: 'Session updated successfully',
      session
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get all sessions (for doctor/admin)
exports.getAllSessions = async (req, res) => {
  try {
    const sessions = await TherapySession.find()
      .populate('patientId')
      .populate({
        path: 'patientId',
        populate: { path: 'userId', select: 'name age gender' }
      })
      .populate('doctorId', 'name specialization')
      .populate('therapistId', 'name')
      .sort({ date: -1 });

    res.json({ sessions });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
