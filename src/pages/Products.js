import React, { useState } from 'react';
import './Products.css'; 

function Products() {
  // Simulasi data produk
  const [products] = useState([
    { id: 1, name: 'Lumpia Goreng', price: 25000 },
    { id: 2, name: 'Lumpia Mentah', price: 20000 }
  ]);

  // Fungsi saat tombol pesan diklik
  const handleOrder = (product) => {
    // 1. Ambil data pesanan lama dari localStorage (jika ada)
    const existingOrders = JSON.parse(localStorage.getItem('semuaPesanan')) || [];
    
    // 2. Buat data pesanan baru (simulasi nama pembeli dan qty)
    const newOrder = {
      id: Date.now(), // ID unik berdasarkan waktu
      customerName: prompt("Masukkan Nama Anda:"), // Simulasi input nama
      productName: product.name,
      price: product.price,
      quantity: 1, // Simulasi jumlah
      status: 'Pending',
      date: new Date().toLocaleString()
    };

    if(!newOrder.customerName) {
        alert("Nama harus diisi!");
        return;
    }

    // 3. Gabungkan pesanan baru dengan pesanan lama
    const updatedOrders = [...existingOrders, newOrder];
    
    // 4. Simpan kembali ke localStorage
    localStorage.setItem('semuaPesanan', JSON.stringify(updatedOrders));
    
    alert(`Pesanan ${product.name} berhasil dibuat!`);
  };

  return (
    <div className="products-container">
      <h1>Daftar Menu Lumpia</h1>
      <div className="product-list">
        {products.map((prod) => (
          <div key={prod.id} className="product-card">
            <h3>{prod.name}</h3>
            <p>Rp {prod.price.toLocaleString()}</p>
            <button onClick={() => handleOrder(prod)}>Pesan Sekarang</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;