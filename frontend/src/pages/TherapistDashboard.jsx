import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { Calendar, CheckCircle, Loader } from 'lucide-react';

const TherapistDashboard = () => {
  const { user } = useAuth();
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSessions();
  }, []);

  const fetchSessions = async () => {
    try {
      const response = await api.get('/therapy/therapist');
      setSessions(response.data.sessions);
    } catch (error) {
      console.error('Error fetching sessions:', error);
    } finally {
      setLoading(false);
    }
  };

  const markCompleted = async (id) => {
    try {
      await api.patch(`/therapy/${id}`, { status: 'Completed' });
      fetchSessions();
    } catch (error) {
      console.error('Error updating session:', error);
    }
  };

  if (loading) {
    return (
      <div className="page-container min-h-screen flex items-center justify-center">
        <Loader className="h-8 w-8 animate-spin text-ayur-green" />
      </div>
    );
  }

  const scheduledSessions = sessions.filter(s => s.status === 'Scheduled');
  const completedSessions = sessions.filter(s => s.status === 'Completed');

  return (
    <div className="page-container min-h-screen py-8">
      <div className="container-custom">
        <h1 className="text-3xl font-bold text-ayur-darkgreen mb-8">
          Therapist Dashboard - {user?.name}
        </h1>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="card bg-blue-50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Sessions</p>
                <p className="text-3xl font-bold text-blue-600">{sessions.length}</p>
              </div>
              <Calendar className="h-12 w-12 text-blue-600 opacity-50" />
            </div>
          </div>

          <div className="card bg-yellow-50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Scheduled</p>
                <p className="text-3xl font-bold text-yellow-600">{scheduledSessions.length}</p>
              </div>
              <Calendar className="h-12 w-12 text-yellow-600 opacity-50" />
            </div>
          </div>

          <div className="card bg-green-50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Completed</p>
                <p className="text-3xl font-bold text-green-600">{completedSessions.length}</p>
              </div>
              <CheckCircle className="h-12 w-12 text-green-600 opacity-50" />
            </div>
          </div>
        </div>

        {/* Scheduled Sessions */}
        <div className="card mb-8">
          <h2 className="text-xl font-bold text-ayur-darkgreen mb-4">Scheduled Sessions</h2>
          {scheduledSessions.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold">Patient</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">Therapy</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">Date & Time</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">Duration</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {scheduledSessions.map((session) => (
                    <tr key={session._id}>
                      <td className="px-4 py-3">{session.patientId?.userId?.name}</td>
                      <td className="px-4 py-3">{session.therapyType}</td>
                      <td className="px-4 py-3 text-sm">
                        {new Date(session.date).toLocaleDateString()} at {session.time}
                      </td>
                      <td className="px-4 py-3 text-sm">{session.duration} mins</td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => markCompleted(session._id)}
                          className="bg-green-500 text-white px-3 py-1 rounded text-sm hover:bg-green-600"
                        >
                          Mark Complete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8">No scheduled sessions</p>
          )}
        </div>

        {/* Completed Sessions */}
        <div className="card">
          <h2 className="text-xl font-bold text-ayur-darkgreen mb-4">Completed Sessions</h2>
          <div className="space-y-3">
            {completedSessions.slice(0, 10).map((session) => (
              <div key={session._id} className="border-l-4 border-green-500 pl-4 py-2">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold">{session.therapyType}</p>
                    <p className="text-sm text-gray-600">
                      Patient: {session.patientId?.userId?.name}
                    </p>
                    <p className="text-sm text-gray-600">
                      {new Date(session.date).toLocaleDateString()}
                    </p>
                  </div>
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-semibold">
                    Completed
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TherapistDashboard;
