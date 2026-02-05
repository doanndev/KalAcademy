
import React, { useState, useEffect } from 'react';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import CourseLearning from './pages/CourseLearning';
import LoginPage from './pages/LoginPage';
import { PageType } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageType>(PageType.LANDING);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);

  // Simple routing logic
  const renderPage = () => {
    switch (currentPage) {
      case PageType.LANDING:
        return <LandingPage onNavigate={setCurrentPage} />;
      case PageType.DASHBOARD:
        return <Dashboard onNavigate={setCurrentPage} user={user} />;
      case PageType.LEARNING:
        return <CourseLearning onNavigate={setCurrentPage} />;
      case PageType.LOGIN:
        return <LoginPage onNavigate={setCurrentPage} onLogin={(u) => { setUser(u); setCurrentPage(PageType.DASHBOARD); }} />;
      default:
        return <LandingPage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-background-dark text-slate-100 font-sans">
      {renderPage()}
    </div>
  );
};

export default App;
