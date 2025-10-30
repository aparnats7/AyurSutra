import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Leaf, LogOut, User, Menu, X } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getDashboardLink = () => {
    if (!user) return '/';
    switch (user.role) {
      case 'admin':
        return '/admin/dashboard';
      case 'doctor':
        return '/doctor/dashboard';
      case 'therapist':
        return '/therapist/dashboard';
      case 'patient':
        return '/dashboard';
      default:
        return '/';
    }
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container-custom">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <Leaf className="h-8 w-8 text-ayur-green" />
            <span className="text-2xl font-bold text-ayur-darkgreen">AyurSutra</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-gray-700 hover:text-ayur-green transition">Home</Link>
            <Link to="/therapies" className="text-gray-700 hover:text-ayur-green transition">Therapies</Link>
            <Link to="/resources" className="text-gray-700 hover:text-ayur-green transition">Resources</Link>
            <Link to="/about" className="text-gray-700 hover:text-ayur-green transition">About</Link>
            <Link to="/contact" className="text-gray-700 hover:text-ayur-green transition">Contact</Link>
            
            {isAuthenticated ? (
              <>
                <Link to={getDashboardLink()} className="text-gray-700 hover:text-ayur-green transition flex items-center">
                  <User className="h-4 w-4 mr-1" />
                  {user.name}
                </Link>
                <button onClick={handleLogout} className="btn-secondary flex items-center">
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-secondary">Login</Link>
                <Link to="/register" className="btn-primary">Register</Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-3">
            <Link to="/" className="block text-gray-700 hover:text-ayur-green transition">Home</Link>
            <Link to="/therapies" className="block text-gray-700 hover:text-ayur-green transition">Therapies</Link>
            <Link to="/resources" className="block text-gray-700 hover:text-ayur-green transition">Resources</Link>
            <Link to="/about" className="block text-gray-700 hover:text-ayur-green transition">About</Link>
            <Link to="/contact" className="block text-gray-700 hover:text-ayur-green transition">Contact</Link>
            
            {isAuthenticated ? (
              <>
                <Link to={getDashboardLink()} className="block text-gray-700 hover:text-ayur-green transition">
                  Dashboard
                </Link>
                <button onClick={handleLogout} className="w-full btn-secondary">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="block w-full btn-secondary text-center">Login</Link>
                <Link to="/register" className="block w-full btn-primary text-center">Register</Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
