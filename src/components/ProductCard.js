import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import './ProductCard.css';

// Bersihkan string dari tag HTML/JSX nyasar
const toPlainText = (val) => {
  if (val == null) return '';
  const str = typeof val === 'string' ? val : String(val);
  return str.replace(/<[^>]*>/g, '').trim();
};

function ProductCard({ product }) {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleOrder = () => {
    // Ambil hanya STRING murni
    const name        = toPlainText(product.name);
    const description = toPlainText(product.description);
    const price       = toPlainText(formatPrice(product.price));

    // Pesan hanya berisi string biasa (bukan JSX/HTML)
    const message = [
      'Halo, saya ingin memesan:',
      '',
      `Produk : ${name}`,
      description ? `Detail : ${description}` : null,
      `Harga  : ${price}`,
    ]
      .filter(Boolean)
      .join('\n');

    const url = `https://wa.me/6285784515455?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="product-card">
      <div className="product-image-wrapper">
        <img src={product.image} alt={product.name} className="product-image" />
        <span className="product-category">{product.category}</span>
      </div>
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-footer">
          <span className="product-price">{formatPrice(product.price)}</span>
          <button className="btn-order" onClick={handleOrder} type="button">
            <FaWhatsapp /> Pesan
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;