import React from 'react';

interface Product { id: string; name: string; sales: string; image?: string }

const TopProducts: React.FC<{ items: Product[] }> = ({ items }) => {
  return (
    <div className="bg-white shadow rounded-lg p-4">
      <h3 className="font-semibold mb-3">Top Product</h3>
      <ul className="space-y-3">
        {items.map((p) => (
          <li key={p.id} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded flex items-center justify-center">IMG</div>
              <div>
                <div className="text-sm font-medium">{p.name}</div>
                <div className="text-xs text-gray-400">{p.sales} sales</div>
              </div>
            </div>
            <div className="text-sm text-gray-600">${(Math.random()*100).toFixed(2)}</div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TopProducts;
