import { useState, useEffect } from 'react';
import api from '../utils/api';
import { Users, Activity, Package, DollarSign, Loader } from 'lucide-react';
import BackButton from '../components/BackButton';
import ProfileSection from '../components/ProfileSection';
import NotificationBell from '../components/NotificationBell';
import AddButtonDropdown from '../components/AddButtonDropdown';
import SearchBar from '../components/SearchBar';
import AddAdminForm from '../components/AddAdminForm';
import AddPractitionerForm from '../components/AddPractitionerForm';
import Toast from '../components/Toast';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAdminForm, setShowAdminForm] = useState(false);
  const [showPractitionerForm, setShowPractitionerForm] = useState(false);
  const [toast, setToast] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('asc');

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    filterAndSortUsers();
  }, [users, searchTerm, sortOrder]);

  const fetchData = async () => {
    try {
      const [statsRes, usersRes] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/admin/users')
      ]);
      setStats(statsRes.data.stats);
      setUsers(usersRes.data.users);
    } catch (error) {
      console.error('Error fetching admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterAndSortUsers = () => {
    let filtered = users;
    
    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(user => 
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Sort
    filtered.sort((a, b) => {
      const comparison = a.name.localeCompare(b.name);
      return sortOrder === 'asc' ? comparison : -comparison;
    });
    
    setFilteredUsers(filtered);
  };

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  const handleAddAdmin = () => {
    setShowAdminForm(true);
  };

  const handleAddPractitioner = () => {
    setShowPractitionerForm(true);
  };

  const handleFormSuccess = (message) => {
    showToast(message);
    fetchData(); // Refresh data
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader className="h-8 w-8 animate-spin text-ayur-green" />
      </div>
    );
  }

  return (
    <div className="p-8">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 mb-8">
        <div className="container-custom">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <BackButton />
              <h1 className="text-2xl font-bold text-ayur-darkgreen">Admin Dashboard</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <NotificationBell />
              <ProfileSection />
            </div>
          </div>
        </div>
      </header>

      <div className="container-custom">
        {/* Add Button */}
        <div className="flex justify-end mb-6">
          <AddButtonDropdown 
            onAddAdmin={handleAddAdmin}
            onAddPractitioner={handleAddPractitioner}
          />
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="card bg-blue-50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Users</p>
                <p className="text-3xl font-bold text-blue-600">{stats?.totalUsers || 0}</p>
              </div>
              <Users className="h-12 w-12 text-blue-600 opacity-50" />
            </div>
          </div>

          <div className="card bg-green-50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Active Sessions</p>
                <p className="text-3xl font-bold text-green-600">{stats?.activeSessions || 0}</p>
              </div>
              <Activity className="h-12 w-12 text-green-600 opacity-50" />
            </div>
          </div>

          <div className="card bg-purple-50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Inventory Items</p>
                <p className="text-3xl font-bold text-purple-600">{stats?.totalInventory || 0}</p>
              </div>
              <Package className="h-12 w-12 text-purple-600 opacity-50" />
            </div>
          </div>

          <div className="card bg-yellow-50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Pending Bills</p>
                <p className="text-3xl font-bold text-yellow-600">{stats?.pendingBills || 0}</p>
              </div>
              <DollarSign className="h-12 w-12 text-yellow-600 opacity-50" />
            </div>
          </div>
        </div>

        {/* Users Table */}
        <div className="card">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-ayur-darkgreen">All Users</h2>
            <SearchBar 
              onSearch={setSearchTerm}
              onSort={setSortOrder}
              sortOrder={sortOrder}
            />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Name</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Email</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Role</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Joined</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredUsers.map((user) => (
                  <tr key={user._id}>
                    <td className="px-4 py-3">{user.name}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{user.email}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        user.role === 'admin' ? 'bg-red-100 text-red-800' :
                        user.role === 'doctor' ? 'bg-blue-100 text-blue-800' :
                        user.role === 'therapist' ? 'bg-purple-100 text-purple-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {new Date(user.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Forms */}
      {showAdminForm && (
        <AddAdminForm 
          onClose={() => setShowAdminForm(false)}
          onSuccess={handleFormSuccess}
        />
      )}
      
      {showPractitionerForm && (
        <AddPractitionerForm 
          onClose={() => setShowPractitionerForm(false)}
          onSuccess={handleFormSuccess}
        />
      )}

      {/* Toast */}
      {toast && (
        <Toast 
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};

export default AdminDashboard;
