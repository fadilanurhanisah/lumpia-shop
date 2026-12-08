import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

// Import Halaman
import Home from './pages/Home';
import Products from './pages/Products';
import Contact from './pages/Contact';
import Admin from './pages/admin/Admin'; // Sesuaikan path dengan struktur folder Anda
import Auth from './Auth'; // Halaman Login Anda

function App() {
  return (
    <Router>
      {/* Navigasi Sederhana (Bisa dihapus jika sudah ada Navbar) */}
      <nav style={{ padding: '15px', backgroundColor: '#333', color: 'white' }}>
        <Link to="/" style={{ color: 'white', marginRight: '15px' }}>Home</Link>
        <Link to="/products" style={{ color: 'white', marginRight: '15px' }}>Produk (Pembeli)</Link>
        <Link to="/admin" style={{ color: 'white', marginRight: '15px' }}>Admin</Link>
        <Link to="/login" style={{ color: 'white' }}>Login</Link>
      </nav>

      {/* Konten Halaman */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/contact" element={<Contact />} />
        
        {/* Rute Admin */}
        <Route path="/admin" element={<Admin />} />
        
        {/* Rute Login */}
        <Route path="/login" element={<Auth />} />
      </Routes>
    </Router>
  );
}

export default App;