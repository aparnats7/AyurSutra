const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  ailment: {
    type: String
  },
  therapyHistory: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'TherapySession'
  }],
  doshaType: {
    type: String,
    enum: ['Vata', 'Pitta', 'Kapha', 'Vata-Pitta', 'Pitta-Kapha', 'Vata-Kapha']
  },
  medicalHistory: {
    type: String
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Patient', patientSchema);
