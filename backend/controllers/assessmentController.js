const Assessment = require('../models/Assessment');
const Recommendation = require('../models/Recommendation');

// AI Logic for Dosha determination (simplified)
const determineDoshaType = (answers) => {
  const { weight, height, stressLevel, sleepHours, activityLevel } = answers;
  
  // Simplified logic - in production, use more sophisticated algorithm
  if (stressLevel === 'high' && sleepHours < 6) {
    return 'Vata';
  } else if (activityLevel === 'high' && stressLevel === 'medium') {
    return 'Pitta';
  } else if (activityLevel === 'low' && sleepHours > 8) {
    return 'Kapha';
  }
  
  return 'Vata-Pitta'; // Default
};

// Generate recommendations based on dosha
const generateRecommendations = (doshaType) => {
  const recommendations = {
    'Vata': {
      herbs: ['Ashwagandha', 'Tulsi', 'Brahmi'],
      yogaPoses: ['Vrikshasana', 'Balasana', 'Shavasana'],
      dietPlan: 'Warm, cooked foods. Include ghee, soups, and root vegetables. Avoid cold, raw foods.',
      lifestyleChanges: ['Regular sleep schedule', 'Warm oil massage', 'Meditation']
    },
    'Pitta': {
      herbs: ['Neem', 'Aloe Vera', 'Sandalwood'],
      yogaPoses: ['Sheetali Pranayama', 'Moon Salutation', 'Shavasana'],
      dietPlan: 'Cool, refreshing foods. Include cucumber, coconut, and sweet fruits. Avoid spicy foods.',
      lifestyleChanges: ['Avoid excessive heat', 'Practice cooling breathing', 'Stay hydrated']
    },
    'Kapha': {
      herbs: ['Ginger', 'Turmeric', 'Trikatu'],
      yogaPoses: ['Surya Namaskar', 'Bhujangasana', 'Kapalabhati'],
      dietPlan: 'Light, warm, spicy foods. Include ginger, garlic, and leafy greens. Avoid heavy, oily foods.',
      lifestyleChanges: ['Regular exercise', 'Early morning routine', 'Dry brushing']
    },
    'Vata-Pitta': {
      herbs: ['Ashwagandha', 'Brahmi', 'Shatavari'],
      yogaPoses: ['Vrikshasana', 'Balasana', 'Alternate Nostril Breathing'],
      dietPlan: 'Balanced warm meals. Include ghee, sweet fruits, and cooked vegetables.',
      lifestyleChanges: ['Balanced routine', 'Stress management', 'Adequate rest']
    }
  };

  return recommendations[doshaType] || recommendations['Vata-Pitta'];
};

// Create assessment
exports.createAssessment = async (req, res) => {
  try {
    const { answers } = req.body;
    const userId = req.user._id;

    // Determine dosha type
    const doshaType = determineDoshaType(answers);

    // Create assessment
    const assessment = await Assessment.create({
      userId,
      answers,
      doshaType,
      recommendations: `Your dosha type is ${doshaType}`
    });

    // Generate and save recommendations
    const recommendationData = generateRecommendations(doshaType);
    const recommendation = await Recommendation.create({
      userId,
      doshaType,
      ...recommendationData
    });

    res.status(201).json({
      message: 'Assessment completed successfully',
      assessment,
      recommendation
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get user assessments
exports.getUserAssessments = async (req, res) => {
  try {
    const assessments = await Assessment.find({ userId: req.user._id })
      .sort({ createdAt: -1 });
    res.json({ assessments });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get latest assessment
exports.getLatestAssessment = async (req, res) => {
  try {
    const assessment = await Assessment.findOne({ userId: req.user._id })
      .sort({ createdAt: -1 });
    res.json({ assessment });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
