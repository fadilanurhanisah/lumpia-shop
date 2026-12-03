import React from 'react';
import './About.css';

function About() {
  return (
    <div className="about-page">
      <h1>Tentang Kami</h1>
      <div className="about-content">
        <div className="about-text">
          <h2>🥟 Lumpia - nagih Sejak 2025</h2>
          <p>
            LumpiaKu adalah usaha keluarga yang telah berdiri sejak tahun 1995 di Semarang.
            Berawal dari resep rahasia nenek kami, kini kami menghadirkan cita rasa autentik
            lumpia Semarang ke meja Anda.
          </p>
          <p>
            Kami selalu menggunakan bahan-bahan segar pilihan dan proses pembuatan yang higienis.
            Setiap lumpia dibuat dengan penuh cinta untuk memastikan rasa yang konsisten dan lezat.
          </p>

          <h3>Visi Kami</h3>
          <p>Menjadi brand lumpia terdepan yang dikenal karena kualitas dan kelezatannya.</p>

          <h3>Misi Kami</h3>
          <ul>
            <li>Menyajikan lumpia dengan bahan berkualitas tinggi</li>
            <li>Menjaga cita rasa autentik warisan keluarga</li>
            <li>Memberikan pelayanan terbaik kepada pelanggan</li>
            <li>Berinovasi dalam menciptakan varian lumpia modern</li>
          </ul>
        </div>
        <div className="about-stats">
          <div className="stat-card">
            <h3>30+</h3>
            <p>Tahun Pengalaman</p>
          </div>
          <div className="stat-card">
            <h3>10K+</h3>
            <p>Pelanggan Puas</p>
          </div>
          <div className="stat-card">
            <h3>6+</h3>
            <p>Varian Rasa</p>
          </div>
          <div className="stat-card">
            <h3>100%</h3>
            <p>Bahan Segar</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;