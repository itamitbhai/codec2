
// App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

import PostScheduler from './components/PostScheduler';
import LoginForm from './pages/LoginForm';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import Dashboard from './components/Dashboard';

function App() {
  return (
 
    <AuthProvider>
      
        <Routes>
        
          <Route path="/" element={<Dashboard />} />
          <Route path="/schedule" element={<PostScheduler />} />
          <Route path="/analytics/:platform" element={<AnalyticsDashboard />} />
        </Routes>
      
    </AuthProvider>
  );
}

export default App;
