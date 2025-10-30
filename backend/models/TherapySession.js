const mongoose = require('mongoose');

const therapySessionSchema = new mongoose.Schema({
  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Patient',
    required: true
  },
  doctorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  therapistId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  therapyType: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  time: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['Scheduled', 'Completed', 'Cancelled', 'In Progress'],
    default: 'Scheduled'
  },
  notes: {
    type: String
  },
  duration: {
    type: Number // in minutes
  },
  cost: {
    type: Number
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('TherapySession', therapySessionSchema);
