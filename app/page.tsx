'use client';

import React, { useState, useEffect } from 'react';
import ProductGrid from './components/ProductGrid';
import Sidebar from './components/Sidebar';
import { fetchProducts } from './lib/api';
import Footer from './components/Footer';
import Header from './components/Header'

export default function HomePageWrapper() {
  const [products, setProducts] = useState<any[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [priceRanges, setPriceRanges] = useState<number[]>([]);
  const [sortBy, setSortBy] = useState('featured');
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 12;

  const [sidebarOpen, setSidebarOpen] = useState(true);

  const priceRangeValues = [
    { min: 0, max: 25 },
    { min: 25, max: 50 },
    { min: 50, max: 100 },
    { min: 100, max: Infinity },
  ];

  useEffect(() => {
    fetchProducts().then((data) => {
      setProducts(data);
      setFilteredProducts(data);
    });
  }, []);

  
  useEffect(() => {
    let tempProducts = products;

    if (categories.length > 0) {
      tempProducts = tempProducts.filter((product) => categories.includes(product.category));
    }

    if (priceRanges.length > 0) {
      tempProducts = tempProducts.filter((product) =>
        priceRanges.some((index) =>
          product.price >= priceRangeValues[index].min && product.price < priceRangeValues[index].max
        )
      );
    }

    switch (sortBy) {
      case 'price-low':
        tempProducts = [...tempProducts].sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        tempProducts = [...tempProducts].sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        tempProducts = [...tempProducts].sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
        break;
      default:
        break;
    }

    setFilteredProducts(tempProducts);
    setCurrentPage(1);
  }, [categories, priceRanges, sortBy, products]);

  const paginatedProducts = filteredProducts.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  const handleCategoryChange = (selectedCategories: string[]) => {
    setCategories(selectedCategories);
  };

  const handlePriceRangeChange = (selectedPriceRanges: number[]) => {
    setPriceRanges(selectedPriceRanges);
  };

  const handleSortChange = (sort: string) => {
    setSortBy(sort);
  };

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
  };

  const toggleSidebar = () => setSidebarOpen(open => !open);

  return (
    <div className="page-container">
      <Header/>
      <section className="plp-section">
        <section className="hero-section">
          <h1 className="hero-title">DISCOVER OUR PRODUCTS</h1>
          <p className="hero-subtitle">
            Lorem ipsum dolor sit amet consectetur. Amet est posuere rhoncus scelerisque. 
            Dolor integer scelerisque nibh amet mi ut elementum dolor.
          </p>
        </section>

        <button className="sidebar-toggle-btn" onClick={toggleSidebar}>
          {sidebarOpen ? 'Hide Filters' : 'Show Filters'}
        </button>

        <div className={`plp-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`} style={{gap: '2rem'}}>
          {sidebarOpen && (
            <Sidebar 
              selectedCategories={categories}
              onCategoryChange={handleCategoryChange}
              selectedPriceRanges={priceRanges}
              onPriceRangeChange={handlePriceRangeChange}
              sortBy={sortBy}
              onSortChange={handleSortChange}
            />
          )}
          <ProductGrid
            initialProducts={paginatedProducts}
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>

        {/* JSON-LD structured data for SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'ItemList',
              itemListElement: paginatedProducts.map((product, index) => ({
                '@type': 'ListItem',
                position: index + 1 + (currentPage - 1) * itemsPerPage,
                url: `https://your-live-site-url.com/products/${product.id}`,
                name: product.title,
                image: product.image,
                description: product.description || '',
                offers: {
                  '@type': 'Offer',
                  priceCurrency: 'USD',
                  price: product.price.toFixed(2),
                  availability: 'https://schema.org/InStock',
                },
              })),
            }),
          }}
        />
      </section>

      <Footer />
    </div>
  );
}
