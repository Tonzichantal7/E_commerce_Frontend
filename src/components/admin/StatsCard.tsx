import React from 'react';
import { TrendingUp, ShoppingCart, Eye, Target } from 'lucide-react';

interface Props {
  title: string;
  value: string | number;
  change?: string;
  subtitle?: string;
  icon?: React.ReactNode;
}

const StatsCard: React.FC<Props> = ({ title, value, change, subtitle, icon }) => {
  const bgColor = title === 'Revenue' ? 'bg-blue-50' : title === 'Orders' ? 'bg-green-50' : title === 'Visitors' ? 'bg-purple-50' : 'bg-purple-50';
  const iconBgColor = title === 'Revenue' ? 'bg-blue-100 text-blue-600' : title === 'Orders' ? 'bg-green-100 text-green-600' : title === 'Visitors' ? 'bg-purple-100 text-purple-600' : 'bg-purple-100 text-purple-600';
  
  let defaultIcon = <Target size={24} />;
  if (title === 'Orders') defaultIcon = <ShoppingCart size={24} />;
  else if (title === 'Revenue') defaultIcon = <TrendingUp size={24} />;
  else if (title === 'Visitors') defaultIcon = <Eye size={24} />;

  return (
    <div className={`${bgColor} shadow-sm rounded-lg p-5 border border-gray-100`}>
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs text-gray-600 font-medium">{title}</div>
          <div className="text-3xl font-bold mt-1">{value}</div>
          {subtitle && <div className="text-xs text-gray-500 mt-1">{subtitle}</div>}
        </div>
        <div className={`${iconBgColor} rounded-full p-3`}>
          {icon || defaultIcon}
        </div>
      </div>
      {change && (
        <div className="text-xs text-green-600 font-medium mt-2">{change}</div>
      )}
    </div>
  );
};

export default StatsCard;
