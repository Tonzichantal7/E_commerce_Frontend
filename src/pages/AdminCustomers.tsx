import React, { useEffect, useState } from 'react';
import SidebarAdmin from '../components/admin/SidebarAdmin';
import { Mail, Phone, MapPin, Edit, Trash2, Plus, AlertCircle } from 'lucide-react';
import { usersApi } from '../services/api';
import UserFormModal from '../components/admin/UserFormModal';

const AdminCustomers: React.FC = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const res = await usersApi.getAll();
      // Filter to show customers (non-admin users)
      const filteredUsers = res.filter((u: any) => u.role !== 'admin');
      setUsers(filteredUsers);
    } catch (err: any) {
      setError(err.message || 'Failed to load users');
      console.error('Failed to load users', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddUser = () => {
    setSelectedUser(null);
    setIsModalOpen(true);
  };

  const handleEditUser = (user: any) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const handleDeleteUser = async (id: string) => {
    try {
      const response = await fetch(`http://localhost:8080/api/users/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'Failed to delete user' }));
        throw new Error(errorData.message || `Error ${response.status}`);
      }
      setUsers(users.filter(u => u.id !== id));
      setDeleteConfirm(null);
      setSuccessMsg('User deleted successfully!');
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err: any) {
      setError(err.message || 'Failed to delete user');
      console.error('Delete error:', err);
    }
  };

  const handleSubmitUser = async (data: any) => {
    try {
      setIsSubmitting(true);
      setError('');
      const token = localStorage.getItem('token');
      
      if (selectedUser) {
        // Update - PUT
        const response = await fetch(`http://localhost:8080/api/users/${selectedUser.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(data)
        });
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({ message: 'Failed to update user' }));
          throw new Error(errorData.message || `Error ${response.status}`);
        }
        const updated = await response.json();
        setUsers(users.map(u => u.id === selectedUser.id ? (updated.user || updated.data) : u));
        setSuccessMsg('User updated successfully!');
      } else {
        // Create - POST
        const response = await fetch('http://localhost:8080/api/users', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(data)
        });
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({ message: 'Failed to create user' }));
          throw new Error(errorData.message || `Error ${response.status}`);
        }
        const created = await response.json();
        setUsers([...users, (created.user || created.data)]);
        setSuccessMsg('User created successfully!');
      }
      setTimeout(() => setSuccessMsg(''), 3000);
      setIsModalOpen(false);
      setSelectedUser(null);
    } catch (err: any) {
      setError(err.message || 'Failed to save user');
      console.error('Submit error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex flex-col md:flex-row">
        <SidebarAdmin />
        <main className="flex-1 p-4 md:p-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 gap-4">
            <div>
              <h1 className="text-2xl font-bold">Customers</h1>
              <p className="text-sm text-gray-500">Dashboard / Customers</p>
            </div>
            <button
              onClick={handleAddUser}
              className="bg-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-purple-700 flex items-center gap-2 w-full md:w-auto justify-center"
            >
              <Plus size={20} /> Add Customer
            </button>
          </div>

          {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}
          {successMsg && (
            <div className="bg-green-100 text-green-700 p-3 rounded mb-4">{successMsg}</div>
          )}

          {loading ? (
            <div className="text-center py-8 text-gray-500">Loading customers...</div>
          ) : users.length === 0 ? (
            <div className="text-center py-8 text-gray-500">No customers found</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {users.map((user) => (
                <div key={user.id} className="bg-white shadow rounded-lg p-6 border border-gray-100">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                        {user.name ? user.name.charAt(0).toUpperCase() : '?'}
                      </div>
                      <div>
                        <h3 className="font-bold text-lg">{user.name || 'N/A'}</h3>
                        <p className="text-xs text-gray-500">{user.role || 'customer'}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditUser(user)}
                        className="p-2 hover:bg-blue-100 text-blue-600 rounded"
                        title="Edit"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => setDeleteConfirm(user.id)}
                        className="p-2 hover:bg-red-100 text-red-600 rounded"
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm mb-4">
                    <div className="flex items-center gap-2 text-gray-600 break-all">
                      <Mail size={16} /> {user.email || 'N/A'}
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Phone size={16} /> {user.phone || 'N/A'}
                    </div>
                    {user.address && (
                      <div className="flex items-center gap-2 text-gray-600">
                        <MapPin size={16} /> {user.address}
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-4 border-t">
                    <div>
                      <p className="text-xs text-gray-500">Total Orders</p>
                      <p className="font-bold text-lg">{user.totalOrders || 0}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Total Spent</p>
                      <p className="font-bold text-lg">${(user.totalSpent || 0).toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {deleteConfirm && (
            <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex items-center justify-center p-4">
              <div className="bg-white rounded-lg p-6 max-w-sm w-full">
                <div className="flex items-center gap-3 mb-4">
                  <AlertCircle size={24} className="text-red-600" />
                  <h3 className="text-lg font-bold">Confirm Delete</h3>
                </div>
                <p className="text-gray-600 mb-6">Are you sure you want to delete this customer?</p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setDeleteConfirm(null)}
                    className="flex-1 px-4 py-2 border rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => handleDeleteUser(deleteConfirm)}
                    className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          )}

          <UserFormModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            onSubmit={handleSubmitUser}
            user={selectedUser}
            isLoading={isSubmitting}
          />
        </main>
      </div>
    </div>
  );
};

export default AdminCustomers;
