import React, { useState } from 'react';
import ClaimDetailsPage from './ClaimDetailsPage';
import './ILAForm.css';

const ILAForm = () => {
  const [snapShortExpanded, setSnapShortExpanded] = useState(true);
  const [consignmentExpanded, setConsignmentExpanded] = useState(true);

  return (
    <div className="ila-form-main">
      <div className="ila-form-header">
        <h2 className="ila-form-title">ILA Form - IN11-1514-1545-0000</h2>
      </div>

      {/* Snap Short Section */}
      <div className="ila-form-section">
        <div 
          className="ila-form-section-header"
          onClick={() => setSnapShortExpanded(!snapShortExpanded)}
        >
          <h3 className="ila-form-section-title">Snapshot</h3>
          <svg 
            className={`ila-form-section-icon ${snapShortExpanded ? 'expanded' : ''}`}
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
        
        {snapShortExpanded && (
          <div className="ila-form-grid">
            <div className="ila-form-field">
              <label className="ila-form-label">
                Insured <span className="ila-form-required">*</span>
              </label>
              <input 
                type="text" 
                className="ila-form-input"
                placeholder="Enter insured name"
              />
            </div>
            
            <div className="ila-form-field">
              <label className="ila-form-label">
                Insurer <span className="ila-form-required">*</span>
              </label>
              <select className="ila-form-select">
                <option value="">--Select Customer--</option>
              </select>
            </div>
            
            <div className="ila-form-field">
              <label className="ila-form-label">
                Policy Type <span className="ila-form-required">*</span>
              </label>
              <select className="ila-form-select">
                <option value="">--Select Property Type--</option>
              </select>
            </div>
            
            <div className="ila-form-field">
              <label className="ila-form-label">
                Policy No <span className="ila-form-required">*</span>
              </label>
              <input 
                type="text" 
                className="ila-form-input"
                placeholder="Enter policy number"
              />
            </div>
            
            <div className="ila-form-field">
              <label className="ila-form-label">
                Claim # <span className="ila-form-required">*</span>
              </label>
              <input 
                type="text" 
                className="ila-form-input"
                placeholder="Enter claim number"
              />
            </div>
            
            <div className="ila-form-field">
              <label className="ila-form-label">
                Appointed By <span className="ila-form-required">*</span>
              </label>
              <input 
                type="text" 
                className="ila-form-input"
                placeholder="Enter appointed by"
              />
            </div>
            
            <div className="ila-form-field">
              <label className="ila-form-label">
                Date Of Appointment <span className="ila-form-required">*</span>
              </label>
              <div className="ila-form-date-container">
                <input 
                  type="date" 
                  className="ila-form-date-input"
                  placeholder="Select Date"
                />
                <div className="ila-form-date-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="ila-form-date-svg">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 2.994v2.25m10.5-2.25v2.25m-14.252 13.5V7.491a2.25 2.25 0 0 1 2.25-2.25h13.5a2.25 2.25 0 0 1 2.25 2.25v11.251m-18 0a2.25 2.25 0 0 0 2.25 2.25h13.5a2.25 2.25 0 0 0 2.25-2.25m-18 0v-7.5a2.25 2.25 0 0 1 2.25-2.25h13.5a2.25 2.25 0 0 1 2.25 2.25v7.5m-6.75-6h2.25m-9 2.25h4.5m.002-2.25h.005v.006H12v-.006Zm-.001 4.5h.006v.006h-.006v-.005Zm-2.25.001h.005v.006H9.75v-.006Zm-2.25 0h.005v.005h-.006v-.005Zm6.75-2.247h.005v.005h-.005v-.005Zm0 2.247h.006v.006h-.006v-.006Zm2.25-2.248h.006V15H16.5v-.005Z" />
                  </svg>
                </div>
              </div>
            </div>
            
            <div className="ila-form-field">
              <label className="ila-form-label">
                Date Of Survey <span className="ila-form-required">*</span>
              </label>
              <div className="ila-form-date-container">
                <input 
                  type="date" 
                  className="ila-form-date-input"
                  placeholder="Select Date"
                />
                <div className="ila-form-date-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="ila-form-date-svg">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 2.994v2.25m10.5-2.25v2.25m-14.252 13.5V7.491a2.25 2.25 0 0 1 2.25-2.25h13.5a2.25 2.25 0 0 1 2.25 2.25v11.251m-18 0a2.25 2.25 0 0 0 2.25 2.25h13.5a2.25 2.25 0 0 0 2.25-2.25m-18 0v-7.5a2.25 2.25 0 0 1 2.25-2.25h13.5a2.25 2.25 0 0 1 2.25 2.25v7.5m-6.75-6h2.25m-9 2.25h4.5m.002-2.25h.005v.006H12v-.006Zm-.001 4.5h.006v.006h-.006v-.005Zm-2.25.001h.005v.006H9.75v-.006Zm-2.25 0h.005v.005h-.006v-.005Zm6.75-2.247h.005v.005h-.005v-.005Zm0 2.247h.006v.006h-.006v-.006Zm2.25-2.248h.006V15H16.5v-.005Z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Consignment Section */}
      <div className="ila-form-section">
        <div 
          className="ila-form-section-header"
          onClick={() => setConsignmentExpanded(!consignmentExpanded)}
        >
          <h3 className="ila-form-section-title">Consignment</h3>
          <svg 
            className={`ila-form-section-icon ${consignmentExpanded ? 'expanded' : ''}`}
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
        
        {consignmentExpanded && (
          <div className="ila-form-grid">
            <div className="ila-form-field">
              <label className="ila-form-label">
                Consignor <span className="ila-form-required">*</span>
              </label>
              <input 
                type="text" 
                className="ila-form-input"
                placeholder="Enter consignor"
              />
            </div>
            
            <div className="ila-form-field">
              <label className="ila-form-label">
                Consignee <span className="ila-form-required">*</span>
              </label>
              <input 
                type="text" 
                className="ila-form-input"
                placeholder="Enter consignee"
              />
            </div>
            
            <div className="ila-form-field">
              <label className="ila-form-label">
                Nature of Cargo <span className="ila-form-required">*</span>
              </label>
              <select className="ila-form-select">
                <option value="">--Select Nature of Cargo--</option>
              </select>
            </div>
            
            <div className="ila-form-field">
              <label className="ila-form-label">
                Items <span className="ila-form-required">*</span>
              </label>
              <select className="ila-form-select">
                <option value="">--Select Items--</option>
              </select>
            </div>
            
            <div className="ila-form-field">
              <label className="ila-form-label">
                Invoice No. <span className="ila-form-required">*</span>
              </label>
              <input 
                type="text" 
                className="ila-form-input"
                placeholder="Enter invoice number"
              />
            </div>
            
            <div className="ila-form-field">
              <label className="ila-form-label">
                Invoice Date <span className="ila-form-required">*</span>
              </label>
              <div className="ila-form-date-container">
                <input 
                  type="date" 
                  className="ila-form-date-input"
                  placeholder="Select Date"
                />
                <div className="ila-form-date-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="ila-form-date-svg">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 2.994v2.25m10.5-2.25v2.25m-14.252 13.5V7.491a2.25 2.25 0 0 1 2.25-2.25h13.5a2.25 2.25 0 0 1 2.25 2.25v11.251m-18 0a2.25 2.25 0 0 0 2.25 2.25h13.5a2.25 2.25 0 0 0 2.25-2.25m-18 0v-7.5a2.25 2.25 0 0 1 2.25-2.25h13.5a2.25 2.25 0 0 1 2.25 2.25v7.5m-6.75-6h2.25m-9 2.25h4.5m.002-2.25h.005v.006H12v-.006Zm-.001 4.5h.006v.006h-.006v-.005Zm-2.25.001h.005v.006H9.75v-.006Zm-2.25 0h.005v.005h-.006v-.005Zm6.75-2.247h.005v.005h-.005v-.005Zm0 2.247h.006v.006h-.006v-.006Zm2.25-2.248h.006V15H16.5v-.005Z" />
                  </svg>
                </div>
              </div>
            </div>
            
            <div className="ila-form-field">
              <label className="ila-form-label">
                Date Of Survey <span className="ila-form-required">*</span>
              </label>
              <div className="ila-form-date-container">
                <input 
                  type="date" 
                  className="ila-form-date-input"
                  placeholder="Select Date"
                />
                <div className="ila-form-date-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="ila-form-date-svg">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 2.994v2.25m10.5-2.25v2.25m-14.252 13.5V7.491a2.25 2.25 0 0 1 2.25-2.25h13.5a2.25 2.25 0 0 1 2.25 2.25v11.251m-18 0a2.25 2.25 0 0 0 2.25 2.25h13.5a2.25 2.25 0 0 0 2.25-2.25m-18 0v-7.5a2.25 2.25 0 0 1 2.25-2.25h13.5a2.25 2.25 0 0 1 2.25 2.25v7.5m-6.75-6h2.25m-9 2.25h4.5m.002-2.25h.005v.006H12v-.006Zm-.001 4.5h.006v.006h-.006v-.005Zm-2.25.001h.005v.006H9.75v-.006Zm-2.25 0h.005v.005h-.006v-.005Zm6.75-2.247h.005v.005h-.005v-.005Zm0 2.247h.006v.006h-.006v-.006Zm2.25-2.248h.006V15H16.5v-.005Z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="ila-form-actions">
        <button className="ila-form-btn-secondary">
          PDF Preview
        </button>
        <button className="ila-form-btn-primary">
          Save as Draft
        </button>
        <button className="ila-form-btn-primary">
          Send for Authorization
        </button>
        <button className="ila-form-btn-secondary">
          Cancel
        </button>
      </div>
    </div>
  );
};

export default ILAForm; 