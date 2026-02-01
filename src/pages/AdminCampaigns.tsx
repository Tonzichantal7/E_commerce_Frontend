import React, { useState } from 'react';
import SidebarAdmin from '../components/admin/SidebarAdmin';
import { Eye, Filter, Search } from 'lucide-react';

interface Campaign {
  id: string;
  name: string;
  promotions: number;
  ongoing: number;
  inactive: number;
}

const AdminCampaigns: React.FC = () => {
  const [campaigns] = useState<Campaign[]>([
    { id: '1', name: 'Disc 30% Off', promotions: 1258, ongoing: 1234, inactive: 124 },
    { id: '2', name: 'Black Friday Sale', promotions: 980, ongoing: 950, inactive: 30 },
    { id: '3', name: 'Payday Sale', promotions: 1150, ongoing: 1100, inactive: 50 },
  ]);

  const campaignCards = [
    { title: 'Disc 30% Off', date: '31 July 2024', status: 'Ongoing', color: 'bg-yellow-100' },
    { title: 'Black Friday Sale', date: '31 July 2024', status: 'Ongoing', color: 'bg-blue-100' },
    { title: 'Payday Sale', date: '31 July 2024', status: 'Finished', color: 'bg-pink-100' },
    { title: 'Buy 1 Get 1', date: '31 July 2024', status: 'Finished', color: 'bg-cyan-100' },
    { title: 'Promo Title', date: '31 July 2024', status: 'Inactive', color: 'bg-red-100' },
    { title: 'Promo Title', date: '31 July 2024', status: 'Ongoing', color: 'bg-orange-100' },
    { title: 'Promo Title', date: '31 July 2024', status: 'Ongoing', color: 'bg-purple-100' },
    { title: 'Promo Title', date: '31 July 2024', status: 'Finished', color: 'bg-green-100' },
    { title: 'Promo Title', date: '31 July 2024', status: 'Inactive', color: 'bg-red-100' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Ongoing': return 'text-orange-600';
      case 'Finished': return 'text-green-600';
      case 'Inactive': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        <SidebarAdmin />
        <main className="flex-1 p-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold">Campaign</h1>
              <p className="text-sm text-gray-500">Dashboard / Campaign</p>
            </div>
            <button className="bg-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-purple-700">+ Add Campaign</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-gradient-to-br from-purple-100 to-purple-50 rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-purple-600 font-semibold mb-2">Total Promo</div>
                  <div className="text-4xl font-bold text-purple-900">1,258</div>
                  <div className="text-xs text-purple-600 mt-1">16% + 1,258 today</div>
                </div>
              </div>
              <div className="h-12 bg-purple-200 mt-3 rounded"></div>
            </div>

            <div className="bg-gradient-to-br from-orange-100 to-orange-50 rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-orange-600 font-semibold mb-2">Ongoing</div>
                  <div className="text-4xl font-bold text-orange-900">1,234</div>
                  <div className="text-xs text-orange-600 mt-1">16% + 1,258 today</div>
                </div>
              </div>
              <div className="h-12 bg-orange-200 mt-3 rounded"></div>
            </div>

            <div className="bg-gradient-to-br from-red-100 to-red-50 rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-red-600 font-semibold mb-2">Inactive</div>
                  <div className="text-4xl font-bold text-red-900">124</div>
                  <div className="text-xs text-red-600 mt-1">0% +0 today</div>
                </div>
              </div>
              <div className="h-12 bg-red-200 mt-3 rounded"></div>
            </div>
          </div>

          <div className="bg-white shadow rounded-lg p-6 mb-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="flex-1 relative">
                <Search size={18} className="absolute left-3 top-3 text-gray-400" />
                <input type="text" placeholder="Search" className="w-full pl-10 pr-4 py-2 border rounded-lg" />
              </div>
              <button className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50">
                <Filter size={16} /> Filter
              </button>
            </div>

            <div className="flex gap-2 mb-4">
              <button className="px-4 py-1 text-purple-600 border border-purple-300 rounded-full text-sm font-medium">All Campaign</button>
              <button className="px-4 py-1 text-gray-600 text-sm">Ongoing</button>
              <button className="px-4 py-1 text-gray-600 text-sm">Finished</button>
              <button className="px-4 py-1 text-gray-600 text-sm">Inactive</button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {campaignCards.map((card, idx) => (
              <div key={idx} className={`${card.color} rounded-lg p-6 border border-gray-200`}>
                <div className="flex items-start justify-between mb-3">
                  <div className="w-16 h-16 bg-gradient-to-br from-gray-300 to-gray-400 rounded"></div>
                  <button className="p-1 hover:bg-white rounded">⋯</button>
                </div>
                <h4 className="font-bold text-lg mb-1">{card.title}</h4>
                <p className="text-sm text-gray-600 mb-3">Lorem ipsum dolor sit amet, consectetur</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">📅 {card.date}</span>
                  <span className={`text-xs font-semibold ${getStatusColor(card.status)}`}>{card.status}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between mt-6">
            <p className="text-sm text-gray-500">Showing 1-8 from 100</p>
            <div className="flex gap-2">
              <button className="px-3 py-1 border rounded hover:bg-gray-100">&lt;</button>
              <button className="px-3 py-1 bg-purple-600 text-white rounded">1</button>
              <button className="px-3 py-1 border rounded hover:bg-gray-100">2</button>
              <button className="px-3 py-1 border rounded hover:bg-gray-100">3</button>
              <button className="px-3 py-1 border rounded hover:bg-gray-100">4</button>
              <button className="px-3 py-1 border rounded hover:bg-gray-100">5</button>
              <button className="px-3 py-1 border rounded hover:bg-gray-100">&gt;</button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminCampaigns;
