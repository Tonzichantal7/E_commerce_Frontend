import React, { useEffect, useState } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { adminApi } from '../../services/api';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const RevenueChart: React.FC = () => {
  const [labels, setLabels] = useState<string[]>([]);
  const [dataPoints, setDataPoints] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const res = await adminApi.getRevenueByDay();
        if (!mounted) return;
        // Expecting res to be an array of { date, revenue }
        const sorted = Array.isArray(res) ? res : [];
        setLabels(sorted.map((d: any) => d.date));
        setDataPoints(sorted.map((d: any) => Number(d.revenue) || 0));
      } catch (err) {
        console.error('Failed to load revenue data', err);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    load();
    return () => { mounted = false; };
  }, []);

  const chartData = {
    labels,
    datasets: [
      {
        label: 'Revenue',
        data: dataPoints,
        borderColor: 'rgba(99,102,241,1)',
        backgroundColor: 'rgba(99,102,241,0.1)',
        tension: 0.3,
        fill: true,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: { display: false },
    },
    scales: {
      x: { grid: { display: false } },
      y: { grid: { color: 'rgba(0,0,0,0.05)' }, ticks: { beginAtZero: true } }
    }
  };

  if (loading) return (<div className="h-48 bg-gray-100 rounded flex items-center justify-center text-gray-400">Loading chart...</div>);
  if (!labels.length) return (<div className="h-48 bg-gray-100 rounded flex items-center justify-center text-gray-400">No revenue data</div>);

  return (
    <div className="bg-white shadow rounded-lg p-4">
      <h3 className="font-semibold mb-3">Revenue</h3>
      <div className="h-48">
        <Line data={chartData} options={options as any} />
      </div>
    </div>
  );
};

export default RevenueChart;
