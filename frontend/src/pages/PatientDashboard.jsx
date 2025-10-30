import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { Calendar, FileText, Heart, Activity, ArrowRight, Loader } from 'lucide-react';

const PatientDashboard = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState({
    appointments: [],
    sessions: [],
    recommendation: null
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [appointmentsRes, sessionsRes, recommendationRes] = await Promise.all([
        api.get('/appointments/user'),
        api.get('/therapy/patient'),
        api.get('/recommendations/latest')
      ]);

      setData({
        appointments: appointmentsRes.data.appointments.slice(0, 3),
        sessions: sessionsRes.data.sessions.slice(0, 3),
        recommendation: recommendationRes.data.recommendation
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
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

  return (
    <div className="page-container min-h-screen py-8">
      <div className="container-custom">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-ayur-darkgreen mb-2">
            Welcome back, {user?.name}! 🌿
          </h1>
          <p className="text-gray-600">Here's your wellness overview</p>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Link to="/assessment" className="card hover:shadow-xl transition text-center">
            <Activity className="h-8 w-8 text-ayur-green mx-auto mb-2" />
            <h3 className="font-semibold">Health Assessment</h3>
          </Link>
          
          <Link to="/recommendations" className="card hover:shadow-xl transition text-center">
            <Heart className="h-8 w-8 text-ayur-green mx-auto mb-2" />
            <h3 className="font-semibold">My Recommendations</h3>
          </Link>
          
          <Link to="/consult" className="card hover:shadow-xl transition text-center">
            <Calendar className="h-8 w-8 text-ayur-green mx-auto mb-2" />
            <h3 className="font-semibold">Book Consultation</h3>
          </Link>
          
          <Link to="/resources" className="card hover:shadow-xl transition text-center">
            <FileText className="h-8 w-8 text-ayur-green mx-auto mb-2" />
            <h3 className="font-semibold">Resources</h3>
          </Link>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Latest Recommendation */}
          {data.recommendation && (
            <div className="card">
              <h2 className="text-xl font-bold text-ayur-darkgreen mb-4">Your Dosha Profile</h2>
              <div className="bg-ayur-lightgreen p-4 rounded-lg mb-4">
                <p className="text-lg font-semibold text-ayur-darkgreen">
                  Dosha Type: {data.recommendation.doshaType}
                </p>
              </div>
              
              <div className="space-y-3">
                <div>
                  <h3 className="font-semibold text-gray-700 mb-2">Recommended Herbs:</h3>
                  <div className="flex flex-wrap gap-2">
                    {data.recommendation.herbs?.map((herb, index) => (
                      <span key={index} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                        {herb}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-700 mb-2">Yoga Poses:</h3>
                  <div className="flex flex-wrap gap-2">
                    {data.recommendation.yogaPoses?.map((pose, index) => (
                      <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                        {pose}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              <Link to="/recommendations" className="mt-4 text-ayur-green font-semibold flex items-center hover:text-ayur-darkgreen">
                View Full Recommendations
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          )}

          {/* Upcoming Appointments */}
          <div className="card">
            <h2 className="text-xl font-bold text-ayur-darkgreen mb-4">Upcoming Appointments</h2>
            {data.appointments.length > 0 ? (
              <div className="space-y-3">
                {data.appointments.map((appointment) => (
                  <div key={appointment._id} className="border-l-4 border-ayur-green pl-4 py-2">
                    <p className="font-semibold">{appointment.doctorId?.name}</p>
                    <p className="text-sm text-gray-600">
                      {new Date(appointment.date).toLocaleDateString()} at {appointment.time}
                    </p>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      appointment.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                      appointment.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {appointment.status}
                    </span>
                  </div>
                ))}
                <Link to="/appointments" className="text-ayur-green font-semibold flex items-center hover:text-ayur-darkgreen">
                  View All Appointments
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Calendar className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p>No upcoming appointments</p>
                <Link to="/consult" className="btn-primary mt-4 inline-block">
                  Book Consultation
                </Link>
              </div>
            )}
          </div>

          {/* Therapy Sessions */}
          <div className="card lg:col-span-2">
            <h2 className="text-xl font-bold text-ayur-darkgreen mb-4">Recent Therapy Sessions</h2>
            {data.sessions.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Therapy</th>
                      <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Date</th>
                      <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Status</th>
                      <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Cost</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {data.sessions.map((session) => (
                      <tr key={session._id}>
                        <td className="px-4 py-3">{session.therapyType}</td>
                        <td className="px-4 py-3 text-sm text-gray-600">
                          {new Date(session.date).toLocaleDateString()}
                        </td>
                        <td className="px-4 py-3">
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            session.status === 'Completed' ? 'bg-green-100 text-green-800' :
                            session.status === 'Scheduled' ? 'bg-blue-100 text-blue-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {session.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 font-semibold">₹{session.cost}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <Link to="/therapy-history" className="mt-4 text-ayur-green font-semibold flex items-center hover:text-ayur-darkgreen">
                  View All Sessions
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Activity className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p>No therapy sessions yet</p>
                <Link to="/therapies" className="btn-primary mt-4 inline-block">
                  Explore Therapies
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;
