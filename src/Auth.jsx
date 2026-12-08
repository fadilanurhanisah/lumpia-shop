import React, { useState } from 'react';

function Auth({ onLogin, currentPage, setCurrentPage }) {
  const [form, setForm] = useState({ email: '', password: '', nama: '' });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Ambil data user dari localStorage
    const users = JSON.parse(localStorage.getItem('lumpiaku_users') || '[]');

    if (currentPage === 'register') {
      // Proses Register
      const isExist = users.find(u => u.email === form.email);
      if (isExist) return setError('Email sudah terdaftar!');

      const newUser = {
        id: Date.now(),
        nama: form.nama,
        email: form.email,
        password: form.password,
        role: 'customer' // Default role untuk pendaftar baru
      };

      users.push(newUser);
      localStorage.setItem('lumpiaku_users', JSON.stringify(users));
      alert('Registrasi berhasil! Silakan login.');
      setCurrentPage('login');
      setForm({ email: '', password: '', nama: '' });

    } else {
      // Proses Login
      // Akun Admin bawaan (Hardcode untuk tes)
      if (form.email === 'admin@lumpiaku.com' && form.password === 'admin123') {
        return onLogin({ id: 'admin1', nama: 'Admin LumpiaKu', email: form.email, role: 'admin' });
      }

      // Login Customer
      const user = users.find(u => u.email === form.email && u.password === form.password);
      if (user) {
        onLogin(user);
      } else {
        setError('Email atau password salah!');
      }
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#fdf6f0', fontFamily: 'Poppins, sans-serif' }}>
      <div style={{ backgroundColor: '#fff', padding: '30px', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)', width: '100%', maxWidth: '400px' }}>
        <h2 style={{ textAlign: 'center', color: '#d35400', marginBottom: '20px' }}>
          {currentPage === 'login' ? 'Login LumpiaKu' : 'Daftar Akun Baru'}
        </h2>
        
        {error && <p style={{ color: 'red', fontSize: '14px', textAlign: 'center' }}>{error}</p>}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {currentPage === 'register' && (
            <input 
              type="text" 
              placeholder="Nama Lengkap" 
              value={form.nama}
              onChange={(e) => setForm({ ...form, nama: e.target.value })}
              style={{ padding: '10px', borderRadius: '8px', border: '1px solid #ccc' }}
              required 
            />
          )}
          <input 
            type="email" 
            placeholder="Email" 
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            style={{ padding: '10px', borderRadius: '8px', border: '1px solid #ccc' }}
            required 
          />
          <input 
            type="password" 
            placeholder="Password" 
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            style={{ padding: '10px', borderRadius: '8px', border: '1px solid #ccc' }}
            required 
          />
          <button type="submit" style={{ padding: '12px', backgroundColor: '#d35400', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>
            {currentPage === 'login' ? 'Masuk' : 'Daftar'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '15px', fontSize: '14px' }}>
          {currentPage === 'login' ? 'Belum punya akun? ' : 'Sudah punya akun? '}
          <span 
            onClick={() => setCurrentPage(currentPage === 'login' ? 'register' : 'login')} 
            style={{ color: '#d35400', cursor: 'pointer', fontWeight: 'bold' }}
          >
            {currentPage === 'login' ? 'Daftar di sini' : 'Login di sini'}
          </span>
        </p>

        {currentPage === 'login' && (
          <div style={{ marginTop: '20px', fontSize: '12px', color: '#888', textAlign: 'center', borderTop: '1px solid #eee', paddingTop: '15px' }}>
            <p>Info Tes Admin:</p>
            <p>Email: <b>admin@lumpiaku.com</b> | Pass: <b>admin123</b></p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Auth;