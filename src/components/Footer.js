import React from 'react';
import { FaInstagram, FaWhatsapp } from 'react-icons/fa'; // <-- FaFacebook & FaTiktok DIHAPUS
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>🥟 Lumpia-nagih</h3>
          <p>Lumpia lezat dengan resep turun temurun sejak 2025.</p>
        </div>

        <div className="footer-section">
          <h4>Kontak</h4>
          <p>📍 Jl. teluk bayur No. 142, malang</p>
          <p>📞 0857-8451-5455</p>
          
        </div>

        <div className="footer-section">
          <h4>Ikuti Kami</h4>
          <div className="social-icons">
            <a 
              href="https://instagram.com/lumpia_nagih12" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <FaInstagram />
            </a>
            <a 
              href="https://wa.me/6285784515455" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <FaWhatsapp />
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2025 LumpiaKu. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;