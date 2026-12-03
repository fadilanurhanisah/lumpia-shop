import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Lumpia Lezat, Cita Rasa Autentik</h1>
          <p>Nikmati lumpia khas malang dengan resep turun temurun. Dibuat fresh setiap hari dengan bahan pilihan!</p>
          <Link to="/products" className="btn-primary">Lihat Menu</Link>
        </div>
      </section>

      <section className="features">
        <div className="feature-card">
          <span className="feature-icon">🌿</span>
          <h3>Bahan Segar</h3>
          <p>Bahan dipilih setiap hari untuk menjaga kualitas dan rasa.</p>
        </div>
        <div className="feature-card">
          <span className="feature-icon">🔥</span>
          <h3>Fresh Dibuat</h3>
          <p>Lumpia dibuat fresh setiap hari, tidak menggunakan pengawet.</p>
        </div>
        <div className="feature-card">
          <span className="feature-icon">🚚</span>
          <h3>Pengiriman Cepat</h3>
          <p>Gratis ongkir untuk area malang dengan minimal pembelian.</p>
        </div>
      </section>

      <section className="cta-section">
        <h2>Siap Coba Lumpia Terbaik?</h2>
        <p>Pesan sekarang dan rasakan kelezatannya!</p>
        <Link to="/products" className="btn-primary">Pesan Sekarang</Link>
      </section>
    </div>
  );
}

export default Home;