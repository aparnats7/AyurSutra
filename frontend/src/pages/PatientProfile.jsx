import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { User, Heart, MapPin, Phone, Activity, Edit2, Save, X, ArrowLeft } from 'lucide-react';

const PatientProfile = () => {
  const { user } = useAuth();
  const [patientData, setPatientData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    ailment: '',
    medicalHistory: '',
    doshaType: '',
    address: '',
    emergencyContact: '',
    healthGoals: ''
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPatientProfile();
  }, []);

  const fetchPatientProfile = async () => {
    try {
      const response = await api.get('/patients/profile');
      setPatientData(response.data.patient);
      if (response.data.patient) {
        setFormData({
          ailment: response.data.patient.ailment || '',
          medicalHistory: response.data.patient.medicalHistory || '',
          doshaType: response.data.patient.doshaType || '',
          address: response.data.patient.address || '',
          emergencyContact: response.data.patient.emergencyContact || '',
          healthGoals: response.data.patient.healthGoals || ''
        });
      }
    } catch (error) {
      setError('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    try {
      await api.put('/patients/profile', formData);
      setMessage('Profile updated successfully!');
      setEditing(false);
      fetchPatientProfile();
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="page-container min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-ayur-green"></div>
      </div>
    );
  }

  return (
    <div className="page-container min-h-screen py-12">
      <div className="container-custom max-w-4xl">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center text-gray-600 hover:text-ayur-green transition"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back
        </button>

        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-ayur-darkgreen">Patient Profile</h1>
          {!editing && (
            <button
              onClick={() => setEditing(true)}
              className="btn-secondary flex items-center"
            >
              <Edit2 className="h-4 w-4 mr-2" />
              Edit Profile
            </button>
          )}
        </div>

        {message && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700">
            {message}
          </div>
        )}

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
            {error}
          </div>
        )}

        {/* User Information */}
        <div className="card mb-8">
          <div className="flex items-center mb-6">
            <div className="w-20 h-20 bg-ayur-lightgreen rounded-full flex items-center justify-center text-2xl font-bold text-ayur-darkgreen">
              {user?.name?.charAt(0) || 'P'}
            </div>
            <div className="ml-6">
              <h2 className="text-2xl font-bold text-gray-800">{user?.name}</h2>
              <p className="text-gray-600">{user?.email}</p>
              <div className="flex items-center mt-2 text-sm text-gray-500">
                <User className="h-4 w-4 mr-1" />
                {user?.age} years • {user?.gender} • {user?.contact}
              </div>
            </div>
          </div>
        </div>

        {/* Patient Medical Information */}
        {editing ? (
          <form onSubmit={handleSubmit} className="card">
            <h3 className="text-xl font-bold text-ayur-darkgreen mb-6">Medical Information</h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Current Health Issues/Ailments
                </label>
                <textarea
                  name="ailment"
                  value={formData.ailment}
                  onChange={handleChange}
                  className="input-field"
                  rows="3"
                  placeholder="Describe your current health concerns..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Medical History
                </label>
                <textarea
                  name="medicalHistory"
                  value={formData.medicalHistory}
                  onChange={handleChange}
                  className="input-field"
                  rows="3"
                  placeholder="Previous medical conditions, surgeries, etc..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Dosha Type
                </label>
                <select
                  name="doshaType"
                  value={formData.doshaType}
                  onChange={handleChange}
                  className="input-field"
                >
                  <option value="">Select Dosha Type</option>
                  <option value="Vata">Vata</option>
                  <option value="Pitta">Pitta</option>
                  <option value="Kapha">Kapha</option>
                  <option value="Vata-Pitta">Vata-Pitta</option>
                  <option value="Pitta-Kapha">Pitta-Kapha</option>
                  <option value="Vata-Kapha">Vata-Kapha</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Health Goals
                </label>
                <textarea
                  name="healthGoals"
                  value={formData.healthGoals}
                  onChange={handleChange}
                  className="input-field"
                  rows="3"
                  placeholder="What are your wellness goals?"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Address
                </label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className="input-field"
                  rows="2"
                  placeholder="Your address"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Emergency Contact
                </label>
                <input
                  type="text"
                  name="emergencyContact"
                  value={formData.emergencyContact}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Emergency contact number"
                />
              </div>
            </div>

            <div className="flex justify-end space-x-4 mt-8">
              <button
                type="button"
                onClick={() => {
                  setEditing(false);
                  setError('');
                  setMessage('');
                }}
                className="btn-secondary"
              >
                <X className="h-4 w-4 mr-2" />
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="btn-primary"
              >
                <Save className="h-4 w-4 mr-2" />
                {loading ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        ) : (
          <div className="card">
            <h3 className="text-xl font-bold text-ayur-darkgreen mb-6">Medical Information</h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-gray-700 mb-2 flex items-center">
                  <Heart className="h-4 w-4 mr-2 text-ayur-green" />
                  Health Status
                </h4>
                <p className="text-gray-600">
                  {patientData?.ailment || 'No current ailments recorded'}
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-gray-700 mb-2">Medical History</h4>
                <p className="text-gray-600">
                  {patientData?.medicalHistory || 'No medical history recorded'}
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-gray-700 mb-2">Dosha Type</h4>
                <span className="inline-block px-3 py-1 bg-ayur-lightgreen text-ayur-darkgreen rounded-full text-sm">
                  {patientData?.doshaType || 'Not assessed'}
                </span>
              </div>

              <div>
                <h4 className="font-semibold text-gray-700 mb-2 flex items-center">
                  <MapPin className="h-4 w-4 mr-2 text-ayur-green" />
                  Address
                </h4>
                <p className="text-gray-600">
                  {patientData?.address || 'No address provided'}
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-gray-700 mb-2 flex items-center">
                  <Phone className="h-4 w-4 mr-2 text-ayur-green" />
                  Emergency Contact
                </h4>
                <p className="text-gray-600">
                  {patientData?.emergencyContact || 'No emergency contact provided'}
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-gray-700 mb-2 flex items-center">
                  <Activity className="h-4 w-4 mr-2 text-ayur-green" />
                  Therapy History
                </h4>
                <p className="text-gray-600">
                  {patientData?.therapyHistory?.length || 0} therapy sessions
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientProfile;
