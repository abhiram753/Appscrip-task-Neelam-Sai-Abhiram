'use client';

import React from 'react';
import '../styles/header.css';

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="logo"> 🛍️ SHOPPY</div>

        <nav className="nav-menu">
          <a href="#">Shop</a>
          <a href="#">Skills</a>
          <a href="#">Stories</a>
          <a href="#">About</a>
          <a href="#">Contact Us</a>
        </nav>

        <div className="header-icons">
          <button className="header-search" aria-label="Search">🔍</button>
          <button className="header-favorites" aria-label="Favorites">❤️</button>
          <button className="header-profile" aria-label="Profile">👤</button>
        </div>
      </div>
    </header>
  );
}
