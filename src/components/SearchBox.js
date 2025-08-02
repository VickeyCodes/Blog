import React from 'react';

const SearchBox = ({ searchTerm, onSearchChange }) => {
  const handleInputChange = (e) => {
    onSearchChange(e.target.value);
  };

  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Search posts by title or description..."
        value={searchTerm}
        onChange={handleInputChange}
        className="search-box"
        aria-label="Search blog posts"
      />
    </div>
  );
};

export default SearchBox;
