const mongoose = require('mongoose');

const assessmentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  answers: {
    weight: Number,
    height: Number,
    dietType: String,
    sleepHours: Number,
    stressLevel: String,
    activityLevel: String,
    currentIssues: [String],
    lifestyle: String
  },
  doshaType: {
    type: String,
    enum: ['Vata', 'Pitta', 'Kapha', 'Vata-Pitta', 'Pitta-Kapha', 'Vata-Kapha']
  },
  recommendations: {
    type: String
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Assessment', assessmentSchema);
