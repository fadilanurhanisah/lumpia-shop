import React, { useState } from 'react';
import { FaMapMarkerAlt, FaPhone, FaWhatsapp } from 'react-icons/fa'; // <-- FaEnvelope DIHAPUS
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = `Nama: ${formData.name}%0APesan: ${formData.message}`;
    // PERBAIKAN: Hapus spasi dan tanda plus (+) agar link WA valid
    window.open(`https://wa.me/6285784515455?text=${message}`, '_blank');
  };

  return (
    <div className="contact-page">
      <h1>Hubungi Kami</h1>
      <p className="subtitle">Kami siap melayani pesanan dan pertanyaan Anda</p>

      <div className="contact-content">
        <div className="contact-info">
          <div className="info-card">
            <FaMapMarkerAlt className="info-icon" />
            <div>
              <h3>Alamat</h3>
              <p>Jl. teluk bayue No. 142, malang, Jawa Timur</p>
            </div>
          </div>
          <div className="info-card">
            <FaPhone className="info-icon" />
            <div>
              <h3>Telepon</h3>
              <p>0857-8451-5455</p>
            </div>
          </div>
          
          <div className="info-card">
            <FaWhatsapp className="info-icon" />
            <div>
              <h3>WhatsApp</h3>
              <p>0857-8451-5455</p>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Kirim Pesan</h2>
          <input
            type="text"
            name="name"
            placeholder="Nama Lengkap"
            value={formData.name}
            onChange={handleChange}
            required
          />
          
          <textarea
            name="message"
            placeholder="Pesan Anda"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>
          <button type="submit">Kirim via WhatsApp</button>
        </form>
      </div>
    </div>
  );
}

export default Contact;