import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { Calendar, Users, FileText, Loader } from 'lucide-react';

const DoctorDashboard = () => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [appointmentsRes, sessionsRes] = await Promise.all([
        api.get('/appointments/doctor'),
        api.get('/therapy/all')
      ]);
      setAppointments(appointmentsRes.data.appointments);
      setSessions(sessionsRes.data.sessions);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateAppointmentStatus = async (id, status) => {
    try {
      await api.patch(`/appointments/${id}`, { status });
      fetchData();
    } catch (error) {
      console.error('Error updating appointment:', error);
    }
  };

  if (loading) {
    return (
      <div className="page-container min-h-screen flex items-center justify-center">
        <Loader className="h-8 w-8 animate-spin text-ayur-green" />
      </div>
    );
  }

  return (
    <div className="page-container min-h-screen py-8">
      <div className="container-custom">
        <h1 className="text-3xl font-bold text-ayur-darkgreen mb-8">
          Doctor Dashboard - Dr. {user?.name}
        </h1>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="card bg-blue-50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Appointments</p>
                <p className="text-3xl font-bold text-blue-600">{appointments.length}</p>
              </div>
              <Calendar className="h-12 w-12 text-blue-600 opacity-50" />
            </div>
          </div>

          <div className="card bg-green-50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Therapy Sessions</p>
                <p className="text-3xl font-bold text-green-600">{sessions.length}</p>
              </div>
              <Users className="h-12 w-12 text-green-600 opacity-50" />
            </div>
          </div>

          <div className="card bg-purple-50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Pending Reviews</p>
                <p className="text-3xl font-bold text-purple-600">
                  {appointments.filter(a => a.status === 'pending').length}
                </p>
              </div>
              <FileText className="h-12 w-12 text-purple-600 opacity-50" />
            </div>
          </div>
        </div>

        {/* Appointments */}
        <div className="card mb-8">
          <h2 className="text-xl font-bold text-ayur-darkgreen mb-4">Appointments</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Patient</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Date</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Time</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Issue</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Status</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {appointments.map((appointment) => (
                  <tr key={appointment._id}>
                    <td className="px-4 py-3">{appointment.userId?.name}</td>
                    <td className="px-4 py-3 text-sm">
                      {new Date(appointment.date).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3 text-sm">{appointment.time}</td>
                    <td className="px-4 py-3 text-sm">{appointment.issue}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        appointment.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                        appointment.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        appointment.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {appointment.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {appointment.status === 'pending' && (
                        <button
                          onClick={() => updateAppointmentStatus(appointment._id, 'confirmed')}
                          className="text-sm bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                        >
                          Confirm
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Sessions */}
        <div className="card">
          <h2 className="text-xl font-bold text-ayur-darkgreen mb-4">Recent Therapy Sessions</h2>
          <div className="space-y-3">
            {sessions.slice(0, 5).map((session) => (
              <div key={session._id} className="border-l-4 border-ayur-green pl-4 py-2">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold">{session.therapyType}</p>
                    <p className="text-sm text-gray-600">
                      Patient: {session.patientId?.userId?.name}
                    </p>
                    <p className="text-sm text-gray-600">
                      {new Date(session.date).toLocaleDateString()} at {session.time}
                    </p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    session.status === 'Completed' ? 'bg-green-100 text-green-800' :
                    session.status === 'Scheduled' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {session.status}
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

export default DoctorDashboard;
