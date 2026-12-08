import React, { useState } from 'react';
import './Customer.css'; // Memanggil file CSS responsif

function Customer({ user, onLogout }) {
  const [activePage, setActivePage] = useState('home');
  
  // State untuk Keranjang & Checkout
  const [cart, setCart] = useState([]);
  const [metodePembayaran, setMetodePembayaran] = useState('Transfer Bank');
  const [alamat, setAlamat] = useState('');
  const [showCheckout, setShowCheckout] = useState(false);

  // Data Produk (Memanggil gambar dari folder public)
  // Pastikan nama file di folder public SAMA PERSIS dengan di bawah ini
  const menuLumpia = [
    { id: 1, nama: 'Lumpia Rebung Ayam 19k/5pcs', harga: 19000, deskripsi: 'Lumpia khas Semarang isi rebung dan ayam. Porsi pas untuk camilan.', img: '/rebung_ayam.jpeg' },
    { id: 2, nama: 'Lumpia Rebung Ayam 35k/10pcs', harga: 35000, deskripsi: 'Paket hemat Lumpia Rebung Ayam. Banyak, cukup buat makan bareng keluarga.', img: '/lumpia.jpeg' },
    { id: 3, nama: 'Lumpia Rebung Ayam 58k/20pcs', harga: 58000, deskripsi: 'Paket paling hemat. Banyak, murah, dan bikin kenyang.', img: '/rebung.jpeg' },
    { id: 4, nama: 'Lumpia Frozen Pack', harga: 20000, deskripsi: 'Lumpia mentah siap goreng. Praktis disimpan di kulkas, tahan lama.', img: '/frozen.jpeg' },
  ];

  const tambahKeKeranjang = (item) => {
    setCart([...cart, item]);
    alert(`${item.nama} ditambahkan ke keranjang!`);
  };

  const hapusDariKeranjang = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  const totalHarga = cart.reduce((total, item) => total + item.harga, 0);

    const handleCheckout = (e) => {
    e.preventDefault();
    if (cart.length === 0) return alert('Keranjang belanja masih kosong!');
    if (!alamat) return alert('Alamat pengiriman harus diisi!');

    // 1. Ambil data pesanan lama
    const pesananLama = JSON.parse(localStorage.getItem('lumpiaku_pesanan') || '[]');
    
    // 2. Buat objek pesanan baru
    const pesananBaru = {
      id: 'INV-' + Date.now(),
      customer: user.nama,
      email: user.email,
      items: cart,
      total: totalHarga,
      metodePembayaran: metodePembayaran,
      alamat: alamat,
      status: 'Menunggu Konfirmasi',
      tanggal: new Date().toLocaleString('id-ID')
    };

    // 3. Gabungkan dan simpan ke localStorage
    pesananLama.push(pesananBaru);
    localStorage.setItem('lumpiaku_pesanan', JSON.stringify(pesananLama));

    alert('Pesanan berhasil dibuat! Silakan tunggu konfirmasi admin.');
    
    // 4. Reset keranjang
    setCart([]);
    setAlamat('');
    setShowCheckout(false);
    setActivePage('home'); // Kembali ke home setelah pesan
  };

  const rupiah = (angka) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);

  return (
    <div className="customer-container">
      {/* --- NAVBAR --- */}
      <nav className="navbar">
        <h2 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span>🥟</span> Lumpia_nagih
        </h2>
        <div className="nav-links">
          <span onClick={() => setActivePage('home')}>Home</span>
          <span onClick={() => setActivePage('produk')}>Produk</span>
          <span onClick={() => setActivePage('tentang')}>Tentang</span>
          <span onClick={() => setActivePage('kontak')}>Kontak</span>
        </div>
        <div className="nav-buttons">
          <button onClick={() => { setActivePage('produk'); setShowCheckout(true); }} className="btn-cart">
            🛒 Keranjang ({cart.length})
          </button>
          <button onClick={onLogout} className="btn-logout">Logout</button>
        </div>
      </nav>

      <div className="main-content">
        {/* --- HALAMAN HOME --- */}
        {activePage === 'home' && (
          <div style={{ textAlign: 'center' }}>
            <div className="hero-box" style={{ backgroundColor: '#e67e22', color: '#fff', padding: '60px 20px', borderRadius: '20px', marginBottom: '40px' }}>
              <h1 style={{ fontSize: '36px', marginBottom: '10px' }}>Lumpia Lezat, Cita Rasa Autentik</h1>
              <p style={{ fontSize: '18px', marginBottom: '30px' }}>Nikmati lumpia khas malang dengan resep turun temurun. Dibuat fresh setiap hari dengan bahan pilihan!</p>
              <button onClick={() => setActivePage('produk')} style={{ padding: '12px 30px', fontSize: '16px', backgroundColor: '#fff', color: '#e67e22', border: 'none', borderRadius: '30px', cursor: 'pointer', fontWeight: 'bold' }}>Lihat Menu</button>
            </div>

            <div className="features-container" style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
              <div style={{ backgroundColor: '#fff', padding: '30px', borderRadius: '15px', flex: '1 1 250px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
                <h1 style={{ fontSize: '40px', margin: '0' }}>🌿</h1>
                <h3 style={{ color: '#e67e22' }}>Bahan Segar</h3>
                <p style={{ color: '#7f8c8d' }}>Bahan dipilih setiap hari untuk menjaga kualitas dan rasa.</p>
              </div>
              <div style={{ backgroundColor: '#fff', padding: '30px', borderRadius: '15px', flex: '1 1 250px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
                <h1 style={{ fontSize: '40px', margin: '0' }}>🔥</h1>
                <h3 style={{ color: '#e67e22' }}>Fresh Dibuat</h3>
                <p style={{ color: '#7f8c8d' }}>Lumpia dibuat fresh setiap hari, tidak menggunakan pengawet.</p>
              </div>
              <div style={{ backgroundColor: '#fff', padding: '30px', borderRadius: '15px', flex: '1 1 250px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
                <h1 style={{ fontSize: '40px', margin: '0' }}>🚚</h1>
                <h3 style={{ color: '#e67e22' }}>Pengiriman Cepat</h3>
                <p style={{ color: '#7f8c8d' }}>Gratis ongkir untuk area malang dengan minimal pembelian.</p>
              </div>
            </div>
          </div>
        )}

        {/* --- HALAMAN PRODUK --- */}
        {activePage === 'produk' && (
          <div className="layout-flex">
            {/* List Produk */}
            <div className="product-section">
              <h1 style={{ textAlign: 'center', color: '#2c3e50' }}>Menu Lumpia Kami</h1>
              <p style={{ textAlign: 'center', color: '#7f8c8d', marginBottom: '30px' }}>Pilih lumpia favoritmu dan pesan sekarang!</p>
              
              <div className="product-grid">
                {menuLumpia.map(item => (
                  <div key={item.id} className="product-card">
                    <img src={item.img} alt={item.nama} className="product-img" />
                    <div className="product-info">
                      <h4 style={{ margin: '0 0 10px 0', color: '#2c3e50' }}>{item.nama}</h4>
                      <p style={{ fontSize: '13px', color: '#7f8c8d', marginBottom: '15px', minHeight: '40px' }}>{item.deskripsi}</p>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontWeight: 'bold', color: '#e67e22', fontSize: '16px' }}>{rupiah(item.harga)}</span>
                        <button onClick={() => tambahKeKeranjang(item)} style={{ padding: '8px 12px', backgroundColor: '#2ecc71', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>+ Pesan</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Keranjang Belanja */}
            {(cart.length > 0 || showCheckout) && (
              <div className="cart-section">
                <h3 style={{ marginTop: 0, color: '#2c3e50' }}>Keranjang Belanja</h3>
                {cart.length === 0 ? (
                  <p style={{ color: '#888', fontStyle: 'italic' }}>Belum ada item di keranjang.</p>
                ) : (
                  <div>
                    {cart.map((item, index) => (
                      <div key={index} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #eee', padding: '10px 0', gap: '10px' }}>
                        <span style={{ fontSize: '14px' }}>{item.nama}</span>
                        <div style={{ minWidth: '100px', textAlign: 'right' }}>
                          <span style={{ marginRight: '10px', fontSize: '14px', fontWeight: 'bold' }}>{rupiah(item.harga)}</span>
                          <button onClick={() => hapusDariKeranjang(index)} style={{ color: 'red', background: 'none', border: 'none', cursor: 'pointer' }}>❌</button>
                        </div>
                      </div>
                    ))}
                    <h4 style={{ textAlign: 'right', marginTop: '15px', color: '#e67e22' }}>Total: {rupiah(totalHarga)}</h4>
                  </div>
                )}
                <hr style={{ margin: '20px 0', border: '0', borderTop: '1px solid #eee' }} />
                <form onSubmit={handleCheckout}>
                  <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: 'bold' }}>Alamat Pengiriman:</label>
                    <textarea value={alamat} onChange={(e) => setAlamat(e.target.value)} placeholder="Tulis alamat lengkap..." style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ccc', minHeight: '60px' }} required />
                  </div>
                  <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: 'bold' }}>Metode Pembayaran:</label>
                    <select value={metodePembayaran} onChange={(e) => setMetodePembayaran(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ccc' }}>
                      <option value="Transfer Bank">Transfer Bank (BCA/Mandiri)</option>
                      <option value="COD">COD (Bayar di Tempat)</option>
                      <option value="E-Wallet">E-Wallet (Gopay/OVO/Dana)</option>
                    </select>
                  </div>
                  <button type="submit" style={{ width: '100%', padding: '12px', backgroundColor: '#e67e22', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>Buat Pesanan</button>
                </form>
              </div>
            )}
          </div>
        )}

        {/* --- HALAMAN TENTANG KAMI --- */}
        {activePage === 'tentang' && (
          <div>
            <h1 style={{ textAlign: 'center', color: '#2c3e50', marginBottom: '40px' }}>Tentang Kami</h1>
            <div className="about-flex" style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', alignItems: 'center' }}>
              <div style={{ flex: '1 1 500px' }}>
                <h2 style={{ color: '#e67e22' }}>🥟 Lumpia - nagih Sejak 2025</h2>
                <p style={{ color: '#555', lineHeight: '1.6' }}>Lumpiaku adalah usaha keluarga yang telah berdiri sejak tahun 1995 di Semarang. Berawal dari resep rahasia nenek kami, kini kami menghadirkan cita rasa autentik Lumpia Semarang ke meja Anda.</p>
                <p style={{ color: '#555', lineHeight: '1.6' }}>Kami selalu menggunakan bahan-bahan segar pilihan dan proses pembuatan yang higienis. Setiap lumpia dibuat dengan penuh cinta untuk memastikan rasa yang konsisten dan lezat.</p>
                
                <h3 style={{ marginTop: '30px' }}>Visi Kami</h3>
                <p style={{ color: '#555' }}>Menjadi brand lumpia terdepan yang dikenal karena kualitas dan kelezatannya.</p>
                
                <h3 style={{ marginTop: '20px' }}>Misi Kami</h3>
                <ul style={{ color: '#555', lineHeight: '1.8', paddingLeft: '20px' }}>
                  <li>Menyajikan lumpia dengan bahan berkualitas tinggi</li>
                  <li>Menjaga cita rasa autentik warisan keluarga</li>
                  <li>Memberikan pelayanan terbaik kepada pelanggan</li>
                  <li>Berinovasi dalam menciptakan varian lumpia modern</li>
                </ul>
              </div>

              <div style={{ flex: '1 1 300px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                <div style={{ backgroundColor: '#e67e22', color: '#fff', padding: '30px 20px', borderRadius: '15px', textAlign: 'center' }}>
                  <h1 style={{ margin: '0', fontSize: '32px' }}>30+</h1>
                  <p style={{ margin: '5px 0 0 0', fontSize: '14px' }}>Tahun Pengalaman</p>
                </div>
                <div style={{ backgroundColor: '#e67e22', color: '#fff', padding: '30px 20px', borderRadius: '15px', textAlign: 'center' }}>
                  <h1 style={{ margin: '0', fontSize: '32px' }}>10K+</h1>
                  <p style={{ margin: '5px 0 0 0', fontSize: '14px' }}>Pelanggan Puas</p>
                </div>
                <div style={{ backgroundColor: '#e67e22', color: '#fff', padding: '30px 20px', borderRadius: '15px', textAlign: 'center' }}>
                  <h1 style={{ margin: '0', fontSize: '32px' }}>6+</h1>
                  <p style={{ margin: '5px 0 0 0', fontSize: '14px' }}>Varian Rasa</p>
                </div>
                <div style={{ backgroundColor: '#e67e22', color: '#fff', padding: '30px 20px', borderRadius: '15px', textAlign: 'center' }}>
                  <h1 style={{ margin: '0', fontSize: '32px' }}>100%</h1>
                  <p style={{ margin: '5px 0 0 0', fontSize: '14px' }}>Bahan Segar</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* --- HALAMAN KONTAK --- */}
        {activePage === 'kontak' && (
          <div>
            <h1 style={{ textAlign: 'center', color: '#2c3e50' }}>Hubungi Kami</h1>
            <p style={{ textAlign: 'center', color: '#7f8c8d', marginBottom: '40px' }}>Kami siap melayani pesanan dan pertanyaan Anda</p>
            
            <div className="contact-flex" style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
              <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
                  <h4 style={{ margin: '0 0 5px 0' }}>📍 Alamat</h4>
                  <p style={{ margin: 0, color: '#555', fontSize: '14px' }}>Jl. teluk bayur No. 142, malang, Jawa Timur</p>
                </div>
                <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
                  <h4 style={{ margin: '0 0 5px 0' }}>📞 Telepon</h4>
                  <p style={{ margin: 0, color: '#555', fontSize: '14px' }}>0857-8451-5455</p>
                </div>
                <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
                  <h4 style={{ margin: '0 0 5px 0' }}>💬 WhatsApp</h4>
                  <p style={{ margin: 0, color: '#555', fontSize: '14px' }}>0857-8451-5455</p>
                </div>
              </div>

              <div style={{ flex: '1 1 400px', backgroundColor: '#fff', padding: '25px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
                <h3 style={{ marginTop: 0, color: '#e67e22' }}>Kirim Pesan</h3>
                <div style={{ marginBottom: '15px' }}>
                  <input type="text" placeholder="Nama Lengkap" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ccc' }} />
                </div>
                <div style={{ marginBottom: '15px' }}>
                  <textarea placeholder="Pesan Anda" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ccc', minHeight: '100px' }}></textarea>
                </div>
                <button style={{ width: '100%', padding: '12px', backgroundColor: '#2ecc71', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>Kirim via WhatsApp</button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* --- FOOTER --- */}
      <footer style={{ backgroundColor: '#2c1a12', color: '#fff', padding: '40px 20px', marginTop: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '20px', maxWidth: '1000px', margin: '0 auto' }}>
          <div>
            <h3 style={{ color: '#e67e22' }}>🥟 Lumpia-nagih</h3>
            <p style={{ color: '#bdc3c7', maxWidth: '250px' }}>Lumpia lezat dengan resep turun temurun sejak 2025.</p>
          </div>
          <div>
            <h3 style={{ color: '#e67e22' }}>Kontak</h3>
            <p>📍 Jl. teluk bayur No. 142, malang</p>
            <p>📞 0857-8451-5455</p>
          </div>
          <div>
            <h3 style={{ color: '#e67e22', marginBottom: '15px' }}>Ikuti Kami</h3>
            <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
              
              {/* Link Instagram */}
              <a 
                href="https://instagram.com/lumpia_nagih12" 
                target="_blank" 
                rel="noopener noreferrer"
                style={{ color: '#fff', textDecoration: 'none' }}
              >
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>

              {/* Link WhatsApp */}
              <a 
                href="https://wa.me/6285784515455" 
                target="_blank" 
                rel="noopener noreferrer"
                style={{ color: '#fff', textDecoration: 'none' }}
              >
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                </svg>
              </a>

            </div>
          </div>
        </div>
        <div style={{ textAlign: 'center', marginTop: '30px', borderTop: '1px solid #4a2e22', paddingTop: '20px', color: '#7f8c8d', fontSize: '14px' }}>
          © 2026 LumpiaKu. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default Customer;