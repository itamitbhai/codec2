
import React, { useState } from 'react';
import { Line } from 'react-chartjs-2';
import DashboardPage from '../pages/Dashboardview';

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
import { FaTwitter, FaInstagram } from 'react-icons/fa';
import { FiLogOut } from 'react-icons/fi';
import { MdDashboard, MdSchedule } from 'react-icons/md';
import { CgProfile } from 'react-icons/cg';
import LoginForm from '../pages/LoginForm';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard = () => {
  const [platform, setPlatform] = useState('');
  const [content, setContent] = useState('');
  const [datetime, setDatetime] = useState('');
//   const [isLoggedIn, setIsLoggedIn] = useState(true); // Toggle this to false to test login view

  const followerData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Followers',
        data: [100, 400, 800, 1000, 1200, 1234],
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.2)',
        tension: 0.3,
      },
    ],
  };

  const engagementData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu'],
    datasets: [
      {
        label: 'Engagement %',
        data: [2.5, 3.1, 2.8, 4.2],
        backgroundColor: '#3b82f6',
      },
    ],
  };
  const  [isLoggedIn, setIsLoggedIn] = useState(
  !!localStorage.getItem('token') // auto-login if token exists
);

if (!isLoggedIn) {
  return <LoginForm onLogin={() => setIsLoggedIn(true)} />;
}


//   if (!isLoggedIn) return <LoginForm />;

  return (
    <div className="flex h-screen font-sans w-full">
      <aside className=" bg-slate-800 text-white p-6 flex flex-col items-center">
        <img
          src="https://randomuser.me/api/portraits/men/75.jpg"
          alt="profile"
          className="w-20 h-20 rounded-full mb-4"
        />
        <p className="mb-8 font-semibold text-lg">John Doe</p>
        <nav className="flex flex-col gap-4 w-full">
          <button className="flex items-center gap-3 bg-slate-700 px-4 py-2 rounded-md">
            <MdDashboard /> Dashboard
          </button>
          <button className="flex items-center gap-3 px-4 py-2 hover:bg-slate-700 rounded-md">
            <MdSchedule /> Scheduler
          </button>
          <button className="flex items-center gap-3 px-4 py-2 hover:bg-slate-700 rounded-md">
            <CgProfile /> Profile
          </button>
        </nav>
        <button
          className="mt-auto flex items-center gap-2 text-sm hover:text-red-400"
         onClick={() => {
         localStorage.removeItem('token');
          setIsLoggedIn(false);
         }}

        >
          <FiLogOut /> Logout
        </button>
      </aside>

      <main className="flex-1 bg-gray-50 p-10 overflow-auto w-full">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Social Media Dashboard</h2>

        <div className="mb-8">
          <h3 className="font-semibold text-lg mb-2">Follower Growth</h3>
          <div className="bg-white p-4 rounded-lg shadow">
            <Line data={followerData} />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="bg-white p-4 rounded-lg shadow">
            <h4 className="text-gray-700 font-medium mb-2">Followers 1,234</h4>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <h4 className="text-gray-700 font-medium mb-2">Engagement Rate</h4>
            <div className="h-40">
              <Line data={engagementData} />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="bg-blue-600 p-4 rounded-lg shadow">
            <div className="flex items-center gap-2 mb-1">
              <FaTwitter className="text-blue-300 text-xl" />
              <span className="text-sm font-semibold">Twitter</span>
            </div>
            <p className="text-sm">Followers: 1,234</p>
            <p className="text-sm">Engagement: 6.5%</p>
          </div>

          <div className="bg-gray-300 p-4 rounded-lg shadow">
            <div className="flex items-center gap-2 mb-1">
              <FaInstagram className="text-pink-500 text-xl" />
              <span className="text-sm font-semibold">Instagram</span>
            </div>
            <p className="text-sm">Followers: 2,100</p>
            <p className="text-sm">Engagement: 7.2%</p>
          </div>
        </div>

        <div className="bg-white text-black p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">Schedule Post</h3>
          <form className="grid grid-cols-1 gap-4">
            <select
              className="p-2 border text-black border-gray-300 rounded"
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
            >
              <option value="">Platform</option>
              <option value="twitter">Twitter</option>
              <option value="instagram">Instagram</option>
            </select>
            <input
              type="text"
              placeholder="Post Content"
              className="p-2 border border-gray-300 rounded"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
            <input
              type="datetime-local"
              className="p-2 border text-black border-gray-300 rounded"
              value={datetime}
              onChange={(e) => setDatetime(e.target.value)}
            />
            <button
              type="submit"
              className="bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
            >
              Schedule
            </button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
