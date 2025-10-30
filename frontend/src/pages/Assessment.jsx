import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { AlertCircle, CheckCircle, ArrowRight, ArrowLeft } from 'lucide-react';

const Assessment = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    weight: '',
    height: '',
    dietType: 'Vegetarian',
    sleepHours: '',
    stressLevel: 'low',
    activityLevel: 'low',
    currentIssues: [],
    lifestyle: ''
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (type === 'checkbox') {
      setFormData(prev => ({
        ...prev,
        currentIssues: checked 
          ? [...prev.currentIssues, value]
          : prev.currentIssues.filter(issue => issue !== value)
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await api.post('/assessment', { answers: formData });
      setSuccess(true);
      setTimeout(() => {
        navigate('/recommendations');
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit assessment');
    } finally {
      setLoading(false);
    }
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  if (success) {
    return (
      <div className="page-container min-h-screen flex items-center justify-center">
        <div className="card max-w-md text-center">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-ayur-darkgreen mb-2">Assessment Complete!</h2>
          <p className="text-gray-600">Redirecting to your personalized recommendations...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container min-h-screen py-12">
      <div className="container-custom max-w-3xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-ayur-darkgreen mb-2">Health Assessment</h1>
          <p className="text-gray-600">Help us understand your wellness needs</p>
          
          {/* Progress Bar */}
          <div className="mt-6 flex items-center justify-center space-x-2">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`h-2 w-20 rounded-full ${
                  s <= step ? 'bg-ayur-green' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
          <p className="mt-2 text-sm text-gray-600">Step {step} of 3</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center text-red-700">
            <AlertCircle className="h-5 w-5 mr-2" />
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="card">
          {/* Step 1: Basic Info */}
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-ayur-darkgreen mb-4">Basic Information</h2>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Weight (kg)
                  </label>
                  <input
                    type="number"
                    name="weight"
                    value={formData.weight}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="70"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Height (cm)
                  </label>
                  <input
                    type="number"
                    name="height"
                    value={formData.height}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="170"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Diet Type
                </label>
                <select
                  name="dietType"
                  value={formData.dietType}
                  onChange={handleChange}
                  className="input-field"
                >
                  <option value="Vegetarian">Vegetarian</option>
                  <option value="Non-Vegetarian">Non-Vegetarian</option>
                  <option value="Vegan">Vegan</option>
                  <option value="Mixed">Mixed</option>
                </select>
              </div>

              <button type="button" onClick={nextStep} className="btn-primary w-full flex items-center justify-center">
                Next
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
            </div>
          )}

          {/* Step 2: Lifestyle */}
          {step === 2 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-ayur-darkgreen mb-4">Lifestyle Habits</h2>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Sleep Hours (per night)
                </label>
                <input
                  type="number"
                  name="sleepHours"
                  value={formData.sleepHours}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="7"
                  min="0"
                  max="24"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Stress Level
                </label>
                <select
                  name="stressLevel"
                  value={formData.stressLevel}
                  onChange={handleChange}
                  className="input-field"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Activity Level
                </label>
                <select
                  name="activityLevel"
                  value={formData.activityLevel}
                  onChange={handleChange}
                  className="input-field"
                >
                  <option value="low">Low (Sedentary)</option>
                  <option value="medium">Medium (Moderate exercise)</option>
                  <option value="high">High (Very active)</option>
                </select>
              </div>

              <div className="flex space-x-4">
                <button type="button" onClick={prevStep} className="btn-secondary flex-1 flex items-center justify-center">
                  <ArrowLeft className="mr-2 h-5 w-5" />
                  Back
                </button>
                <button type="button" onClick={nextStep} className="btn-primary flex-1 flex items-center justify-center">
                  Next
                  <ArrowRight className="ml-2 h-5 w-5" />
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Current Issues */}
          {step === 3 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-ayur-darkgreen mb-4">Current Health Issues</h2>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Select all that apply:
                </label>
                <div className="space-y-2">
                  {['Stress', 'Insomnia', 'Fatigue', 'Digestive Issues', 'Joint Pain', 'Headaches', 'Anxiety'].map((issue) => (
                    <label key={issue} className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        value={issue}
                        checked={formData.currentIssues.includes(issue)}
                        onChange={handleChange}
                        className="rounded text-ayur-green focus:ring-ayur-green"
                      />
                      <span>{issue}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Additional Notes (Optional)
                </label>
                <textarea
                  name="lifestyle"
                  value={formData.lifestyle}
                  onChange={handleChange}
                  className="input-field"
                  rows="4"
                  placeholder="Any other health concerns or lifestyle details..."
                />
              </div>

              <div className="flex space-x-4">
                <button type="button" onClick={prevStep} className="btn-secondary flex-1 flex items-center justify-center">
                  <ArrowLeft className="mr-2 h-5 w-5" />
                  Back
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary flex-1 disabled:opacity-50"
                >
                  {loading ? 'Submitting...' : 'Complete Assessment'}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Assessment;
