import React, { useEffect, useState } from 'react';
import SidebarAdmin from '../components/admin/SidebarAdmin';
import { Filter, Search, Eye, MoreVertical, Edit, Trash2 } from 'lucide-react';
import { adminApi } from '../services/api';

const AdminOrders: React.FC = () => {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState('all');
  const [updateStatusModal, setUpdateStatusModal] = useState<{ orderId: string; currentStatus: string } | null>(null);
  const [newStatus, setNewStatus] = useState('');

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const allOrders = await adminApi.getAllOrders();
        setOrders(Array.isArray(allOrders) ? allOrders : []);
      } catch (err: any) {
        setError(err.message || 'Failed to load orders');
        console.error('Failed to load orders', err);
      } finally {
        setLoading(false);
      }
    };
    loadOrders();
  }, []);

  const handleStatusChange = async () => {
    if (!updateStatusModal) return;
    try {
      await adminApi.updateOrderStatus(updateStatusModal.orderId, newStatus);
      setOrders(orders.map(o => o.id === updateStatusModal.orderId ? { ...o, status: newStatus } : o));
      setUpdateStatusModal(null);
      alert('Order status updated successfully');
    } catch (err: any) {
      alert('Failed to update status: ' + err.message);
    }
  };

  const handleDeleteOrder = async (orderId: string) => {
    if (window.confirm('Are you sure you want to delete this order?')) {
      try {
        // Since there's no deleteOrder endpoint, we'll just show a message
        alert('Order deletion not available in API');
      } catch (err: any) {
        alert('Failed to delete order: ' + err.message);
      }
    }
  };

  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'pending': return 'bg-yellow-100 text-yellow-700';
      case 'processing': return 'bg-orange-100 text-orange-700';
      case 'shipped': return 'bg-blue-100 text-blue-700';
      case 'delivered': return 'bg-green-100 text-green-700';
      case 'cancelled': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const filteredOrders = statusFilter === 'all' ? orders : orders.filter(o => o.status?.toLowerCase() === statusFilter.toLowerCase());

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        <SidebarAdmin />
        <main className="flex-1 p-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold">Orders</h1>
              <p className="text-sm text-gray-500">Dashboard / Orders</p>
            </div>
          </div>

          {error && <div className="bg-red-50 text-red-700 p-4 rounded-lg mb-4">{error}</div>}

          <div className="bg-white shadow rounded-lg p-6 mb-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="flex-1 relative">
                <Search size={18} className="absolute left-3 top-3 text-gray-400" />
                <input type="text" placeholder="Search orders..." className="w-full pl-10 pr-4 py-2 border rounded-lg" />
              </div>
              <button className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50">
                <Filter size={16} /> Filter
              </button>
            </div>

            <div className="flex gap-4 mb-6 border-b overflow-x-auto">
              <button onClick={() => setStatusFilter('all')} className={`px-4 py-2 font-medium whitespace-nowrap ${statusFilter === 'all' ? 'text-purple-600 border-b-2 border-purple-600' : 'text-gray-600 hover:text-gray-800'}`}>All Orders</button>
              <button onClick={() => setStatusFilter('pending')} className={`px-4 py-2 font-medium whitespace-nowrap ${statusFilter === 'pending' ? 'text-purple-600 border-b-2 border-purple-600' : 'text-gray-600 hover:text-gray-800'}`}>Pending</button>
              <button onClick={() => setStatusFilter('processing')} className={`px-4 py-2 font-medium whitespace-nowrap ${statusFilter === 'processing' ? 'text-purple-600 border-b-2 border-purple-600' : 'text-gray-600 hover:text-gray-800'}`}>Processing</button>
              <button onClick={() => setStatusFilter('shipped')} className={`px-4 py-2 font-medium whitespace-nowrap ${statusFilter === 'shipped' ? 'text-purple-600 border-b-2 border-purple-600' : 'text-gray-600 hover:text-gray-800'}`}>Shipped</button>
              <button onClick={() => setStatusFilter('delivered')} className={`px-4 py-2 font-medium whitespace-nowrap ${statusFilter === 'delivered' ? 'text-purple-600 border-b-2 border-purple-600' : 'text-gray-600 hover:text-gray-800'}`}>Delivered</button>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-8 text-gray-500">Loading orders...</div>
          ) : filteredOrders.length === 0 ? (
            <div className="text-center py-8 text-gray-500">No orders found</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredOrders.map((order) => (
                <div key={order.id} className="bg-white rounded-lg p-5 shadow-sm border border-gray-100 hover:shadow-md transition">
                  <div className="flex items-start justify-between mb-3">
                    <span className={`text-xs font-semibold px-2 py-1 rounded ${getStatusColor(order.status)}`}>{order.status || 'Unknown'}</span>
                    <button className="p-1 hover:bg-gray-100 rounded"><MoreVertical size={16} /></button>
                  </div>

                  <div className="mb-3">
                    <p className="text-sm font-medium mb-1">Order #{order.id}</p>
                    <p className="text-xs text-gray-600">Customer: {order.customerName || 'N/A'}</p>
                  </div>

                  <div className="border-t pt-3 mb-3">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-600">Total Amount</span>
                      <span className="font-medium">${(order.totalAmount || 0).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-600">Items</span>
                      <span className="font-medium">{order.items?.length || 0} item(s)</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-600">Payment</span>
                      <span className="font-medium">{order.paymentMethod || 'N/A'}</span>
                    </div>
                  </div>

                  <div className="text-xs text-gray-500 mb-3">Created: {new Date(order.createdAt).toLocaleDateString()}</div>

                  <div className="flex gap-2">
                    <button onClick={() => { setUpdateStatusModal({ orderId: order.id, currentStatus: order.status }); setNewStatus(order.status); }} className="flex-1 flex items-center justify-center gap-2 text-purple-600 text-sm font-medium hover:bg-purple-50 py-2 rounded border border-purple-200">
                      <Edit size={14} /> Change Status
                    </button>
                    <button onClick={() => handleDeleteOrder(order.id)} className="flex-1 flex items-center justify-center gap-2 text-red-600 text-sm font-medium hover:bg-red-50 py-2 rounded border border-red-200">
                      <Trash2 size={14} /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {!loading && (
            <div className="flex items-center justify-center mt-6 text-sm text-gray-500">
              Showing {filteredOrders.length} of {orders.length} orders
            </div>
          )}

          {updateStatusModal && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
              <div className="bg-white rounded-lg p-6 max-w-sm w-full">
                <h2 className="text-xl font-bold mb-4">Update Order Status</h2>
                <p className="text-sm text-gray-600 mb-4">Order ID: {updateStatusModal.orderId}</p>
                
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2">New Status</label>
                  <select value={newStatus} onChange={(e) => setNewStatus(e.target.value)} className="w-full px-3 py-2 border rounded-lg">
                    <option value="Pending">Pending</option>
                    <option value="Processing">Processing</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>

                <div className="flex gap-2">
                  <button onClick={() => setUpdateStatusModal(null)} className="flex-1 px-4 py-2 border rounded-lg hover:bg-gray-50">Cancel</button>
                  <button onClick={handleStatusChange} className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">Update</button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default AdminOrders;
