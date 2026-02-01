import React from 'react';

interface Order { id: string; product: string; customer: string; total: string; date: string; status: string }

const RecentOrders: React.FC<{ orders: Order[] }> = ({ orders }) => {
  return (
    <div className="bg-white shadow rounded-lg p-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Recent Orders</h3>
        <div className="text-sm text-gray-500">Showing 1-6 of {orders.length}</div>
      </div>
      <ul className="mt-3 space-y-3">
        {orders.map((o) => (
          <li key={o.id} className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium">{o.product}</div>
              <div className="text-xs text-gray-400">{o.customer} • {o.date}</div>
            </div>
            <div className="text-right">
              <div className="text-sm font-medium">{o.total}</div>
              <div className={`text-xs ${o.status === 'Success' ? 'text-green-600' : o.status === 'Pending' ? 'text-yellow-600' : 'text-red-600'}`}>{o.status}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RecentOrders;
