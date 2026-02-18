import { Link, useLocation } from 'react-router-dom';
import { 
  Users, 
  Activity, 
  Package, 
  DollarSign, 
  FileText,
  Calendar,
  Home,
  Settings
} from 'lucide-react';

const AdminSidebar = () => {
  const location = useLocation();

  const menuItems = [
    { path: '/admin/dashboard', label: 'Dashboard', icon: Home },
    { path: '/admin/practitioners', label: 'Practitioners', icon: Users },
    { path: '/admin/patients', label: 'Patients', icon: Activity },
    { path: '/admin/resources', label: 'Resources', icon: Package },
    { path: '/admin/billing', label: 'Billing', icon: DollarSign },
    { path: '/admin/therapies', label: 'Therapies', icon: Calendar },
    { path: '/admin/reports', label: 'Reports', icon: FileText },
    { path: '/admin/settings', label: 'Settings', icon: Settings },
  ];

  const isActive = (path) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  return (
    <div className="w-64 bg-white shadow-lg h-screen sticky top-0">
      <div className="p-6">
        <h2 className="text-xl font-bold text-ayur-darkgreen">Admin Panel</h2>
      </div>
      
      <nav className="px-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors mb-2 ${
                isActive(item.path)
                  ? 'bg-ayur-green text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default AdminSidebar;
