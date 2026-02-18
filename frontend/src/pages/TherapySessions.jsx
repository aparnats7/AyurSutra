import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { Calendar, Clock, User, Pill, Activity, CheckCircle, AlertCircle, ArrowLeft } from 'lucide-react';

const TherapySessions = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchSessions();
  }, []);

  const fetchSessions = async () => {
    try {
      const endpoint = user?.role === 'patient' ? '/therapy/patient' : '/therapy/therapist';
      const response = await api.get(endpoint);
      setSessions(response.data.sessions || response.data);
    } catch (error) {
      setError('Failed to load therapy sessions');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Scheduled':
        return 'bg-blue-100 text-blue-800';
      case 'Completed':
        return 'bg-green-100 text-green-800';
      case 'Cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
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
      <div className="container-custom">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center text-gray-600 hover:text-ayur-green transition"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back
        </button>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-ayur-darkgreen mb-2">
            {user?.role === 'patient' ? 'My Therapy Sessions' : 'Therapy Sessions'}
          </h1>
          <p className="text-gray-600">
            {user?.role === 'patient' 
              ? 'View your upcoming and completed therapy sessions'
              : 'Manage your patient therapy sessions'
            }
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
            <AlertCircle className="h-5 w-5 inline mr-2" />
            {error}
          </div>
        )}

        {sessions.length === 0 ? (
          <div className="card text-center py-12">
            <Activity className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              {user?.role === 'patient' ? 'No Therapy Sessions Yet' : 'No Sessions Scheduled'}
            </h3>
            <p className="text-gray-600">
              {user?.role === 'patient'
                ? 'Your therapy sessions will appear here once booked.'
                : 'Your scheduled therapy sessions will appear here.'
              }
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {sessions.map((session) => (
              <div key={session._id} className="card hover:shadow-lg transition">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center mb-3">
                      <div className="w-12 h-12 bg-ayur-lightgreen rounded-full flex items-center justify-center">
                        <Pill className="h-6 w-6 text-ayur-darkgreen" />
                      </div>
                      <div className="ml-4">
                        <h3 className="text-lg font-semibold text-ayur-darkgreen">
                          {session.therapyType}
                        </h3>
                        <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(session.status)}`}>
                          {session.status}
                        </span>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 mb-4">
                      <div className="flex items-center text-sm text-gray-600">
                        <Calendar className="h-4 w-4 mr-2" />
                        {new Date(session.createdAt).toLocaleDateString()}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Clock className="h-4 w-4 mr-2" />
                        {session.duration ? `${session.duration} minutes` : 'Duration not set'}
                      </div>
                    </div>

                    {session.sessionNotes && (
                      <div className="mb-4">
                        <h4 className="font-medium text-gray-700 mb-2">Session Notes:</h4>
                        <p className="text-gray-600 bg-gray-50 p-3 rounded-lg">
                          {session.sessionNotes}
                        </p>
                      </div>
                    )}

                    {session.prescribedMedicines && session.prescribedMedicines.length > 0 && (
                      <div className="mb-4">
                        <h4 className="font-medium text-gray-700 mb-2">Prescribed Medicines:</h4>
                        <div className="flex flex-wrap gap-2">
                          {session.prescribedMedicines.map((medicine, index) => (
                            <span
                              key={index}
                              className="px-3 py-1 bg-ayur-lightgreen text-ayur-darkgreen rounded-full text-sm"
                            >
                              {medicine}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {session.nextSessionDate && (
                      <div className="mb-4">
                        <h4 className="font-medium text-gray-700 mb-2">Next Session:</h4>
                        <p className="text-ayur-green font-medium">
                          {new Date(session.nextSessionDate).toLocaleDateString()}
                        </p>
                      </div>
                    )}

                    {session.cost && (
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-semibold text-ayur-darkgreen">
                          ₹{session.cost}
                        </span>
                        {session.status === 'Completed' && (
                          <CheckCircle className="h-6 w-6 text-green-500" />
                        )}
                      </div>
                    )}
                  </div>

                  {/* Patient/Practitioner Info */}
                  <div className="ml-6 border-l pl-6">
                    <h4 className="font-medium text-gray-700 mb-3">
                      {user?.role === 'patient' ? 'Practitioner' : 'Patient'}
                    </h4>
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                        <User className="h-5 w-5 text-gray-600" />
                      </div>
                      <div className="ml-3">
                        <p className="font-medium">
                          {user?.role === 'patient' 
                            ? session.practitionerId?.userId?.name || 'Practitioner'
                            : session.patientId?.userId?.name || 'Patient'
                          }
                        </p>
                        <p className="text-sm text-gray-600">
                          {user?.role === 'patient'
                            ? session.practitionerId?.specialization || 'Ayurvedic Practitioner'
                            : 'Patient'
                          }
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TherapySessions;
