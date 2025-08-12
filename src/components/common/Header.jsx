import React, { useState } from 'react'
import { FiSearch, FiUser, FiBell, FiMail, FiChevronDown, FiMenu } from 'react-icons/fi'
import logo from '../../assets/logo.png'
import './Header.css'

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <header className="app-header">
      {/* Logo and Search Section */}
      <div className="header-left">
        {/* Logo */}
        <div className="logo-box">
          <img src={logo} alt="PCIS Crawford Logo" className="w-full h-full object-contain" />
        </div>
        
        {/* Search Bar - Hidden on mobile, visible on tablet and up */}
        <div className="search-container">
          <div className="search-inner">
            <FiSearch className="search-icon" />
            <input
              type="text"
              placeholder="Type to search..."
              className="search-input"
            />
          </div>
        </div>
      </div>

      {/* Mobile Menu Button */}
      <div className="mobile-menu">
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="mobile-menu-btn"
        >
          <FiMenu size={20} className="mobile-menu-icon" />
        </button>
      </div>

      {/* Actions and User Section */}
      <div className="actions">
        {/* Notification Bell */}
        <div className="action-circle">
          <FiBell size={16} className="action-icon" title="Notifications" />
        </div>

        {/* Mail with notification dot */}
        <div className="action-circle">
          <FiMail size={16} className="action-icon" title="Messages" />
          <div className="mail-dot"></div>
        </div>

        {/* User Profile */}
        <div className="user-card">
          <div className="user-avatar">
            <FiUser size={14} className="text-gray-600" />
          </div>
          <div className="flex flex-col items-start gap-0.5 flex-1 min-w-0">
            <span className="user-name">Sandeep Kumar Patwa</span>
            <span className="user-role">User</span>
          </div>
          <FiChevronDown size={16} className="user-chevron group-hover:rotate-180" />
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="mobile-overlay" onClick={() => setIsMobileMenuOpen(false)}>
          <div className="mobile-card" onClick={(e) => e.stopPropagation()}>
            {/* Mobile Search */}
            <div className="mb-4">
              <div className="mobile-search-inner">
                <FiSearch className="mobile-search-icon" />
                <input
                  type="text"
                  placeholder="Type to search..."
                  className="mobile-search-input"
                />
              </div>
            </div>

            {/* Mobile Actions */}
            <div className="space-y-2">
              <div className="mobile-action">
                <FiBell size={18} className="text-gray-500" />
                <span className="mobile-action-text">Notifications</span>
              </div>
              <div className="mobile-action">
                <FiMail size={18} className="text-gray-500" />
                <span className="mobile-action-text">Messages</span>
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
              </div>
              <div className="mobile-action">
                <div className="w-8 h-8 bg-[rgba(209,213,219,1)] rounded-full flex items-center justify-center">
                  <FiUser size={14} className="text-gray-600" />
                </div>
                <div className="flex flex-col">
                  <span className="mobile-user-name">Sandeep Kumar Patwa</span>
                  <span className="mobile-user-role">User</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

export default Header;