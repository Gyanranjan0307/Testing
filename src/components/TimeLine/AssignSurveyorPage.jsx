import React from 'react';
import { FiX, FiSearch } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import './AssignSurveyorPage.css';

const surveyors = [
  {
    name: 'Esther Howard',
    role: 'Field',
    distance: '12 km',
    location: 'Durgapur, West Bengal',
    
    avatar: 'https://randomuser.me/api/portraits/women/65.jpg',
    phone: '95625 65822',
    email: 'estherhoward@example.com',
  },
  {
    name: 'Cameron Williamson',
    role: 'Field',
    distance: '12 km',
    location: 'Durgapur, West Bengal',
    // fee: '₹ 500',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    phone: '95625 65823',
    email: 'cameronwilliamson@example.com',
  },
  {
    name: 'Wade Warren',
    role: 'Field',
    distance: '45 km',
    location: 'Ranigunj, West Bengal',
    fee: '₹ 500',
    avatar: 'https://randomuser.me/api/portraits/men/33.jpg',
    phone: '95625 65824',
    email: 'wadewarren@example.com',
  },
  {
    name: 'Guy Hawkins',
    role: 'Field',
    distance: '75 km',
    location: 'Ranigunj, West Bengal',
    // fee: '₹ 500',
    avatar: 'https://randomuser.me/api/portraits/men/34.jpg',
    phone: '95625 65825',
    email: 'guyhawkins@example.com',
  },
  {
    name: 'Robert Fox',
    role: 'Field',
    distance: '75 km',
    location: 'Ranigunj, West Bengal',
    // fee: '₹ 500',
    avatar: 'https://randomuser.me/api/portraits/men/35.jpg',
    phone: '95625 65826',
    email: 'robertfox@example.com',
  },
  {
    name: 'Jacob Jones',
    role: 'Field',
    distance: '75 km',
    location: 'Ranigunj, West Bengal',
    // fee: '₹ 500',
    avatar: 'https://randomuser.me/api/portraits/men/36.jpg',
    phone: '95625 65827',
    email: 'jacobjones@example.com',
  },
  {
    name: 'Albert Flores',
    role: 'Field',
    distance: '75 km',
    location: 'Ranigunj, West Bengal',
    // fee: '₹ 500',
    avatar: 'https://randomuser.me/api/portraits/men/37.jpg',
    phone: '95625 65828',
    email: 'albertflores@example.com',
  },
];

const AssignSurveyorPage = ({ onSurveyorSelected }) => {
  const navigate = useNavigate();

  const handleAssign = (surveyor) => {
    if (onSurveyorSelected) {
      onSurveyorSelected(surveyor);
    }
  };

  const handleClose = () => {
    if (onSurveyorSelected) {
      // If called from parent component, just close without navigation
      onSurveyorSelected(null);
    } else {
      // If called as standalone page, navigate back
      navigate(-1);
    }
  };

  return (
    <div className="assign-surveyor-overlay">
      <div className="assign-surveyor-modal">
        {/* Header */}
        <div className="assign-surveyor-header">
          <h2 className="assign-surveyor-title">Assign a New Surveyor</h2>
          <button className="assign-surveyor-close-btn" onClick={handleClose}>
            <FiX />
          </button>
        </div>
        {/* Filters */}
        <div className="assign-surveyor-filters">
          <select className="assign-surveyor-select">
            <option>-Select Zone-</option>
          </select>
          <select className="assign-surveyor-select">
            <option>-Select City-</option>
          </select>
          <input type="date" className="assign-surveyor-date-input" value="2025-07-22" readOnly />
          <input type="time" className="assign-surveyor-time-input" value="17:30" readOnly />
          <div className="assign-surveyor-search-container">
            <div className="assign-surveyor-search-input-container">
              <input type="text" className="assign-surveyor-search-input" placeholder="Search" />
            </div>
            <button className="assign-surveyor-search-btn">
              <FiSearch />
            </button>
          </div>
        </div>
        {/* Surveyor List */}
        <div className="assign-surveyor-list">
          {surveyors.map((s, idx) => (
            <div key={idx} className="assign-surveyor-item">
              <img src={s.avatar} alt={s.name} className="assign-surveyor-avatar" />
              <div className="assign-surveyor-info">
                <div className="assign-surveyor-name-container">
                  <span className="assign-surveyor-name">{s.name}</span>
                  <span className="assign-surveyor-role">{s.role}</span>
                </div>
                <div className="assign-surveyor-distance-container">
                  <span className="assign-surveyor-distance">{s.distance}</span>
                </div>
                <div className="assign-surveyor-location-container">
                  <span className="assign-surveyor-location">{s.location}</span>
                </div>
                {/* <div className="flex flex-col mr-4 min-w-[80px]">
                  <span className="text-sm font-semibold text-gray-700 leading-tight">Fee: <span className="text-black">{s.fee}</span></span>
                </div> */}
              </div>
              <button 
                className="assign-surveyor-assign-btn"
                onClick={() => handleAssign(s)}
              >
                Assign
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AssignSurveyorPage; 