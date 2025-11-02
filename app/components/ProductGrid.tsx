'use client';

import React from 'react';
import ProductCard from './ProductCard';
import '../styles/product-grid.css';

interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
}

interface ProductGridProps {
  initialProducts: Product[];
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function ProductGrid({ initialProducts, currentPage, totalPages, onPageChange }: ProductGridProps) {
  return (
    <section className="product-grid">
      <div className="products-list">
        {initialProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="pagination">
        <button onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1}>
          Previous
        </button>

        {[...Array(totalPages)].map((_, i) => {
          const page = i + 1;
          return (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={page === currentPage ? 'active' : ''}
            >
              {page}
            </button>
          );
        })}

        <button onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages}>
          Next
        </button>
      </div>
    </section>
  );
}
