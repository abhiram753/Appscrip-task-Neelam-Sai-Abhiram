'use client';

import React from 'react';
import '../styles/sidebar.css';

interface SidebarProps {
  selectedCategories: string[];
  onCategoryChange: (categories: string[]) => void;
  selectedPriceRanges: number[];
  onPriceRangeChange: (priceRanges: number[]) => void;
  sortBy: string;
  onSortChange: (sort: string) => void;
}

const categories = ['electronics', 'jewelery', "men's clothing", "women's clothing"];
const priceRanges = [
  { label: 'Under $25', index: 0 },
  { label: '$25 to $50', index: 1 },
  { label: '$50 to $100', index: 2 },
  { label: 'Above $100', index: 3 },
];

export default function Sidebar({
  selectedCategories,
  onCategoryChange,
  selectedPriceRanges,
  onPriceRangeChange,
  sortBy,
  onSortChange,
}: SidebarProps) {
  const toggleCategory = (category: string) => {
    if (selectedCategories.includes(category)) {
      onCategoryChange(selectedCategories.filter((c) => c !== category));
    } else {
      onCategoryChange([...selectedCategories, category]);
    }
  };

  const togglePriceRange = (index: number) => {
    if (selectedPriceRanges.includes(index)) {
      onPriceRangeChange(selectedPriceRanges.filter((i) => i !== index));
    } else {
      onPriceRangeChange([...selectedPriceRanges, index]);
    }
  };

  return (
    <aside className="sidebar">
      <h2>Filters</h2>

      <div className="filter-group">
        <h3>Category</h3>
        {categories.map((category) => (
          <label key={category} className="filter-label">
            <input
              type="checkbox"
              checked={selectedCategories.includes(category)}
              onChange={() => toggleCategory(category)}
            />
            {category}
          </label>
        ))}
      </div>

      <div className="filter-group">
        <h3>Price</h3>
        {priceRanges.map(({ label, index }) => (
          <label key={label} className="filter-label">
            <input
              type="checkbox"
              checked={selectedPriceRanges.includes(index)}
              onChange={() => togglePriceRange(index)}
            />
            {label}
          </label>
        ))}
      </div>

      <div className="filter-group">
        <h3>Sort By</h3>
        <select value={sortBy} onChange={(e) => onSortChange(e.target.value)}>
          <option value="featured">Featured</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Rating</option>
        </select>
      </div>
    </aside>
  );
}
