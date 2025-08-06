import React from 'react';
import SearchBar from './SearchBar';
import UserProfile from './UserProfile';

const Header = () => {
  return (
    <header className="h-16 w-full flex items-center justify-between bg-white border-b px-6 shadow z-50">
      {/* Left: Search */}
      <div className="flex items-center gap-3">
        <img src="https://imgs.search.brave.com/TwLG-g8rPR8J_nesPVLNhOEYuxVCkz7wS-tC5h853G8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzAzLzM0LzMxLzQ5/LzM2MF9GXzMzNDMx/NDkxMF81S2dFMGg4/OGRlN1lzVFZlWXJu/bDFzaFV1eWNtdGdi/cC5qcGc" alt="Logo" className="h-8 w-8" />
        <SearchBar placeholder="Search..." />
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-3">
        <button className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700">
          + Create
        </button>
        <button className="border border-blue-600 text-blue-600 px-3 py-1 rounded text-sm hover:bg-blue-50">
          Filter
        </button>
        <UserProfile />
      </div>
    </header>
  );
};

export default Header;
