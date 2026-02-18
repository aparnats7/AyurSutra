const Review = require('../models/Review');
const Patient = require('../models/Patient');
const Practitioner = require('../models/Practitioner');


// 🔹 Create Review
exports.createReview = async (req, res) => {
  try {
    const { practitionerId, rating, comment } = req.body;

    const patient = await Patient.findOne({ userId: req.user._id });
    if (!patient) {
      return res.status(404).json({ message: 'Patient profile not found' });
    }

    const practitioner = await Practitioner.findById(practitionerId);
    if (!practitioner) {
      return res.status(404).json({ message: 'Practitioner not found' });
    }

    const review = await Review.create({
      patientId: patient._id,
      practitionerId,
      rating,
      comment
    });

    // 🔥 Update Practitioner Rating
    const reviews = await Review.find({ practitionerId });

    const totalReviews = reviews.length;
    const averageRating =
      reviews.reduce((acc, item) => acc + item.rating, 0) / totalReviews;

    practitioner.averageRating = averageRating;
    practitioner.totalReviews = totalReviews;

    await practitioner.save();

    res.status(201).json({
      message: 'Review added successfully',
      review
    });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};


// 🔹 Get Reviews For Practitioner
exports.getPractitionerReviews = async (req, res) => {
  try {
    const reviews = await Review.find({
      practitionerId: req.params.practitionerId
    })
      .populate('patientId', 'fullName')
      .sort({ createdAt: -1 });

    res.json({ reviews });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get My Reviews (Patient's own reviews)
exports.getMyReviews = async (req, res) => {
  try {
    const patient = await Patient.findOne({ userId: req.user._id });
    if (!patient) {
      return res.status(404).json({ message: 'Patient profile not found' });
    }

    const reviews = await Review.find({
      patientId: patient._id
    })
      .populate({
        path: 'practitionerId',
        populate: { path: 'userId', select: 'name' }
      })
      .sort({ createdAt: -1 });

    res.json({ reviews });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
