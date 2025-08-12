import React, { useState } from 'react';
import { FiX, FiSearch } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import './ILA.css';

const ilaTemplates = [
  {
    id: 1,
    name: 'Cargo ILA',
    category: 'Cargo',
    lineOfBusiness: 'Marine Cargo',
    type: 'Standard',
    updatedAt: '14-07-2017',
    description: 'Standard cargo inspection and loss assessment template'
  },
  {
    id: 2,
    name: 'Cargo PSR',
    category: 'Cargo',
    lineOfBusiness: 'Marine Cargo',
    type: 'PSR',
    updatedAt: '14-03-2018',
    description: 'Pre-shipment report template for cargo inspection'
  },
  {
    id: 3,
    name: 'ICICI Cargo Template',
    category: 'Cargo',
    lineOfBusiness: 'Marine Cargo',
    type: 'Custom',
    updatedAt: '12-12-2017',
    description: 'Custom template for ICICI cargo insurance claims'
  },
  {
    id: 4,
    name: 'Maritime ILA',
    category: 'Maritime',
    lineOfBusiness: 'Marine Hull',
    type: 'Standard',
    updatedAt: '12-12-2017',
    description: 'Maritime vessel inspection and loss assessment'
  },
  {
    id: 5,
    name: 'ILA Is In Docs',
    category: 'Documentation',
    lineOfBusiness: 'General',
    type: 'Documentation',
    updatedAt: '12-05-2017',
    description: 'Documentation-focused inspection template'
  },
  {
    id: 6,
    name: 'Property ILA',
    category: 'Property',
    lineOfBusiness: 'Property',
    type: 'Standard',
    updatedAt: '14-07-2017',
    description: 'Property damage inspection and assessment template'
  },
  {
    id: 7,
    name: 'Abridged Cargo ILA',
    category: 'Cargo',
    lineOfBusiness: 'Marine Cargo',
    type: 'Abridged',
    updatedAt: '22-05-2017',
    description: 'Simplified cargo inspection template for quick assessments'
  },
];

const ILATemplateSelection = ({ onTemplateSelected }) => {
  const navigate = useNavigate();
  
  // State for filters and search
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // Get unique categories and types for dropdowns
  const categories = [...new Set(ilaTemplates.map(template => template.category))];
  const types = [...new Set(ilaTemplates.map(template => template.type))];

  // Filter templates based on selected criteria
  const filteredTemplates = ilaTemplates.filter(template => {
    const matchesCategory = !selectedCategory || template.category === selectedCategory;
    const matchesType = !selectedType || template.type === selectedType;
    const matchesSearch = !searchTerm || 
      template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      template.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      template.lineOfBusiness.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesCategory && matchesType && matchesSearch;
  });

  const handleSelect = (template) => {
    // Navigate to ILA form with selected template
    navigate('/claim/IN11-1514-1545-0000/stage/ila-form/tab/single-pager', { state: { template } });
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

  // Function to clear filters
  const clearFilters = () => {
    setSelectedCategory('');
    setSelectedType('');
    setSearchTerm('');
  };

  return (
    <div className="">
      <div className="">
        {/* Content Container */}
        <div className="ila-main">
          <div className="ila-content">
            {/* Header */}
            <div className="ila-header">
              <h2 className="ila-title">Select ILA Templates</h2>
            </div>
            {/* Filters */}
            <div className="ila-filters">
              <select 
                className="ila-select"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="">-Select Category-</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
              <select 
                className="ila-select"
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
              >
                <option value="">-Select Type-</option>
                {types.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
              <div className="ila-search-container">
                <div className="ila-search-input-container">
                  <input 
                    type="text" 
                    className="ila-search-input" 
                    placeholder="Search templates..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <button 
                  className="ila-search-btn"
                  onClick={() => setSearchTerm('')}
                >
                  <FiSearch />
                </button>
              </div>
              {/* Clear Filters Button */}
              {(selectedCategory || selectedType || searchTerm) && (
                <button 
                  onClick={clearFilters}
                  className="ila-clear-filters-btn"
                >
                  Clear Filters
                </button>
              )}
            </div>

            {/* Template List Header */}
            <div className="ila-list-header">
              <span className="ila-header-category">Category</span>
              <span className="ila-header-business">Line of Business</span>
              <span className="ila-header-actions">Actions</span>
            </div>
            {/* Template List */}
            <div className="ila-list">
              {filteredTemplates.length > 0 ? (
                filteredTemplates.map((template, idx) => (
                  <div key={template.id} className="ila-item">
                    <div className="ila-item-content">
                      <div className="ila-item-category">
                        <span className="ila-item-name">{template.name}</span>
                        <div className="ila-item-updated">Updated: {template.updatedAt}</div>
                      </div>
                      <div className="ila-item-business">
                        <span className="ila-item-business-text">{template.lineOfBusiness}</span>
                        <div className="ila-item-category-text">{template.category}</div>
                      </div>
                      <div className="ila-item-type">
                        <span className="ila-item-type-badge">{template.type}</span>
                      </div>
                    </div>
                    <div className="ila-item-actions">
                      <button 
                        className="ila-use-btn"
                        onClick={() => handleSelect(template)}
                      >
                        Use
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="ila-empty-state">
                  <div className="ila-empty-title">No templates found</div>
                  <div className="ila-empty-description">
                    {selectedCategory || selectedType || searchTerm 
                      ? "Try adjusting your filters or search terms"
                      : "No ILA templates are currently available"
                    }
                  </div>
                  {(selectedCategory || selectedType || searchTerm) && (
                    <button 
                      onClick={clearFilters}
                      className="ila-empty-clear-btn"
                    >
                      Clear All Filters
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ILATemplateSelection;
