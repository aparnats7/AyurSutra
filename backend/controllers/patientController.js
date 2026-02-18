const Patient = require('../models/Patient');

// 🔹 Get Patient Profile
exports.getPatientProfile = async (req, res) => {
  try {
    const patient = await Patient.findOne({ userId: req.user._id })
      .populate('userId', 'name email age gender contact');

    if (!patient) {
      return res.status(404).json({ message: 'Patient profile not found' });
    }

    res.json({ patient });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// 🔹 Update Patient Profile
exports.updatePatientProfile = async (req, res) => {
  try {
    const { ailment, medicalHistory, doshaType, address, emergencyContact, healthGoals } = req.body;

    const patient = await Patient.findOneAndUpdate(
      { userId: req.user._id },
      { 
        ailment, 
        medicalHistory, 
        doshaType, 
        address, 
        emergencyContact,
        healthGoals
      },
      { new: true, runValidators: false }
    ).populate('userId', 'name email');

    if (!patient) {
      return res.status(404).json({ message: 'Patient profile not found' });
    }

    res.json({
      message: 'Profile updated successfully',
      patient
    });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
