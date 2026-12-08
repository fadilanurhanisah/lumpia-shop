import React, { useState, useEffect } from 'react';
import './Admin.css'; // Pastikan Anda punya file CSS-nya

function Admin() {
  const [orders, setOrders] = useState([]);

    useEffect(() => {
    // Mengambil pesanan dari localStorage
    const dataPesanan = JSON.parse(localStorage.getItem('lumpiaku_pesanan') || '[]');
    // Urutkan dari yang terbaru (optional)
    setPesanan(dataPesanan.reverse());
  }, []);

  const loadOrders = () => {
    const data = JSON.parse(localStorage.getItem('semuaPesanan')) || [];
    // Urutkan dari yang terbaru
    setOrders(data.reverse()); 
  };

  // Fungsi untuk menghapus semua data (opsional, untuk testing)
  const clearData = () => {
    if(window.confirm("Yakin ingin menghapus semua data pesanan?")) {
        localStorage.removeItem('semuaPesanan');
        setOrders([]);
    }
  };

  return (
    <div className="admin-container" style={{ padding: '20px' }}>
      <h1>Dashboard Admin - Daftar Pesanan</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <button onClick={loadOrders} style={{ marginRight: '10px' }}>Refresh Data</button>
        <button onClick={clearData} style={{ backgroundColor: 'red', color: 'white' }}>Hapus Semua Data</button>
      </div>

      {orders.length === 0 ? (
        <p>Belum ada pesanan masuk.</p>
      ) : (
        <table border="1" cellPadding="10" cellSpacing="0" style={{ width: '100%', textAlign: 'left' }}>
          <thead style={{ backgroundColor: '#f0f0f0' }}>
            <tr>
              <th>No</th>
              <th>Waktu Pesan</th>
              <th>Nama Pembeli</th>
              <th>Produk</th>
              <th>Total Harga</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, index) => (
              <tr key={order.id}>
                <td>{index + 1}</td>
                <td>{order.date}</td>
                <td>{order.customerName}</td>
                <td>{order.productName}</td>
                <td>Rp {(order.price * order.quantity).toLocaleString()}</td>
                <td>
                  <span style={{ color: 'orange', fontWeight: 'bold' }}>
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Admin;