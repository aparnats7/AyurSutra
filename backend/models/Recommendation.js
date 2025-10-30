const mongoose = require('mongoose');

const recommendationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  doshaType: {
    type: String,
    required: true
  },
  herbs: [{
    type: String
  }],
  yogaPoses: [{
    type: String
  }],
  dietPlan: {
    type: String
  },
  lifestyleChanges: [{
    type: String
  }],
  generatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Recommendation', recommendationSchema);
