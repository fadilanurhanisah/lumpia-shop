import React, { useState } from 'react';

function Customer({ user, onLogout }) {
  const [activePage, setActivePage] = useState('home');
  
  // State untuk Keranjang & Checkout
  const [cart, setCart] = useState([]);
  const [metodePembayaran, setMetodePembayaran] = useState('Transfer Bank');
  const [alamat, setAlamat] = useState('');
  const [showCheckout, setShowCheckout] = useState(false);

  // Data Produk dengan Gambar Asli
    const menuLumpia = [
    { 
      id: 1, 
      nama: 'Lumpia Rebung Ayam 19k/5pcs', 
      harga: 19000, 
      deskripsi: 'Lumpia khas Semarang isi rebung dan ayam. Porsi pas untuk camilan.', 
      img: '/rebung_ayam.jpeg' // Diambil dari public/rebung_ayam.jpg
    },
    { 
      id: 2, 
      nama: 'Lumpia Rebung Ayam 35k/10pcs', 
      harga: 35000, 
      deskripsi: 'Paket hemat Lumpia Rebung Ayam. Banyak, cukup buat makan bareng keluarga.', 
      img: '/lumpia.jpeg' // Diambil dari public/lumpia.jpg
    },
    { 
      id: 3, 
      nama: 'Lumpia Rebung Ayam 58k/20pcs', 
      harga: 58000, 
      deskripsi: 'Paket paling hemat. Banyak, murah, dan bikin kenyang.', 
      img: '/rebung.jpeg' // Diambil dari public/rebung.jpg
    },
    { 
      id: 4, 
      nama: 'Lumpia Frozen Pack', 
      harga: 20000, 
      deskripsi: 'Lumpia mentah siap goreng. Praktis disimpan di kulkas, tahan lama.', 
      img: '/frozen.jpeg' // Diambil dari public/frozen.jpg
    },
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

    const pesananLama = JSON.parse(localStorage.getItem('lumpiaku_pesanan') || '[]');
    const pesananBaru = {
      id: 'INV-' + Date.now(),
      customer: user.nama,
      email: user.email,
      items: cart,
      total: totalHarga,
      metodePembayaran,
      alamat,
      status: 'Menunggu Konfirmasi',
      tanggal: new Date().toLocaleString('id-ID')
    };

    pesananLama.push(pesananBaru);
    localStorage.setItem('lumpiaku_pesanan', JSON.stringify(pesananLama));

    alert('Pesanan berhasil dibuat! Silakan tunggu konfirmasi admin.');
    setCart([]);
    setAlamat('');
    setShowCheckout(false);
    setActivePage('home');
  };

  const rupiah = (angka) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);

  // Komponen Navigasi
  const renderNavbar = () => (
    <nav style={{ backgroundColor: '#e67e22', padding: '15px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#fff' }}>
      <h2 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '10px' }}>
        <span>🥟</span> Lumpia_nagih
      </h2>
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center', fontWeight: 'bold' }}>
        <span onClick={() => setActivePage('home')} style={{ cursor: 'pointer' }}>Home</span>
        <span onClick={() => setActivePage('produk')} style={{ cursor: 'pointer' }}>Produk</span>
        <span onClick={() => setActivePage('tentang')} style={{ cursor: 'pointer' }}>Tentang</span>
        <span onClick={() => setActivePage('kontak')} style={{ cursor: 'pointer' }}>Kontak</span>
        
        {/* Tombol Keranjang & Logout */}
        <div style={{ marginLeft: '20px', display: 'flex', gap: '10px' }}>
          <button onClick={() => { setActivePage('produk'); setShowCheckout(true); }} style={{ padding: '8px 15px', backgroundColor: '#fff', color: '#e67e22', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>
            🛒 Keranjang ({cart.length})
          </button>
          <button onClick={onLogout} style={{ padding: '8px 15px', backgroundColor: '#d35400', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>Logout</button>
        </div>
      </div>
    </nav>
  );

  // Komponen Footer
  const renderFooter = () => (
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
          <h3 style={{ color: '#e67e22' }}>Ikuti Kami</h3>
          <p style={{ fontSize: '20px' }}>📷 💬</p>
        </div>
      </div>
      <div style={{ textAlign: 'center', marginTop: '30px', borderTop: '1px solid #4a2e22', paddingTop: '20px', color: '#7f8c8d', fontSize: '14px' }}>
        © 2025 LumpiaKu. All rights reserved.
      </div>
    </footer>
  );

  return (
    <div style={{ fontFamily: 'Poppins, sans-serif', backgroundColor: '#fcf5eb', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {renderNavbar()}

      <div style={{ flex: 1 }}>
        {/* --- HALAMAN HOME --- */}
        {activePage === 'home' && (
          <div style={{ padding: '40px 20px', maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
            <div style={{ backgroundColor: '#e67e22', color: '#fff', padding: '60px 20px', borderRadius: '20px', marginBottom: '40px' }}>
              <h1 style={{ fontSize: '36px', marginBottom: '10px' }}>Lumpia Lezat, Cita Rasa Autentik</h1>
              <p style={{ fontSize: '18px', marginBottom: '30px' }}>Nikmati lumpia khas malang dengan resep turun temurun. Dibuat fresh setiap hari dengan bahan pilihan!</p>
              <button onClick={() => setActivePage('produk')} style={{ padding: '12px 30px', fontSize: '16px', backgroundColor: '#fff', color: '#e67e22', border: 'none', borderRadius: '30px', cursor: 'pointer', fontWeight: 'bold' }}>Lihat Menu</button>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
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

        {/* --- HALAMAN PRODUK & CHECKOUT --- */}
        {activePage === 'produk' && (
          <div style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
              
              {/* List Produk */}
              <div style={{ flex: '1 1 600px' }}>
                <h1 style={{ textAlign: 'center', color: '#2c3e50' }}>Menu Lumpia Kami</h1>
                <p style={{ textAlign: 'center', color: '#7f8c8d', marginBottom: '30px' }}>Pilih lumpia favoritmu dan pesan sekarang!</p>
                
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
                  {menuLumpia.map(item => (
                    <div key={item.id} style={{ backgroundColor: '#fff', borderRadius: '15px', overflow: 'hidden', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
                      <img src={item.img} alt={item.nama} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                      <div style={{ padding: '20px' }}>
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

              {/* Keranjang Belanja (Tampil jika ada item atau tombol checkout diklik) */}
              {(cart.length > 0 || showCheckout) && (
                <div style={{ flex: '1 1 300px', backgroundColor: '#fff', padding: '20px', borderRadius: '15px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', height: 'fit-content', position: 'sticky', top: '20px' }}>
                  <h3 style={{ marginTop: 0, color: '#2c3e50' }}>Keranjang Belanja</h3>
                  {cart.length === 0 ? (
                    <p style={{ color: '#888', fontStyle: 'italic' }}>Belum ada item di keranjang.</p>
                  ) : (
                    <div>
                      {cart.map((item, index) => (
                        <div key={index} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #eee', padding: '10px 0' }}>
                          <span style={{ fontSize: '14px' }}>{item.nama}</span>
                          <div>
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
          </div>
        )}

        {/* --- HALAMAN TENTANG KAMI --- */}
        {activePage === 'tentang' && (
          <div style={{ padding: '40px 20px', maxWidth: '1000px', margin: '0 auto' }}>
            <h1 style={{ textAlign: 'center', color: '#2c3e50', marginBottom: '40px' }}>Tentang Kami</h1>
            
            <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', alignItems: 'center' }}>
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

              {/* Kotak Statistik */}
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
          <div style={{ padding: '40px 20px', maxWidth: '900px', margin: '0 auto' }}>
            <h1 style={{ textAlign: 'center', color: '#2c3e50' }}>Hubungi Kami</h1>
            <p style={{ textAlign: 'center', color: '#7f8c8d', marginBottom: '40px' }}>Kami siap melayani pesanan dan pertanyaan Anda</p>
            
            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
              {/* Info Kontak */}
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

              {/* Form Kirim Pesan */}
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

      {renderFooter()}
    </div>
  );
}

export default Customer;