const Feedback = require('../models/Feedback');
const Patient = require('../models/Patient');

// Create feedback
exports.createFeedback = async (req, res) => {
  try {
    const { sessionId, rating, comments } = req.body;
    
    const patient = await Patient.findOne({ userId: req.user._id });
    if (!patient) {
      return res.status(404).json({ message: 'Patient profile not found' });
    }

    const feedback = await Feedback.create({
      patientId: patient._id,
      sessionId,
      rating,
      comments
    });

    res.status(201).json({
      message: 'Feedback submitted successfully',
      feedback
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get all feedback (admin/doctor)
exports.getAllFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.find()
      .populate({
        path: 'patientId',
        populate: { path: 'userId', select: 'name email' }
      })
      .populate('sessionId')
      .sort({ createdAt: -1 });

    res.json({ feedback });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get patient feedback
exports.getPatientFeedback = async (req, res) => {
  try {
    const patient = await Patient.findOne({ userId: req.user._id });
    if (!patient) {
      return res.status(404).json({ message: 'Patient profile not found' });
    }

    const feedback = await Feedback.find({ patientId: patient._id })
      .populate('sessionId')
      .sort({ createdAt: -1 });

    res.json({ feedback });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
