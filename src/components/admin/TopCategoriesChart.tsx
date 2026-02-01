import React, { useEffect, useState } from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { productsApi } from '../../services/api';

ChartJS.register(ArcElement, Tooltip, Legend);

const TopCategoriesChart: React.FC = () => {
  const [labels, setLabels] = useState<string[]>([]);
  const [dataPoints, setDataPoints] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const products = await productsApi.getAll();
        if (!mounted) return;

        const catMap: Record<string, number> = {};
        products.forEach(p => {
          catMap[p.category] = (catMap[p.category] || 0) + 1;
        });

        setLabels(Object.keys(catMap));
        setDataPoints(Object.values(catMap));
      } catch (err) {
        console.error('Failed to load category data', err);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    load();
    return () => { mounted = false; };
  }, []);

  const chartData = {
    labels,
    datasets: [{
      data: dataPoints,
      backgroundColor: ['#a78bfa', '#c4b5fd', '#ddd6fe', '#ede9fe', '#f3e8ff'],
      borderColor: '#fff',
      borderWidth: 2,
    }],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: 'bottom' as const, labels: { padding: 15 } },
    }
  };

  if (loading) return (<div className="h-40 bg-gray-100 rounded flex items-center justify-center text-gray-400">Loading...</div>);
  if (!labels.length) return (<div className="h-40 bg-gray-100 rounded flex items-center justify-center text-gray-400">No data</div>);

  return (
    <div className="bg-white shadow rounded-lg p-4">
      <h3 className="font-semibold mb-3">Top Categories</h3>
      <div className="h-40">
        <Doughnut data={chartData} options={options as any} />
      </div>
    </div>
  );
};

export default TopCategoriesChart;
