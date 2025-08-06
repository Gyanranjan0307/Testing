// src/components/Header/UserProfile.jsx
import React from 'react';

const UserProfile = () => {
  return (
    <div className="flex items-center space-x-2 cursor-pointer">
      <div className="w-8 h-8 bg-orange-400 rounded-full flex items-center justify-center">
        <span className="text-white text-sm font-medium">S</span>
      </div>
      <div className="hidden md:block">
        <div className="text-sm font-medium text-gray-900">Sandeep Kumar Patwa</div>
        <div className="text-xs text-gray-500">User</div>
      </div>
      <i className="fas fa-chevron-down text-gray-400 text-xs"></i>
    </div>
  );
};

export default UserProfile;