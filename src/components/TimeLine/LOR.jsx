import React from 'react';
import { FiX, FiSearch } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import './LOR.css';

const lorTemplates = [
  {
    name: 'AGS Fire Claims',
  },
  {
    name: 'AGS  Malicious Damage',
    updatedAt: '14-03-2018',
  },
  {
    name: 'ATM Damage Claims',
    updatedAt: '12-12-2017',
  },
  {
    name: 'Affinity Related',
    updatedAt: '12-12-2017',
  },
  {
    name: 'BTI Electrical Breakdown',
    updatedAt: '12-05-2017',
  },
  {
    name: 'CARGO-GENERIC-DOMESTIC',
    updatedAt: '14-07-2017',
  },
  {
    name: 'ENGG-CNP',
    updatedAt: '22-05-2017',
  },
];

const LORTemplateSelection = ({ onTemplateSelected }) => {
  const navigate = useNavigate();

  const handleSelect = (template) => {
    if (onTemplateSelected) {
      onTemplateSelected(template);
    }
  };

  const handleClose = () => {
    if (onTemplateSelected) {
      // If called from parent component, just close without navigation
      onTemplateSelected(null);
    } else {
      // If called as standalone page, navigate back
      navigate(-1);
    }
  };

  return (
    <div className="lor-main">
      <div className="lor-container">
        {/* Content Container */}
        <div className="lor-content">
          <div className="lor-content-inner">
            {/* Header */}
            <div className="lor-header">
              <h2 className="lor-title">Select LOR Templates</h2>
            </div>
            {/* Filters */}
            <div className="lor-filters">
              <select className="lor-select">
                <option value="" disabled selected>-Select Category-</option>
              </select>
              <select className="lor-select">
                <option value="" disabled selected>-Select Type-</option>
              </select>
              <div className="lor-search-container">
                <div className="lor-search-input-container">
                  <input type="text" className="lor-search-input" placeholder="Search" />
                </div>
                <button className="lor-search-btn">
                  <FiSearch />
                </button>
              </div>
            </div>

            {/* Template List Header */}
            <div className="lor-list-header">
              <span className="lor-header-category">Category</span>
              <span className="lor-header-business">Line of Business</span>
              <span className="lor-header-actions">Actions</span>
            </div>
            {/* Template List */}
            <div className="lor-list">
              {lorTemplates.map((template, idx) => {
                let lineOfBusiness = 'Other';
                if (idx === 0) lineOfBusiness = 'Cargo';
                else if (idx === 1) lineOfBusiness = 'Damage';
                else if (idx === 2) lineOfBusiness = 'Electrical';
                else if (idx === 3) lineOfBusiness = 'Construction';
                else if (idx === 4) lineOfBusiness = 'Electrical';
                else if (idx === 5) lineOfBusiness = 'Domestic';
                else if (idx === 6) lineOfBusiness = 'Engineering';
                return (
                  <div key={idx} className="lor-item">
                    <span className="lor-item-name">{template.name}</span>
                    <span className="lor-item-business">{lineOfBusiness}</span>
                    <div className="lor-item-actions">
                      <button 
                        className="lor-use-btn"
                        onClick={() => handleSelect(template)}
                      >
                        Use
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LORTemplateSelection;
