const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['admin', 'doctor', 'therapist', 'patient'],
    default: 'patient'
  },
  gender: {
    type: String,
    enum: ['male', 'female', 'other']
  },
  age: {
    type: Number,
    min: 0
  },
  contact: {
    type: String
  },
  healthGoals: {
    type: String
  },
  specialization: {
    type: String // For doctors
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('User', userSchema);
