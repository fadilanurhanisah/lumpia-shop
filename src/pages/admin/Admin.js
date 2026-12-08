import React, { useState } from 'react';

function Admin() {
  // 1. Data Produk Lumpia Nagih
  const [produk, setProduk] = useState([
    { id: 1, nama: "Lumpia Nagih Original", harga: 25000, stok: 50 },
    { id: 2, nama: "Lumpia Nagih Spesial Udang", harga: 35000, stok: 30 },
    { id: 3, nama: "Lumpia Nagih Pedas", harga: 28000, stok: 40 },
  ]);

  // 2. Data Pesanan Masuk (Dummy)
  const [pesanan, setPesanan] = useState([
    { id: "INV-001", pembeli: "Budi", total: 50000, status: "Pending" },
    { id: "INV-002", pembeli: "Siti", total: 105000, status: "Selesai" },
  ]);

  // State untuk form tambah/edit
  const [nama, setNama] = useState("");
  const [harga, setHarga] = useState("");
  const [stok, setStok] = useState("");
  const [editId, setEditId] = useState(null); // null = mode tambah, ada ID = mode edit

  // --- FUNGSI PRODUK ---
  const resetForm = () => {
    setEditId(null);
    setNama("");
    setHarga("");
    setStok("");
  };

  const simpanProduk = (e) => {
    e.preventDefault(); // Mencegah halaman reload

    const hargaNum = Number(harga);
    const stokNum = Number(stok);

    // Validasi angka
    if (isNaN(hargaNum) || isNaN(stokNum) || hargaNum <= 0 || stokNum < 0) {
      alert("Harga dan stok harus berupa angka yang valid!");
      return;
    }

    if (editId) {
      // Mode EDIT: Update produk yang ada
      setProduk(
        produk.map((p) =>
          p.id === editId
            ? { ...p, nama, harga: hargaNum, stok: stokNum }
            : p
        )
      );
      setEditId(null);
      alert("Produk berhasil di-update!");
    } else {
      // Mode TAMBAH: Buat produk baru
      const produkBaru = {
        id: Date.now(),
        nama,
        harga: hargaNum,
        stok: stokNum,
      };
      setProduk([...produk, produkBaru]);
      alert("Produk baru berhasil ditambahkan!");
    }

    resetForm();
  };

  const klikEdit = (p) => {
    setNama(p.nama);
    setHarga(String(p.harga)); // ubah ke string agar cocok dengan input
    setStok(String(p.stok));   // ubah ke string agar cocok dengan input
    setEditId(p.id);           // set ID yang mau diedit
  };

  const hapusProduk = (id) => {
    if (window.confirm("Yakin mau hapus produk ini?")) {
      setProduk(produk.filter((p) => p.id !== id));
    }
  };

  // --- FUNGSI PESANAN ---
  const ubahStatus = (id) => {
    setPesanan(
      pesanan.map((p) => {
        if (p.id === id) {
          return {
            ...p,
            status: p.status === "Pending" ? "Selesai" : "Pending",
          };
        }
        return p;
      })
    );
  };

  // --- TAMPILAN (STYLING SEDERHANA) ---
  const styleHalaman = {
    padding: "30px",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#fdf8f5",
    minHeight: "100vh",
  };
  const styleCard = {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
    marginBottom: "30px",
  };
  const styleTabel = {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "10px",
  };
  const styleTh = {
    backgroundColor: "#d32f2f",
    color: "white",
    padding: "12px",
    textAlign: "left",
  };
  const styleTd = { padding: "12px", borderBottom: "1px solid #ddd" };
  const styleInput = {
    padding: "8px",
    marginRight: "10px",
    border: "1px solid #ccc",
    borderRadius: "4px",
  };

  return (
    <div style={styleHalaman}>
      <h1 style={{ color: "#d32f2f" }}>Dashboard Admin - Lumpia Nagih</h1>
      <p>Selamat datang, Admin! Kelola toko lumpia Anda di sini.</p>

      {/* ================= BAGIAN 1: FORM & TABEL PRODUK ================= */}
      <div style={styleCard}>
        <h2>Kelola Produk</h2>

        {/* Form Tambah / Edit */}
        <form
          onSubmit={simpanProduk}
          style={{
            marginBottom: "20px",
            padding: "15px",
            backgroundColor: "#f0f0f0",
            borderRadius: "5px",
          }}
        >
          <h4>{editId ? "Edit Produk" : "Tambah Produk Baru"}</h4>
          <input
            type="text"
            placeholder="Nama Produk"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            required
            style={styleInput}
          />
          <input
            type="number"
            placeholder="Harga (Angka)"
            value={harga}
            onChange={(e) => setHarga(e.target.value)}
            required
            style={styleInput}
          />
          <input
            type="number"
            placeholder="Stok"
            value={stok}
            onChange={(e) => setStok(e.target.value)}
            required
            style={styleInput}
          />

          <button
            type="submit"
            style={{
              padding: "9px 15px",
              backgroundColor: editId ? "#ff9800" : "#4caf50",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            {editId ? "Simpan Perubahan" : "Tambah Produk"}
          </button>

          {editId && (
            <button
              type="button"
              onClick={resetForm}
              style={{
                marginLeft: "10px",
                padding: "9px 15px",
                backgroundColor: "#9e9e9e",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Batal Edit
            </button>
          )}
        </form>

        {/* Tabel Produk */}
        <table style={styleTabel}>
          <thead>
            <tr>
              <th style={styleTh}>No</th>
              <th style={styleTh}>Nama Produk</th>
              <th style={styleTh}>Harga</th>
              <th style={styleTh}>Stok</th>
              <th style={styleTh}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {produk.map((p, index) => (
              <tr key={p.id}>
                <td style={styleTd}>{index + 1}</td>
                <td style={styleTd}>{p.nama}</td>
                <td style={styleTd}>
                  Rp {p.harga.toLocaleString("id-ID")}
                </td>
                <td style={styleTd}>{p.stok} pcs</td>
                <td style={styleTd}>
                  <button
                    onClick={() => klikEdit(p)}
                    style={{
                      backgroundColor: "#ff9800",
                      color: "white",
                      border: "none",
                      padding: "6px 10px",
                      borderRadius: "3px",
                      marginRight: "5px",
                      cursor: "pointer",
                    }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => hapusProduk(p.id)}
                    style={{
                      backgroundColor: "#d32f2f",
                      color: "white",
                      border: "none",
                      padding: "6px 10px",
                      borderRadius: "3px",
                      cursor: "pointer",
                    }}
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ================= BAGIAN 2: DAFTAR PESANAN ================= */}
      <div style={styleCard}>
        <h2>Daftar Pesanan Masuk</h2>
        <table style={styleTabel}>
          <thead>
            <tr>
              <th style={styleTh}>ID Pesanan</th>
              <th style={styleTh}>Pembeli</th>
              <th style={styleTh}>Total Belanja</th>
              <th style={styleTh}>Status</th>
              <th style={styleTh}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {pesanan.map((p) => (
              <tr key={p.id}>
                <td style={styleTd}>{p.id}</td>
                <td style={styleTd}>{p.pembeli}</td>
                <td style={styleTd}>
                  Rp {p.total.toLocaleString("id-ID")}
                </td>
                <td style={styleTd}>
                  <span
                    style={{
                      padding: "5px 10px",
                      borderRadius: "15px",
                      fontSize: "12px",
                      color: "white",
                      backgroundColor:
                        p.status === "Pending" ? "#f44336" : "#4caf50",
                    }}
                  >
                    {p.status}
                  </span>
                </td>
                <td style={styleTd}>
                  <button
                    onClick={() => ubahStatus(p.id)}
                    style={{
                      padding: "6px 10px",
                      backgroundColor: "#2196f3",
                      color: "white",
                      border: "none",
                      borderRadius: "3px",
                      cursor: "pointer",
                    }}
                  >
                    Tandai {p.status === "Pending" ? "Selesai" : "Pending"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Admin;