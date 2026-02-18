const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  message: {
    type: String,
    required: true,
    trim: true
  },
  type: {
    type: String,
    enum: ['patient_registration', 'therapy_completion', 'billing', 'system'],
    default: 'system'
  },
  read: {
    type: Boolean,
    default: false
  },
  targetRole: {
    type: String,
    enum: ['admin', 'doctor', 'therapist', 'patient', 'all'],
    default: 'admin'
  },
  relatedId: {
    type: mongoose.Schema.Types.ObjectId,
    refPath: 'relatedModel'
  },
  relatedModel: {
    type: String,
    enum: ['Patient', 'TherapySession', 'Billing', 'User']
  }
}, {
  timestamps: true
});

// Static method to create notifications
notificationSchema.statics.createNotification = async function(data) {
  const notification = new this(data);
  await notification.save();
  return notification;
};

// Static method to get notifications for a role
notificationSchema.statics.getNotificationsForRole = async function(role) {
  return await this.find({
    $or: [
      { targetRole: role },
      { targetRole: 'all' }
    ]
  }).sort({ createdAt: -1 });
};

module.exports = mongoose.model('Notification', notificationSchema);
