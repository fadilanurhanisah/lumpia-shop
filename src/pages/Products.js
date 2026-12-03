import React from 'react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import './Products.css';

function Products() {
  return (
    <div className="products-page">
      <h1>Menu Lumpia Kami</h1>
      <p className="subtitle">Pilih lumpia favoritmu dan pesan langsung via WhatsApp!</p>

      {/* Langsung tampilkan semua produk tanpa filter */}
      <div className="products-grid">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default Products;