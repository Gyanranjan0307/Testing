import React, { useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';
import './FilterPanel.css';

const FilterPanel = ({ open, onClose }) => {
  const [filters, setFilters] = useState({
    policyType: '',
    status: '',
    insurer: '',
    col: '',
    nol: '',
    date: '',
    dateOfLoss: '',
    doa: '',
    tag: ''
  });

  const [selectedFilters, setSelectedFilters] = useState([]);

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({
      ...prev,
      [field]: value
    }));

    // Update selected filters chips
    if (value && !selectedFilters.includes(value)) {
      setSelectedFilters(prev => [...prev, value]);
    }
  };

  const removeFilter = (filterToRemove) => {
    setSelectedFilters(prev => prev.filter(f => f !== filterToRemove));

    // Also clear the corresponding field
    const fieldMap = {
      'Marin Insurance': 'policyType',
      'Appointment': 'status',
      'ITC LTD': 'insurer',
      '29/07/2025 - 31/07/2025': 'date'
    };

    if (fieldMap[filterToRemove]) {
      setFilters(prev => ({
        ...prev,
        [fieldMap[filterToRemove]]: ''
      }));
    }
  };

  const clearAll = () => {
    setFilters({
      policyType: '',
      status: '',
      insurer: '',
      col: '',
      nol: '',
      date: '',
      dateOfLoss: '',
      doa: '',
      tag: ''
    });
    setSelectedFilters([]);
  };

  const handleSearch = () => {
    console.log('Selected filter values:', filters);
  };

  if (!open) return null;

  return (
    <div className="filter-panel">
      {/* Filter Fields */}
      <div className="h-full flex flex-col gap-4" >
        <div className="filter-grid">
          {/* Policy Type */}
          <div className="filter-field">
            <label className="filter-label">Policy Type</label>
            <div className="select-wrap">
              <select
                value={filters.policyType}
                onChange={(e) => handleFilterChange('policyType', e.target.value)}
                className={`select-input ${filters.policyType ? 'text-black' : 'text-[rgba(145,145,145,1)]'}`}
              >
                <option value="" className="text-[rgba(145,145,145,1)]">Select Policy Type</option>
                <option value="Marin Insurance">Marin Insurance</option>
                <option value="Fire Insurance">Fire Insurance</option>
                <option value="Health Insurance">Health Insurance</option>
              </select>
              <FiChevronDown size={16} className="select-chevron" />
            </div>
          </div>

          {/* Status */}
          <div className="filter-field">
            <label className="filter-label">Status</label>
            <div className="select-wrap">
              <select
                value={filters.status}
                onChange={(e) => handleFilterChange('status', e.target.value)}
                className={`select-input ${filters.status ? 'text-black' : 'text-[rgba(145,145,145,1)]'}`}
              >
                <option value="" className="text-[rgba(145,145,145,1)]">Select Status</option>
                <option value="Appointment">Appointment</option>
                <option value="ILA Process">ILA Process</option>
                <option value="Closed">Closed</option>
              </select>
              <FiChevronDown size={16} className="select-chevron" />
            </div>
          </div>

          {/* Insurer */}
          <div className="filter-field">
            <label className="filter-label">Insurer</label>
            <div className="select-wrap">
              <select
                value={filters.insurer}
                onChange={(e) => handleFilterChange('insurer', e.target.value)}
                className={`select-input ${filters.insurer ? 'text-black' : 'text-[rgba(145,145,145,1)]'}`}
              >
                <option value="" className="text-[rgba(145,145,145,1)]">Select Insurer</option>
                <option value="ITC LTD">ITC LTD</option>
                <option value="Tata AIG">Tata AIG</option>
                <option value="Bajaj Allianz">Bajaj Allianz</option>
              </select>
              <FiChevronDown size={16} className="select-chevron" />
            </div>
          </div>

          {/* COL */}
          <div className="filter-field">
            <label className="filter-label">COL</label>
            <div className="select-wrap">
              <select
                value={filters.col}
                onChange={(e) => handleFilterChange('col', e.target.value)}
                className={`select-input ${filters.col ? 'text-black' : 'text-[rgba(145,145,145,1)]'}`}
              >
                <option value="" className="text-[rgba(145,145,145,1)]">Select COL</option>
                <option value="Collision">Collision</option>
                <option value="Short Circuit">Short Circuit</option>
                <option value="Theft">Theft</option>
              </select>
              <FiChevronDown size={16} className="select-chevron" />
            </div>
          </div>

          {/* NOL */}
          <div className="filter-field">
            <label className="filter-label">NOL</label>
            <div className="select-wrap">
              <select
                value={filters.nol}
                onChange={(e) => handleFilterChange('nol', e.target.value)}
                className={`select-input ${filters.nol ? 'text-black' : 'text-[rgba(145,145,145,1)]'}`}
              >
                <option value="" className="text-[rgba(145,145,145,1)]">Select NOL</option>
                <option value="Damage">Damage</option>
                <option value="Burnout">Burnout</option>
                <option value="Loss">Loss</option>
              </select>
              <FiChevronDown size={16} className="select-chevron" />
            </div>
          </div>

          {/* Date */}
          <div className="filter-field">
            <label className="filter-label">Date</label>
            <div className="select-wrap">
              <input
                type="text"
                value={filters.date}
                onChange={(e) => handleFilterChange('date', e.target.value)}
                placeholder="Select Date"
                className="date-input"
              />
              <svg className="calendar-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
            </div>
          </div>

          {/* Date of Loss */}
          <div className="filter-field">
            <label className="filter-label">Date of Loss</label>
            <div className="select-wrap">
              <input
                type="text"
                value={filters.dateOfLoss}
                onChange={(e) => handleFilterChange('dateOfLoss', e.target.value)}
                placeholder="Select Date"
                className="date-input"
              />
              <svg className="calendar-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
            </div>
          </div>

          {/* DOA */}
          <div className="filter-field">
            <label className="filter-label">DOA</label>
            <div className="select-wrap">
              <select
                value={filters.doa}
                onChange={(e) => handleFilterChange('doa', e.target.value)}
                className={`select-input ${filters.doa ? 'text-black' : 'text-[rgba(145,145,145,1)]'}`}
              >
                <option value="" className="text-[rgba(145,145,145,1)]">Select DOA</option>
                <option value="DOA 1">DOA 1</option>
                <option value="DOA 2">DOA 2</option>
                <option value="DOA 3">DOA 3</option>
              </select>
              <FiChevronDown size={16} className="select-chevron" />
            </div>
          </div>

          {/* TAG */}
          <div className="filter-field">
            <label className="filter-label">TAG</label>
            <div className="tag-group">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="tag"
                  value="Option 1"
                  checked={filters.tag === 'Option 1'}
                  onChange={(e) => handleFilterChange('tag', e.target.value)}
                  className="radio-input"
                />
                <span className="radio-label">Option 1</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="tag"
                  value="Option 2"
                  checked={filters.tag === 'Option 2'}
                  onChange={(e) => handleFilterChange('tag', e.target.value)}
                  className="radio-input"
                />
                <span className="radio-label">Option 2</span>
              </label>
            </div>
          </div>
        </div>

        {/* Border Line - Always Visible */}
        <div className="mb-1">
          <div className="filter-divider"></div>

          {/* Selected Filters Chips */}
          {selectedFilters.length > 0 && (
            <div className="flex flex-wrap gap-1 items-center">
              {selectedFilters.map((filter, index) => (
                <div
                  key={index}
                  className="bg-gray-200 text-xs rounded-full px-2 py-0.5 flex items-center gap-1"
                >
                  <span>{filter}</span>
                  <button
                    onClick={() => removeFilter(filter)}
                    className="text-gray-600 hover:text-gray-800"
                  >
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="18" y1="6" x2="6" y2="18"></line>
                      <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                  </button>
                </div>
              ))}
              <button
                onClick={clearAll}
                className="bg-gray-600 text-white px-2 py-0.5 rounded text-xs hover:bg-gray-700 ml-2"
              >
                Clear All
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons - Fixed at bottom right */}
      <div className="actions">
        <button
          onClick={onClose}
          className="btn-close"
        >
          Close
        </button>
        <button
          onClick={handleSearch}
          className="btn-search"
        >
          Search
        </button>
      </div>
    </div>
  );
};

export default FilterPanel;