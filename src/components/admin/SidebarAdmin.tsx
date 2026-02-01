import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Box, ShoppingCart, Users, Megaphone } from 'lucide-react';

const SidebarAdmin: React.FC = () => {
  const loc = useLocation();
  const isActive = (path: string) => loc.pathname === path || loc.pathname.startsWith(path + '/');

  return (
    <aside className="w-64 bg-[#f7f5ff] border-r h-screen sticky top-0">
      <div className="p-6">
        <div className="text-2xl font-bold text-[#6b21a8] mb-6">kapee.</div>
        <nav className="flex flex-col space-y-2">
          <Link to="/admin" className={`flex items-center gap-3 px-3 py-2 rounded ${isActive('/admin') ? 'bg-white shadow' : 'hover:bg-gray-100'}`}>
            <Home size={16} className="text-[#6b21a8]" /> <span>Dashboard</span>
          </Link>
          <Link to="/admin/orders" className={`flex items-center gap-3 px-3 py-2 rounded ${isActive('/admin/orders') ? 'bg-white shadow' : 'hover:bg-gray-100'}`}>
            <ShoppingCart size={16} className="text-[#6b21a8]" /> <span>Orders</span>
          </Link>
          <Link to="/admin/products" className={`flex items-center gap-3 px-3 py-2 rounded ${isActive('/admin/products') ? 'bg-white shadow' : 'hover:bg-gray-100'}`}>
            <Box size={16} className="text-[#6b21a8]" /> <span>Product</span>
          </Link>
          <Link to="/admin/customers" className={`flex items-center gap-3 px-3 py-2 rounded ${isActive('/admin/customers') ? 'bg-white shadow' : 'hover:bg-gray-100'}`}>
            <Users size={16} className="text-[#6b21a8]" /> <span>Customers</span>
          </Link>
          <Link to="/admin/campaigns" className={`flex items-center gap-3 px-3 py-2 rounded ${isActive('/admin/campaigns') ? 'bg-white shadow' : 'hover:bg-gray-100'}`}>
            <Megaphone size={16} className="text-[#6b21a8]" /> <span>Campaigns</span>
          </Link>
        </nav>
      </div>
    </aside>
  );
};

export default SidebarAdmin;
