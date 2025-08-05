import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Line, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const AnalyticsDashboard = ({ platform }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`/api/analytics/${platform}`);
        setData(response.data);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.error || 'Failed to fetch analytics');
        setLoading(false);
      }
    };

    fetchData();
  }, [platform]);

  if (loading) return <div className="text-center text-gray-500">Loading...</div>;
  if (error) return <div className="text-center text-red-500">Error: {error}</div>;

  return (
    <div className="p-6 bg-white rounded-xl shadow-md max-w-5xl mx-auto mt-10">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center capitalize">
        {platform} Analytics Dashboard
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Follower Growth Chart */}
        <div className="bg-gray-50 p-4 rounded-lg shadow-sm">
          <h3 className="text-lg font-semibold text-gray-700 mb-4 text-center">
            Follower Growth
          </h3>
          <Line
            data={{
              labels: data.followers.labels,
              datasets: [
                {
                  label: 'Followers',
                  data: data.followers.data,
                  borderColor:' rgba(75, 192, 192, 1) ',
                  backgroundColor: 'rgba(75,192,192,0.2)',
                  tension: 0.3,
                },
              ],
            }}
            options={{
              responsive: true,
              maintainAspectRatio: false,
            }}
          />
        </div>

        {/* Engagement Rate Chart */}
        <div className="bg-gray-50 p-4 rounded-lg shadow-sm">
          <h3 className="text-lg font-semibold text-gray-700 mb-4 text-center">
            Engagement Rate
          </h3>
          <Bar
            data={{
              labels: data.engagement.labels,
              datasets: [
                {
                  label: 'Engagement %',
                  data: data.engagement.data,
                  backgroundColor: 'rgba(54,162,235,0.5)',
                },
              ],
            }}
            options={{
              responsive: true,
              maintainAspectRatio: false,
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
