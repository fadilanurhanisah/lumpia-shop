import React, { useState, useEffect } from 'react';
import Auth from './Auth';
import Admin from './Admin';
import Customer from './Customer';

function App() {
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('login');

  useEffect(() => {
    const loggedInUser = localStorage.getItem('lumpiaku_user');
    if (loggedInUser) {
      const foundUser = JSON.parse(loggedInUser);
      setUser(foundUser);
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('lumpiaku_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('lumpiaku_user');
    setCurrentPage('login');
  };

  if (!user) {
    return <Auth onLogin={handleLogin} currentPage={currentPage} setCurrentPage={setCurrentPage} />;
  }

  if (user.role === 'admin') {
    return <Admin user={user} onLogout={handleLogout} />;
  }

  return <Customer user={user} onLogout={handleLogout} />;
}

export default App;