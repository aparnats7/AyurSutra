import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import { Leaf, Activity, Calendar, Loader } from 'lucide-react';

const Recommendations = () => {
  const [recommendation, setRecommendation] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRecommendation();
  }, []);

  const fetchRecommendation = async () => {
    try {
      const response = await api.get('/recommendations/latest');
      setRecommendation(response.data.recommendation);
    } catch (error) {
      console.error('Error fetching recommendations:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="page-container min-h-screen flex items-center justify-center">
        <Loader className="h-8 w-8 animate-spin text-ayur-green" />
      </div>
    );
  }

  if (!recommendation) {
    return (
      <div className="page-container min-h-screen py-12">
        <div className="container-custom max-w-2xl text-center">
          <div className="card">
            <Activity className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-800 mb-2">No Recommendations Yet</h2>
            <p className="text-gray-600 mb-6">
              Complete your health assessment to receive personalized Ayurvedic recommendations.
            </p>
            <Link to="/assessment" className="btn-primary inline-block">
              Start Assessment
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container min-h-screen py-12">
      <div className="container-custom max-w-4xl">
        <h1 className="text-3xl font-bold text-ayur-darkgreen mb-8">Your Personalized Recommendations</h1>

        {/* Dosha Type */}
        <div className="card mb-8 bg-gradient-to-br from-ayur-lightgreen to-white">
          <div className="flex items-center space-x-4">
            <Leaf className="h-12 w-12 text-ayur-green" />
            <div>
              <h2 className="text-2xl font-bold text-ayur-darkgreen">
                Your Dosha Type: {recommendation.doshaType}
              </h2>
              <p className="text-gray-600 mt-1">
                Generated on {new Date(recommendation.generatedAt).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>

        {/* Recommended Herbs */}
        <div className="card mb-6">
          <h3 className="text-xl font-bold text-ayur-darkgreen mb-4 flex items-center">
            <span className="text-2xl mr-2">🌿</span>
            Recommended Herbs
          </h3>
          <div className="grid md:grid-cols-3 gap-3">
            {recommendation.herbs?.map((herb, index) => (
              <div key={index} className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                <p className="font-semibold text-green-800">{herb}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Yoga Poses */}
        <div className="card mb-6">
          <h3 className="text-xl font-bold text-ayur-darkgreen mb-4 flex items-center">
            <span className="text-2xl mr-2">🧘</span>
            Recommended Yoga Poses
          </h3>
          <div className="grid md:grid-cols-3 gap-3">
            {recommendation.yogaPoses?.map((pose, index) => (
              <div key={index} className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
                <p className="font-semibold text-blue-800">{pose}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Diet Plan */}
        <div className="card mb-6">
          <h3 className="text-xl font-bold text-ayur-darkgreen mb-4 flex items-center">
            <span className="text-2xl mr-2">🍽️</span>
            Diet Plan
          </h3>
          <p className="text-gray-700 leading-relaxed">{recommendation.dietPlan}</p>
        </div>

        {/* Lifestyle Changes */}
        {recommendation.lifestyleChanges && recommendation.lifestyleChanges.length > 0 && (
          <div className="card mb-6">
            <h3 className="text-xl font-bold text-ayur-darkgreen mb-4 flex items-center">
              <span className="text-2xl mr-2">✨</span>
              Lifestyle Changes
            </h3>
            <ul className="space-y-2">
              {recommendation.lifestyleChanges.map((change, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-ayur-green mr-2">✓</span>
                  <span className="text-gray-700">{change}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* CTA */}
        <div className="card bg-ayur-green text-white text-center">
          <h3 className="text-xl font-bold mb-2">Ready to Start Your Healing Journey?</h3>
          <p className="mb-4">Book a consultation with our expert Ayurvedic doctors</p>
          <Link to="/consult" className="bg-white text-ayur-green hover:bg-gray-100 font-semibold py-2 px-6 rounded-lg inline-flex items-center">
            <Calendar className="mr-2 h-5 w-5" />
            Book Consultation
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Recommendations;
