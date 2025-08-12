import React, { useState, useEffect } from 'react'
import { BsCalendar, BsFileEarmarkText, BsClipboardCheck, BsClipboardData, BsPencil, BsFileEarmark, BsFileEarmarkSpreadsheet, BsBox, BsBank, BsGear, BsPlus, BsEye, BsTelephone, BsEnvelope, BsGeoAlt, BsCamera, BsCameraVideo, BsSticky, BsArrowsExpand, BsX, BsChevronDown, BsCalendarDate } from 'react-icons/bs'
import { FiSearch } from 'react-icons/fi'
import { useNavigate, useParams } from 'react-router-dom'
import './ClaimDetailsPage.css'
import AssignSurveyorPage from './AssignSurveyorPage'
import ILAForm from './ILAForm'
import ILATemplateSelection from './ILA'
import Assignment from '../../assets/Assignment.svg'
import Surveyor from '../../assets/Surveyor.svg'
import JIR from '../../assets/JIR.svg'
import ILA from '../../assets/ILA.svg'
import LOR from '../../assets/LOR.svg'
import Assessment from '../../assets/Assessment.svg'
import Consent from '../../assets/Consent.svg'
import FSR from '../../assets/FSR.svg'
import Invoice from '../../assets/Invoice.svg'
import DBND from '../../assets/DBND.svg'
import Delivery from '../../assets/Delivery.svg'
import Reconcilation from '../../assets/Reconcilation.svg'
import Closed from '../../assets/Closed.svg'
import JIRComponent from './JIRComponent';
import Timeline from './Timeline';

const steps = [
  { icon: <img src={Assignment} alt="Assignment" style={{ width: '20px', height: '20px' }} />, label: 'Assignment', status: 'completed' },
  { icon: <img src={Surveyor} alt="Surveyor" style={{ width: '20px', height: '20px' }} />, label: 'Surveyor', status: 'current' },
  { icon: <img src={JIR} alt="JIR" style={{ width: '20px', height: '20px' }} />, label: 'JIR', status: 'pending' },
  { icon: <img src={ILA} alt="ILA Process" style={{ width: '20px', height: '20px' }} />, label: 'ILA Process', status: 'pending' },
  { icon: <img src={LOR} alt="LOR Process" style={{ width: '20px', height: '20px' }} />, label: 'LOR Process', status: 'pending' },
  { icon: <img src={Assessment} alt="Assessment" style={{ width: '20px', height: '20px' }} />, label: 'Assessment', status: 'pending' },
  { icon: <img src={Consent} alt="Consent" style={{ width: '20px', height: '20px' }} />, label: 'Consent', status: 'pending' },
  { icon: <img src={FSR} alt="FSR" style={{ width: '20px', height: '20px' }} />, label: 'FSR', status: 'pending' },
  { icon: <img src={Invoice} alt="Invoice" style={{ width: '20px', height: '20px' }} />, label: 'Invoice', status: 'pending' },
  { icon: <img src={DBND} alt="BBND/DBND" style={{ width: '20px', height: '20px' }} />, label: 'BBND/DBND', status: 'pending' },
  { icon: <img src={Delivery} alt="Delivery" style={{ width: '20px', height: '20px' }} />, label: 'Delivery', status: 'pending' },
  { icon: <img src={Reconcilation} alt="Reconciliation" style={{ width: '20px', height: '20px' }} />, label: 'Reconciliation', status: 'pending' },
  { icon: <img src={Closed} alt="Closed" style={{ width: '20px', height: '20px' }} />, label: 'Closed', status: 'pending' },
]

const ClaimDetailsPage = () => {
  const navigate = useNavigate();
  // const location = useLocation();
  const { id, stage, tab } = useParams(); // Get the claim ID, stage, and tab from the URL
  
  // Initialize state from URL parameters or defaults
  const [activeTab, setActiveTab] = useState(tab || 'single-pager');
  const [currentStage, setCurrentStage] = useState(stage || 'surveyor');
  const [showAssignSurveyor, setShowAssignSurveyor] = useState(false);
  const [selectedSurveyor, setSelectedSurveyor] = useState(null);
  
  // Surveyor filtering state
  const [selectedZone, setSelectedZone] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedDate, setSelectedDate] = useState('2025-07-22');
  const [selectedTime, setSelectedTime] = useState('17:30');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Surveyor data
  const [surveyors] = useState([
    {
      id: 1,
      name: 'Esther Howard',
      role: 'Field',
      distance: '12 km',
      location: 'Durgapur, West Bengal',
      zone: 'North',
      city: 'Durgapur',
      avatar: 'https://randomuser.me/api/portraits/women/65.jpg',
      phone: '95625 65822',
      email: 'estherhoward@example.com',
      fee: '₹2,500',
      available: true
    },
    {
      id: 2,
      name: 'Cameron Williamson',
      role: 'Field',
      distance: '12 km',
      location: 'Durgapur, West Bengal',
      zone: 'North',
      city: 'Durgapur',
      avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
      phone: '95625 65823',
      email: 'cameronwilliamson@example.com',
      fee: '₹2,800',
      available: true
    },
    {
      id: 3,
      name: 'Wade Warren',
      role: 'Field',
      distance: '45 km',
      location: 'Durgapur, West Bengal',
      zone: 'South',
      city: 'Durgapur',
      avatar: 'https://randomuser.me/api/portraits/men/33.jpg',
      phone: '95625 65824',
      email: 'wadewarren@example.com',
      fee: '₹3,200',
      available: true
    },
    {
      id: 4,
      name: 'Guy Hawkins',
      role: 'Field',
      distance: '75 km',
      location: 'Ranigunj, West Bengal',
      zone: 'East',
      city: 'Ranigunj',
      avatar: 'https://randomuser.me/api/portraits/men/34.jpg',
      phone: '95625 65825',
      email: 'guyhawkins@example.com',
      fee: '₹3,500',
      available: true
    },
    {
      id: 5,
      name: 'Robert Fox',
      role: 'Field',
      distance: '75 km',
      location: 'Ranigunj, West Bengal',
      zone: 'West',
      city: 'Ranigunj',
      avatar: 'https://randomuser.me/api/portraits/men/35.jpg',
      phone: '95625 65826',
      email: 'robertfox@example.com',
      fee: '₹2,900',
      available: true
    },
    {
      id: 6,
      name: 'Jacob Jones',
      role: 'Field',
      distance: '75 km',
      location: 'Ranigunj, West Bengal',
      zone: 'Central',
      city: 'Ranigunj',
      avatar: 'https://randomuser.me/api/portraits/women/66.jpg',
      phone: '95625 65827',
      email: 'jacobjones@example.com',
      fee: '₹3,100',
      available: true
    },
    {
      id: 7,
      name: 'Albert Flores',
      role: 'Field',
      distance: '75 km',
      location: 'Ranigunj, West Bengal',
      zone: 'Central',
      city: 'Ranigunj',
      avatar: 'https://randomuser.me/api/portraits/men/37.jpg',
      phone: '95625 65828',
      email: 'albertflores@example.com',
      fee: '₹2,700',
      available: true
    },
  ]);

  // Filter surveyors based on selected criteria
  const filteredSurveyors = surveyors.filter(surveyor => {
    const matchesZone = !selectedZone || surveyor.zone === selectedZone;
    const matchesCity = !selectedCity || surveyor.city === selectedCity;
    const matchesSearch = !searchTerm || 
      surveyor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      surveyor.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      surveyor.phone.includes(searchTerm);
    
    return matchesZone && matchesCity && matchesSearch;
  });

  // Function to handle surveyor selection from modal
  const handleSurveyorSelected = (surveyor) => {
    setSelectedSurveyor(surveyor);
    setShowAssignSurveyor(false);
  };

  // Function to handle surveyor assignment
  const handleAssignSurveyor = (surveyor) => {
    setSelectedSurveyor(surveyor);
    // You can add additional logic here like API calls to assign the surveyor
    console.log('Surveyor assigned:', surveyor);
  };

  // Function to clear filters
  const clearFilters = () => {
    setSelectedZone('');
    setSelectedCity('');
    setSearchTerm('');
  };

  // Function to determine stage based on claim ID (you can modify this logic)
  useEffect(() => {
    // For demo purposes, let's say claims with certain IDs are in different stages
    // In a real app, you would fetch claim data from an API
    if (id) {
      // Example logic: if claim ID contains certain patterns, set different stages
      if (id.includes('1545')) {
        setCurrentStage('surveyor'); // This claim is in surveyor stage
      } else if (id.includes('1546')) {
        setCurrentStage('ila-process'); // This claim is in ILA Process stage
      } else {
        setCurrentStage('surveyor'); // Default to surveyor stage
      }
    }
  }, [id]);

  // Always sync currentStage with URL param
  useEffect(() => {
    if (stage && currentStage !== stage) {
      setCurrentStage(stage);
    }
    if (tab && activeTab !== tab) {
      setActiveTab(tab);
    }
  }, [stage, tab, currentStage, activeTab]);

  // Navigation functions
  const navigateToStage = (newStage) => {
    console.log('Navigating to stage:', newStage);
    setCurrentStage(newStage);
    navigate(`/claim/${id}/stage/${newStage}/tab/${activeTab}`);
  };

  const navigateToTab = (newTab) => {
    setActiveTab(newTab);
    navigate(`/claim/${id}/stage/${currentStage}/tab/${newTab}`);
  };

  // Function to submit and move to next stage
  const handleSubmit = (stage) => {
    if (stage === 'appointment') {
      navigateToStage('surveyor'); // Skip appointment, go directly to surveyor
    } else if (stage === 'surveyor') {
      navigateToStage('jir');
    } else if (stage === 'jir') {
      navigateToStage('ila-process');
    } else if (stage === 'ila-process') {
      // TODO: Move to next stage (LOR Process)
      console.log('Moving to LOR Process');
    }
    else if (stage === 'ila-form') {
      navigateToStage('ila-form');
    }
  };

  // Function to expand all ILA sections
  // const handleExpandAll = () => {
  //   setIlaSections({
  //     snapShort: true,
  //     consignment: true
  //   });
  // };

  // Function to collapse all ILA sections
  // const handleCollapseAll = () => {
  //   setIlaSections({
  //     snapShort: false,
  //     consignment: false
  //   });
  // };

  // Function to get steps based on current stage
  const getStepsForStage = (stage) => {
    if (stage === 'appointment') {
      // Assignment stage is skipped, so show Surveyor as current
      return steps.map((step, index) => {
        if (index === 0) return { ...step, status: 'completed' };
        if (index === 1) return { ...step, status: 'current' };
        return { ...step, status: 'pending' };
      });
    } else if (stage === 'surveyor') {
      return steps.map((step, index) => {
        if (index === 0) return { ...step, status: 'completed' };
        if (index === 1) return { ...step, status: 'current' };
        return { ...step, status: 'pending' };
      });
    } else if (stage === 'jir') {
      return steps.map((step, index) => {
        if (index <= 1) return { ...step, status: 'completed' };
        if (index === 2) return { ...step, status: 'current' };
        return { ...step, status: 'pending' };
      });
    } else if (stage === 'ila-process') {
      return steps.map((step, index) => {
        if (index <= 2) return { ...step, status: 'completed' };
        if (index === 3) return { ...step, status: 'current' };
        return { ...step, status: 'pending' };
      });
    }
    else if (stage === 'ila-form') {
      return steps.map((step, index) => {
        if (index <= 2) return { ...step, status: 'completed' };
        if (index === 3) return { ...step, status: 'current' };
        return { ...step, status: 'pending' };
      });
    }
    return steps;
  };

  const currentSteps = getStepsForStage(currentStage);

  return (
    <div className="claim-details-main">

      {/* Breadcrumb Navigation */}
      {/* <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-4">
        <div className="flex items-center gap-2 text-sm">
          <button 
            onClick={navigateBack}
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            Claims
          </button>
          <span className="text-gray-400">/</span>
          <span className="text-gray-600 font-medium">{id}</span>
          <span className="text-gray-400">/</span>
          <span className="text-gray-600 font-medium capitalize">{currentStage.replace('-', ' ')}</span>
          <span className="text-gray-400">/</span>
          <span className="text-gray-600 font-medium capitalize">{activeTab.replace('-', ' ')}</span>
        </div>
      </div> */}

      {/* Primary Information Section */}
      <div className="claim-details-primary-section">
        {/* Claim Details Title */}
        <div className="claim-details-title-container">
          <h2 className="claim-details-title">Claim Details</h2>
          <div className="claim-details-last-updated">Last updated: 56 mins ago</div>
        </div>
        
        {/* Main Content - Single Horizontal Layout */}
        <div className="claim-details-content">
          {/* Section 1 - Avatar, Name, Status, GR No. */}
          <div className="claim-details-section-1">
            {/* Left side - Avatar */}
            <div className="claim-details-avatar-container">
              <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Claimant" className="claim-details-avatar" />
              <div className="claim-details-status-indicator"></div>
            </div>
            
            {/* Middle section - Claimant Information */}
            <div className="claim-details-claimant-info">
              <div className="claim-details-claimant-name">Dipak Krishna Maloo</div>
              <div className="claim-details-claimant-role">Back Office</div>
              <div className="claim-details-claimant-status">Unassigned</div>
            </div>
            
            {/* Vertical Divider */}
            <div className="claim-details-divider"></div>
            
            {/* Right side - GR No. */}
            <div className="claim-details-gr-container">
              <div className="claim-details-gr-label">GR No.</div>
              <div className="claim-details-gr-number">{id || 'IN11-1514-1545-0000'}</div>
            </div>
          </div>

          {/* Section 2 - Claim Amount and Details */}
          <div className="claim-details-section-2">
            {/* Details Label */}
            <div className="claim-details-details-label">
              <span className="claim-details-details-text">Details</span>
            </div>
            {/* Claim Information */}
            <div className="claim-details-claim-info">
              <div className="claim-details-claim-amount">₹ 250,000</div>
              <div className="claim-details-claim-type">Collision - Damage</div>
              <div className="claim-details-claim-type">Electronic Parts-Variable Capacitors</div>
              <div className="claim-details-claim-location">Durgapur, West Bengal</div>
            </div>
          </div>

          {/* Section 3 - Insurer Information and Action Buttons */}
          <div className="claim-details-section-3">
            {/* Insurer Label */}
            <div className="claim-details-insurer-label">
              <span className="claim-details-insurer-text">Insurer</span>
            </div>
            
            {/* Left Component - Insurer Information */}
            <div className="claim-details-insurer-info">
              <div className="claim-details-insurer-name">Reliance General Insurance Co Ltd</div>
              <div className="claim-details-insurer-company">Jupiter International Ltd</div>
              <div className="claim-details-insurer-type">Marine Cargo</div>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Timeline */}
      <Timeline
        steps={currentSteps}
        onStageClick={navigateToStage}
      />

      {/* Tabs Section - Below Timeline - HIDDEN */}
      {/* <div className="flex justify-end mb-6">
        <div className="claim-details-tab-container-fixed flex border border-blue-600 rounded-lg overflow-hidden">
          <button
            onClick={() => navigateToTab('single-pager')}
            className={`claim-details-single-pager-tab-btn font-semibold text-sm transition-colors px-3 py-2 ${
              activeTab === 'single-pager'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-blue-600 hover:bg-gray-50'
            }`}
          >
            <span className="claim-details-single-pager-tab-label">Single Pager</span>
          </button>
          <button
            onClick={() => navigateToTab('activity-timeline')}
            className={`claim-details-activity-timeline-tab-btn font-semibold text-sm transition-colors px-3 py-2 ${
              activeTab === 'activity-timeline'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-blue-600 hover:bg-gray-50'
            }`}
          >
            <span className="claim-details-activity-timeline-tab-label">Activity Timeline</span>
          </button>
        </div>
      </div> */}

      {/* ILA Template Selection */}
      {currentStage === 'ila-process' && (
        <ILATemplateSelection />
      )}

      {/* Surveyor Stage */}
      {currentStage === 'surveyor' && (
        <div className="surveyor-stage-container">
          {!selectedSurveyor ? (
            /* Integrated Surveyor Assignment Content - Properly aligned like image 2 */
            <div className="surveyor-assignment-container">
              {/* Header */}
              <div className="surveyor-assignment-header">
                <h2 className="surveyor-assignment-title">Assign a New Surveyor</h2>
              </div>
              
              {/* Filters */}
              <div className="surveyor-assignment-filters">
                <div className="surveyor-zone-select-container">
                  <select 
                    className="surveyor-zone-select" 
                    value={selectedZone}
                    onChange={(e) => setSelectedZone(e.target.value)}
                  >
                    <option value="">--Select Zone--</option>
                    <option value="North">North</option>
                    <option value="South">South</option>
                    <option value="East">East</option>
                    <option value="West">West</option>
                    <option value="Central">Central</option>
                  </select>
                  <div className="absolute pointer-events-none" style={{ top: '17px', left: '144px' }}>
                    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M0 0L5 6L10 0H0Z" fill="rgba(82, 82, 82, 1)"/>
                    </svg>
                  </div>
                </div>
                <div className="surveyor-city-select-container">
                  <select 
                    className="surveyor-city-select" 
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                  >
                    <option value="">--Select City--</option>
                    <option value="Durgapur">Durgapur</option>
                    <option value="Ranigunj">Ranigunj</option>
                    <option value="Kolkata">Kolkata</option>
                    <option value="Delhi">Delhi</option>
                    <option value="Mumbai">Mumbai</option>
                    <option value="Bangalore">Bangalore</option>
                  </select>
                  <div className="absolute pointer-events-none" style={{ top: '17px', left: '128px' }}>
                    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M0 0L5 6L10 0H0Z" fill="rgba(82, 82, 82, 1)"/>
                    </svg>
                  </div>
                </div>
                <div className="surveyor-date-container">
                  <input 
                    type="date" 
                    className="surveyor-date-input" 
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    readOnly
                  />
                  <div className="absolute pointer-events-none" style={{ top: '12px', right: '8px' }}>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6" style={{ color: '#3B82F6', width: '16px', height: '16px' }}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 2.994v2.25m10.5-2.25v2.25m-14.252 13.5V7.491a2.25 2.25 0 0 1 2.25-2.25h13.5a2.25 2.25 0 0 1 2.25 2.25v11.251m-18 0a2.25 2.25 0 0 0 2.25 2.25h13.5a2.25 2.25 0 0 0 2.25-2.25m-18 0v-7.5a2.25 2.25 0 0 1 2.25-2.25h13.5a2.25 2.25 0 0 1 2.25 2.25v7.5m-6.75-6h2.25m-9 2.25h4.5m.002-2.25h.005v.006H12v-.006Zm-.001 4.5h.006v.006h-.006v-.005Zm-2.25.001h.005v.006H9.75v-.006Zm-2.25 0h.005v.005h-.006v-.005Zm6.75-2.247h.005v.005h-.005v-.005Zm0 2.247h.006v.006h-.006v-.006Zm2.25-2.248h.006V15H16.5v-.005Z" />
                    </svg>
                  </div>
                </div>
                <div className="surveyor-time-container">
                  <input 
                    type="time" 
                    className="surveyor-time-input" 
                    value={selectedTime}
                    readOnly
                    onChange={(e) => setSelectedTime(e.target.value)}
                  />
                  <div className="absolute pointer-events-none" style={{ top: '12px', right: '15px' }}>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6" style={{ color: '#3B82F6', width: '16px', height: '16px' }}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                    </svg>
                  </div>
                </div>
                <div className="surveyor-search-container">
                  <input 
                    type="text" 
                    className="surveyor-search-input" 
                    placeholder="Search surveyors..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  <button 
                    className="surveyor-search-btn" 
                    onClick={() => setSearchTerm('')}
                  >
                    <FiSearch className="text-blue-700" style={{ width: '20px', height: '20px', top: '10px', left: '16px', opacity: 1 }} />
                  </button>
                </div>
                {/* Clear Filters Button */}
                {(selectedZone || selectedCity || searchTerm) && (
                  <button 
                    onClick={clearFilters}
                    className="surveyor-clear-filters-btn"
                  >
                    Clear Filters
                  </button>
                )}
              </div>
              
              {/* Surveyor List */}
              <div className="surveyor-list-container">
                {filteredSurveyors.length > 0 ? (
                  filteredSurveyors.map((s, idx) => (
                    <div key={s.id} className="surveyor-list-item">
                      <img src={s.avatar} alt={s.name} className="surveyor-avatar" />
                      <div className="surveyor-details">
                        <div className="surveyor-name-role">
                          <span className="surveyor-name">{s.name}</span>
                          <span className="surveyor-role">{s.role}</span>
                        </div>
                        <div className="surveyor-distance-location">
                          <span className="surveyor-distance-text">{s.distance}</span>
                          <span className="surveyor-location-text">{s.location}</span>
                        </div>
                        {/* <div className="surveyor-fee min-w-[80px] flex flex-col items-start">
                          <span className="surveyor-fee-text text-sm text-gray-600">Fee</span>
                          <span className="surveyor-fee-amount font-semibold text-sm text-gray-800">{s.fee}</span>
                        </div> */}
                      </div>
                      <button 
                        className="surveyor-assign-btn"
                        onClick={() => handleAssignSurveyor(s)}
                      >
                        Assign
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="surveyor-empty-state">
                    <div className="surveyor-empty-title">No surveyors found</div>
                    <div className="surveyor-empty-description">
                      {selectedZone || selectedCity || searchTerm 
                        ? "Try adjusting your filters or search terms"
                        : "No surveyors are currently available"
                      }
                    </div>
                    {(selectedZone || selectedCity || searchTerm) && (
                      <button 
                        onClick={clearFilters}
                        className="surveyor-empty-clear-btn"
                      >
                        Clear All Filters
                      </button>
                    )}
                  </div>
                )}
              </div>
              
              {/* Next Stage Button */}
              <div className="surveyor-submit-container">
                <button 
                  className="surveyor-submit-btn"
                  onClick={() => handleSubmit('surveyor')}
                >
                  Next Stage
                </button>
              </div>
            </div>
          ) : (
            /* Show Selected Surveyor Card */
            <div className="selected-surveyor-card">
              <div className="selected-surveyor-container">
                <div className="selected-surveyor-header">
                  <h3 className="selected-surveyor-title">Selected Surveyor</h3>
                  <button 
                    className="selected-surveyor-change-btn"
                    onClick={() => setSelectedSurveyor(null)}
                  >
                    Change Surveyor
                  </button>
                </div>
                <div className="selected-surveyor-content">
                  <img src={selectedSurveyor.avatar} alt={selectedSurveyor.name} className="selected-surveyor-avatar" />
                  <div className="selected-surveyor-info">
                    <div className="selected-surveyor-name">{selectedSurveyor.name}</div>
                    <div className="selected-surveyor-details">
                      <div className="selected-surveyor-detail-item">
                        <BsTelephone size={14} />
                        <span>{selectedSurveyor.phone}</span>
                      </div>
                      <div className="selected-surveyor-detail-item">
                        <BsEnvelope size={14} />
                        <span>{selectedSurveyor.email}</span>
                      </div>
                      <div className="selected-surveyor-detail-item">
                        <BsGeoAlt size={14} />
                        <span>{selectedSurveyor.location}</span>
                      </div>
                    </div>
                  </div>
                  <div className="selected-surveyor-fee-container">
                    <div className="selected-surveyor-fee-label">Fee</div>
                    <div className="selected-surveyor-fee-amount">{selectedSurveyor.fee}</div>
                  </div>
                </div>
              </div>
              
              {/* Next Stage Button */}
              <div className="selected-surveyor-submit-container">
                <button 
                  className="selected-surveyor-submit-btn"
                  onClick={() => handleSubmit('surveyor')}
                >
                  Next Stage
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* JIR Stage */}
      {currentStage === 'jir' && (
        <JIRComponent />
      )}
{currentStage === 'ila-form' && (
        <ILAForm />
      )}


      {/* Appointment Stage - Now empty since Assign Surveyor moved to Surveyor stage */}
      {/* {currentStage === 'appointment' && (
        <div className="bg-white rounded-xl shadow p-8 mb-6 w-full">
          <div className="text-center">
            <h2 className="text-gray-700 text-left mb-4" style={{ fontFamily: 'Ubuntu Sans', fontWeight: 600, fontStyle: 'normal', fontSize: '18px', lineHeight: '30px', letterSpacing: '0%' }}>Assignment Stage</h2>
            <p className="text-gray-500">Assignment stage content will be implemented here.</p>
          </div>
        </div>
      )} */}

      {/* Single Pager Content - Hidden for now */}
      {/* {currentStage === 'surveyor' && activeTab === 'single-pager' && (
        <div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            // ... Surveyor and JIR cards content
          </div>
          
          <div className="flex justify-center">
            <button 
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              onClick={() => handleSubmit('surveyor')}
            >
              Next Stage
            </button>
          </div>
        </div>
      )} */}

      {/* Assign Surveyor Modal */}
      {showAssignSurveyor && (
        <AssignSurveyorPage onSurveyorSelected={handleSurveyorSelected} />
      )}
    </div>
  )
}

export default ClaimDetailsPage 