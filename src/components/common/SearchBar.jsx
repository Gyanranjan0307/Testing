// src/components/Header/SearchBar.jsx
import React from 'react';
import './SearchBar.css';

const SearchBar = ({ placeholder }) => {
  return (
    <div className="searchbar">
      <div className="searchbar-icon-wrap">
        <i className="fas fa-search searchbar-icon"></i>
      </div>
      <input
        type="text"
        placeholder={placeholder}
        className="searchbar-input"
      />
    </div>
  );
};

export default SearchBar;