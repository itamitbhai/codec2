// components/Sidebar.js
import React from 'react';
import { MdDashboard, MdSchedule } from 'react-icons/md';
import { CgProfile } from 'react-icons/cg';
import { FiLogOut } from 'react-icons/fi';

const Sidebar = ({ onViewChange, onLogout }) => {
  return (
    <aside className="w-64 bg-slate-800 text-white p-6 flex flex-col items-center">
      <img src="https://randomuser.me/api/portraits/men/75.jpg" alt="profile" className="w-20 h-20 rounded-full mb-4" />
      <p className="mb-8 font-semibold text-lg">John Doe</p>
      <nav className="flex flex-col gap-4 w-full">
        <button onClick={() => onViewChange('dashboard')} className="flex items-center gap-3 px-4 py-2 hover:bg-slate-700 rounded-md"><MdDashboard /> Dashboard</button>
        <button onClick={() => onViewChange('scheduler')} className="flex items-center gap-3 px-4 py-2 hover:bg-slate-700 rounded-md"><MdSchedule /> Scheduler</button>
        <button onClick={() => onViewChange('profile')} className="flex items-center gap-3 px-4 py-2 hover:bg-slate-700 rounded-md"><CgProfile /> Profile</button>
      </nav>
      <button onClick={onLogout} className="mt-auto flex items-center gap-2 text-sm hover:text-red-400"><FiLogOut /> Logout</button>
    </aside>
  );
};

export default Sidebar;
