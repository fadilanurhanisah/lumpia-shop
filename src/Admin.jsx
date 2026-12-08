import React, { useState, useEffect } from 'react';

function Admin({ user, onLogout }) {
  const [pesanan, setPesanan] = useState([]);

  // Ambil data pesanan dari localStorage
  useEffect(() => {
    const dataPesanan = JSON.parse(localStorage.getItem('lumpiaku_pesanan') || '[]');
    // Urutkan dari yang terbaru
    setPesanan(dataPesanan.reverse());
  }, []);

  const rupiah = (angka) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);

  const totalPendapatan = pesanan.reduce((total, order) => total + order.total, 0);

  return (
    <div style={{ fontFamily: 'Poppins, sans-serif', backgroundColor: '#f4f6f8', minHeight: '100vh' }}>
      {/* Navbar Admin */}
      <div style={{ backgroundColor: '#2c3e50', color: '#fff', padding: '15px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ margin: 0 }}>🥟 LumpiaKu - Dashboard Admin</h2>
        <div>
          <span style={{ marginRight: '20px' }}>Login sebagai: <b>{user.nama}</b></span>
          <button onClick={onLogout} style={{ padding: '8px 15px', backgroundColor: '#e74c3c', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Logout</button>
        </div>
      </div>

      <div style={{ padding: '30px' }}>
        {/* Statistik Singkat */}
        <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
          <div style={{ flex: 1, backgroundColor: '#fff', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', borderLeft: '5px solid #d35400' }}>
            <h3 style={{ margin: '0 0 10px 0', color: '#7f8c8d', fontSize: '14px', textTransform: 'uppercase' }}>Total Pendapatan</h3>
            <p style={{ margin: 0, fontSize: '24px', fontWeight: 'bold', color: '#2c3e50' }}>{rupiah(totalPendapatan)}</p>
          </div>
          <div style={{ flex: 1, backgroundColor: '#fff', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', borderLeft: '5px solid #27ae60' }}>
            <h3 style={{ margin: '0 0 10px 0', color: '#7f8c8d', fontSize: '14px', textTransform: 'uppercase' }}>Total Pesanan</h3>
            <p style={{ margin: 0, fontSize: '24px', fontWeight: 'bold', color: '#2c3e50' }}>{pesanan.length} Pesanan</p>
          </div>
        </div>

        {/* Tabel Pesanan */}
        <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
          <h3 style={{ marginTop: 0, color: '#2c3e50' }}>Daftar Pesanan Masuk</h3>
          
          {pesanan.length === 0 ? (
            <p style={{ color: '#888', fontStyle: 'italic' }}>Belum ada pesanan yang masuk.</p>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
                <thead>
                  <tr style={{ backgroundColor: '#f8f9fa', textAlign: 'left' }}>
                    <th style={{ padding: '12px', borderBottom: '2px solid #eee' }}>ID Pesanan / Tanggal</th>
                    <th style={{ padding: '12px', borderBottom: '2px solid #eee' }}>Customer</th>
                    <th style={{ padding: '12px', borderBottom: '2px solid #eee' }}>Pesanan</th>
                    <th style={{ padding: '12px', borderBottom: '2px solid #eee' }}>Total</th>
                    <th style={{ padding: '12px', borderBottom: '2px solid #eee' }}>Metode Pembayaran</th>
                    <th style={{ padding: '12px', borderBottom: '2px solid #eee' }}>Alamat</th>
                    <th style={{ padding: '12px', borderBottom: '2px solid #eee' }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {pesanan.map((order) => (
                    <tr key={order.id} style={{ borderBottom: '1px solid #eee' }}>
                      <td style={{ padding: '12px' }}>
                        <b>{order.id}</b><br/>
                        <span style={{ fontSize: '12px', color: '#888' }}>{order.tanggal}</span>
                      </td>
                      <td style={{ padding: '12px' }}>
                        {order.customer}<br/>
                        <span style={{ fontSize: '12px', color: '#888' }}>{order.email}</span>
                      </td>
                      <td style={{ padding: '12px' }}>
                        <ul style={{ margin: 0, paddingLeft: '15px' }}>
                          {order.items.map((item, i) => (
                            <li key={i}>{item.nama} (1x)</li>
                          ))}
                        </ul>
                      </td>
                      <td style={{ padding: '12px', fontWeight: 'bold', color: '#d35400' }}>{rupiah(order.total)}</td>
                      <td style={{ padding: '12px' }}>
                        <span style={{ backgroundColor: '#e8f4f8', color: '#2980b9', padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 'bold' }}>
                          {order.metodePembayaran}
                        </span>
                      </td>
                      <td style={{ padding: '12px', fontSize: '13px', maxWidth: '150px' }}>{order.alamat}</td>
                      <td style={{ padding: '12px' }}>
                        <span style={{ backgroundColor: '#fff3cd', color: '#856404', padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 'bold' }}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Admin;