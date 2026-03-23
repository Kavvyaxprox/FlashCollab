import { useState, useEffect } from 'react';
import useCursor      from './hooks/useCursor.js';
import LandingPage    from './components/landing/LandingPage.jsx';
import DashboardPage  from './components/dashboard/DashboardPage.jsx';
import PageTransition from './components/PageTransition.jsx';

export default function App() {
  const [page, setPage] = useState('landing');
  const [user, setUser] = useState(null);

  useCursor();

  useEffect(() => {
    if (page === 'dashboard') {
      document.body.classList.add('dash');
    } else {
      document.body.classList.remove('dash');
    }
  }, [page]);

  const handleGetStarted = () => {
    setPage('transitioning');
    setTimeout(() => setPage('dashboard'), 1400);
  };

  const handleAuth = (userData) => {
    setUser(userData);
    handleGetStarted();
  };

  return (
    <>
      {page === 'landing' && (
        <LandingPage onGetStarted={handleGetStarted} onAuth={handleAuth} />
      )}
      {page === 'transitioning' && (
        <>
          <LandingPage onGetStarted={() => {}} onAuth={() => {}} />
          <PageTransition onDone={() => setPage('dashboard')} />
        </>
      )}
      {page === 'dashboard' && (
        <DashboardPage user={user} />
      )}
    </>
  );
}
