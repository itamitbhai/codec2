// pages/DashboardPage.js
import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
// import DashboardView from '../components/DashboardView';
import ProfileView from '../components/ProfileView';
// import SchedulerForm from '../components/SchedulerForm';
import LoginForm from './LoginForm';

const DashboardPage = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('token'));
  const [view, setView] = useState('dashboard');

  if (!isLoggedIn) {
    return <LoginForm onLogin={() => setIsLoggedIn(true)} />;
  }

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsLoggedIn(false);
  };

  return (
    <div className="flex h-screen font-sans w-full">
      <Sidebar onViewChange={setView} onLogout={handleLogout} />
      <main className="flex-1 bg-gray-50 p-10 overflow-auto">
        {view === 'dashboard' && <DashboardView />}
        {view === 'profile' && <ProfileView />}
        {view === 'scheduler' && <SchedulerForm />}
      </main>
    </div>
  );
};

export default DashboardPage;
