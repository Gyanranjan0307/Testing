// src/components/Header/UserProfile.jsx
import React from 'react';
import './UserProfile.css';

const UserProfile = () => {
  return (
    <div className="userprofile">
      <div className="userprofile-avatar">
        <span className="userprofile-initial">S</span>
      </div>
      <div className="userprofile-info">
        <div className="userprofile-name">Sandeep Kumar Patwa</div>
        <div className="userprofile-role">User</div>
      </div>
      <i className="fas fa-chevron-down userprofile-chevron"></i>
    </div>
  );
};

export default UserProfile;