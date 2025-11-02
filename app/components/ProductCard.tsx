'use client';

import React, { useState } from 'react';

interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
}

export default function ProductCard({ product }: { product: Product }) {
  const [liked, setLiked] = useState(false);

  const handleLike = () => {
    setLiked((prev) => !prev);
  };

  const handleBuy = () => {
    alert(`Purchased "${product.title}" for $${product.price.toFixed(2)}!`);
  };

  return (
    <article className="product-card">
      <img src={product.image} alt={`Image of ${product.title}`} className="product-image" />
      <h3 className="product-title">{product.title}</h3>
      <p className="product-price">${product.price.toFixed(2)}</p>
      
      <div className="product-actions">
        <button
          aria-label={liked ? "Unlike" : "Like"}
          className={`like-btn${liked ? " liked" : ""}`}
          onClick={handleLike}
        >
          {liked ? "❤️" : "🤍"}
        </button>
        <button className="buy-btn" onClick={handleBuy}>
          Buy
        </button>
      </div>
    </article>
  );
}
