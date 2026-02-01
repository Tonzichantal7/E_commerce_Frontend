import React, { useEffect, useState } from 'react';
import SidebarAdmin from '../components/admin/SidebarAdmin';
import StatsCard from '../components/admin/StatsCard';
import TopProducts from '../components/admin/TopProducts';
import RecentOrders from '../components/admin/RecentOrders';
import RevenueChart from '../components/admin/RevenueChart';
import TopCategoriesChart from '../components/admin/TopCategoriesChart';
import { authApi, ordersApi, productsApi, adminApi } from '../services/api';

const AdminDashboard: React.FC = () => {
  const [adminName, setAdminName] = useState<string>('');
  const [orders, setOrders] = useState<any[]>([]);
  const [topProducts, setTopProducts] = useState<any[]>([]);
  const [summary, setSummary] = useState<{ totalOrders?: number; totalRevenue?: number; cancelled?: number }>({});

  useEffect(() => {
    const load = async () => {
      try {
        const profile = await authApi.getProfile();
        setAdminName(profile?.name || profile?.username || 'Admin');

        const [fetchedOrders, products, stats] = await Promise.all([
          ordersApi.getAll(),
          productsApi.getAll(),
          adminApi.getOrdersSummary()
        ]);

        setOrders(fetchedOrders || []);

        // Top products by reviewCount (fallback to price)
        const t = (products || [])
          .sort((a: any, b: any) => (b.reviewCount || 0) - (a.reviewCount || 0))
          .slice(0, 5)
          .map((p: any) => ({ id: p.id, name: p.name, sales: (p.reviewCount || 0).toString() }));
        setTopProducts(t);

        setSummary(stats || {});
      } catch (err) {
        console.warn('Failed to load admin dashboard data', err);
      }
    };
    load();
  }, []);

  const recentOrders = orders.map((o: any) => {
    const productName = Array.isArray(o.items) && o.items.length > 0 ? o.items[0].name : 'Order';
    const customer = o.userId || 'Customer';
    const total = `$${(o.totalAmount || 0).toLocaleString()}`;
    const date = new Date(o.createdAt).toLocaleDateString();
    const statusMap: Record<string, string> = { pending: 'Pending', confirmed: 'Success', shipped: 'Shipped', delivered: 'Delivered', cancelled: 'Cancelled' };
    const status = statusMap[o.status] || o.status;
    return { id: o.id, product: productName, customer, total, date, status };
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        <SidebarAdmin />
        <main className="flex-1 p-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold">Welcome Back {adminName || 'Admin'}</h1>
              <p className="text-sm text-gray-500">Here is a summary of your store</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <StatsCard title="Target" value="66.6%" subtitle="Income target progress" change="7.5% +150 today" />
            <StatsCard title="Revenue" value={`$${(summary.totalRevenue || 0).toLocaleString()}`} change="10% +150 today" />
            <StatsCard title="Orders" value={summary.totalOrders || 0} change="5% -452 today" />
            <StatsCard title="Visitors" value="1,212,120" subtitle="Based on sources" change="10% +1,212 today" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 space-y-4">
              <RevenueChart />

              <RecentOrders orders={recentOrders} />
            </div>

            <div className="space-y-4">
              <TopProducts items={topProducts} />
              <TopCategoriesChart />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
