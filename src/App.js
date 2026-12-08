import React, { useState, useEffect } from 'react';
import Auth from './Auth';
import Admin from './Admin';
import Customer from './Customer';

function App() {
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('login');

  // Cek apakah ada user yang sedang login saat halaman di-refresh
  useEffect(() => {
    const loggedInUser = localStorage.getItem('lumpiaku_user');
    if (loggedInUser) {
      const foundUser = JSON.parse(loggedInUser);
      setUser(foundUser);
      setCurrentPage(foundUser.role === 'admin' ? 'admin' : 'customer');
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('lumpiaku_user', JSON.stringify(userData));
    setCurrentPage(userData.role === 'admin' ? 'admin' : 'customer');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('lumpiaku_user');
    setCurrentPage('login');
  };

  return (
    <div>
      {!user && (
        <Auth 
          onLogin={handleLogin} 
          currentPage={currentPage} 
          setCurrentPage={setCurrentPage} 
        />
      )}
      
      {user && user.role === 'admin' && (
        <Admin user={user} onLogout={handleLogout} />
      )}

      {user && user.role === 'customer' && (
        <Customer user={user} onLogout={handleLogout} />
      )}
    </div>
  );
}

export default App;