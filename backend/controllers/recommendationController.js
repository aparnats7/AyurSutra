const Recommendation = require('../models/Recommendation');

// Get user recommendations
exports.getUserRecommendations = async (req, res) => {
  try {
    const recommendations = await Recommendation.find({ userId: req.user._id })
      .sort({ createdAt: -1 });
    res.json({ recommendations });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get latest recommendation
exports.getLatestRecommendation = async (req, res) => {
  try {
    const recommendation = await Recommendation.findOne({ userId: req.user._id })
      .sort({ createdAt: -1 });
    res.json({ recommendation });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
