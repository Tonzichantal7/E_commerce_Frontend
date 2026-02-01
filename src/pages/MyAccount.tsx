import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { User, Mail, Calendar, LogOut } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const MyAccount: React.FC = () => {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-gray-900">My Account</h1>
            <button
              onClick={handleLogout}
              className="flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              <LogOut size={16} className="mr-2" />
              Logout
            </button>
          </div>

          <div className="space-y-6">
            <div className="flex items-center p-4 bg-gray-50 rounded-lg">
              <User size={24} className="text-blue-600 mr-4" />
              <div>
                <label className="text-sm font-medium text-gray-500">Full Name</label>
                <p className="text-lg text-gray-900">{user?.name || 'Not provided'}</p>
              </div>
            </div>

            <div className="flex items-center p-4 bg-gray-50 rounded-lg">
              <Mail size={24} className="text-blue-600 mr-4" />
              <div>
                <label className="text-sm font-medium text-gray-500">Email Address</label>
                <p className="text-lg text-gray-900">{user?.email}</p>
              </div>
            </div>

            {user?.username && (
              <div className="flex items-center p-4 bg-gray-50 rounded-lg">
                <User size={24} className="text-blue-600 mr-4" />
                <div>
                  <label className="text-sm font-medium text-gray-500">Username</label>
                  <p className="text-lg text-gray-900">{user.username}</p>
                </div>
              </div>
            )}

            <div className="flex items-center p-4 bg-gray-50 rounded-lg">
              <Calendar size={24} className="text-blue-600 mr-4" />
              <div>
                <label className="text-sm font-medium text-gray-500">Member Since</label>
                <p className="text-lg text-gray-900">
                  {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Unknown'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default MyAccount;