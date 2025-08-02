import React from 'react';
import { categories } from '../data/mockData';

const FilterButtons = ({ selectedCategory, onCategoryChange }) => {
  return (
    <div className="filter-buttons">
      {categories.map(category => (
        <button
          key={category}
          className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
          onClick={() => onCategoryChange(category)}
          aria-pressed={selectedCategory === category}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default FilterButtons;
