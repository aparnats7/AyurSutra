import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import { Clock, DollarSign, Loader } from 'lucide-react';

const Therapies = () => {
  const [therapies, setTherapies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTherapies();
  }, []);

  const fetchTherapies = async () => {
    try {
      const response = await api.get('/therapy/types');
      setTherapies(response.data.therapies);
    } catch (error) {
      console.error('Error fetching therapies:', error);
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
    <div className="page-container min-h-screen py-12">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-ayur-darkgreen mb-4">Ayurvedic Therapies</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our range of authentic Ayurvedic therapies designed to restore balance and promote wellness
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {therapies.map((therapy) => (
            <div key={therapy.id} className="card hover:shadow-xl transition">
              <div className="mb-4">
                <span className="bg-ayur-lightgreen text-ayur-darkgreen px-3 py-1 rounded-full text-sm font-semibold">
                  {therapy.category}
                </span>
              </div>
              
              <h3 className="text-xl font-bold text-ayur-darkgreen mb-3">{therapy.name}</h3>
              <p className="text-gray-600 mb-4">{therapy.description}</p>
              
              <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-1" />
                  <span>{therapy.duration} mins</span>
                </div>
                <div className="flex items-center font-semibold text-ayur-darkgreen">
                  <DollarSign className="h-4 w-4" />
                  <span>₹{therapy.cost}</span>
                </div>
              </div>
              
              <Link to="/booking-form" state={{ therapy }} className="btn-primary w-full text-center">
                Book Now
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Therapies;
