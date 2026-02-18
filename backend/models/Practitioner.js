const mongoose = require('mongoose');

const practitionerSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    specialization: {
      type: String,
      trim: true,
    },

    experienceYears: {
      type: Number,
      min: 0,
    },

    consultationFee: {
      type: Number,
    },

    availabilitySlots: [
      {
        day: String,
        startTime: String,
        endTime: String,
      },
    ],
    averageRating: {
      type: Number,
      default: 0,
    },

    totalReviews: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Practitioner', practitionerSchema);
