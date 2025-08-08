import React, { useState, useEffect } from 'react'
import { BsCalendar, BsFileEarmarkText, BsClipboardCheck, BsClipboardData, BsPencil, BsFileEarmark, BsFileEarmarkSpreadsheet, BsBox, BsBank, BsGear, BsPlus, BsEye, BsTelephone, BsEnvelope, BsGeoAlt, BsCamera, BsCameraVideo, BsSticky, BsArrowsExpand, BsX, BsChevronDown, BsCalendarDate } from 'react-icons/bs'
import { FiSearch } from 'react-icons/fi'
import { useNavigate, useParams } from 'react-router-dom'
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

  // Handle URL parameter changes
  useEffect(() => {
    if (stage) {
      setCurrentStage(stage);
    }
    if (tab) {
      setActiveTab(tab);
    }
  }, [stage, tab]);

  // Navigation functions
  const navigateToStage = (newStage) => {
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
    <div className="w-full">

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
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
        {/* Claim Details Title */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-gray-900" style={{ fontFamily: 'Ubuntu Sans', fontWeight: 700, fontStyle: 'Bold', fontSize: '16px', lineHeight: '30px', letterSpacing: '0%' }}>Claim Details</h2>
          <div className="text-sm text-gray-500">Last updated: 56 mins ago</div>
        </div>
        
        {/* Main Content - Single Horizontal Layout */}
        <div className="flex items-center gap-4 w-full">
          {/* Section 1 - Avatar, Name, Status, GR No. */}
          <div className="flex items-center justify-between px-4 py-3 rounded-lg h-12">
            {/* Left side - Avatar */}
            <div className="relative">
              <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Claimant" className="w-16 h-16 rounded-full object-cover" />
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
            </div>
            
            {/* Middle section - Claimant Information */}
            <div className="flex-1 ml-4">
              <div className="font-bold text-gray-900 text-xs mb-1">Dipak Krishna Maloo</div>
              <div className="text-gray-500 text-xs mb-1">Back Office</div>
              <div className="text-red-600 font-semibold text-xs">Unassigned</div>
            </div>
            
            {/* Vertical Divider */}
            <div className="w-px h-12 bg-gray-300 mx-4"></div>
            
            {/* Right side - GR No. */}
            <div className="text-right">
              <div className="text-gray-500 text-xs">GR No.</div>
              <div className="text-blue-600 font-medium text-xs">{id || 'IN11-1514-1545-0000'}</div>
            </div>
          </div>

          {/* Section 2 - Claim Amount and Details */}
          <div className="flex items-center px-4 py-3 rounded-lg h-12 relative">
            {/* Details Label */}
            <div className="absolute left-0 top-0 bottom-0 bg-white border border-blue-600 flex items-center justify-center" style={{ width: '23px', height: '48px', borderRadius: '4px', borderWidth: '1px' }}>
              <span className="text-blue-600 transform -rotate-90 whitespace-nowrap" style={{ fontFamily: 'Ubuntu Sans', fontWeight: 600, fontStyle: 'normal', fontSize: '12px', lineHeight: '100%', letterSpacing: '0%', textAlign: 'center', verticalAlign: 'middle' }}>Details</span>
            </div>
            {/* Claim Information */}
            <div className="flex flex-col justify-center items-start ml-5 flex-1">
              <div className="font-bold text-gray-900 text-base mb-1">₹ 250,000</div>
              <div className="text-gray-700 text-xs mb-0.5">Collision - Damage</div>
              <div className="text-gray-700 text-xs mb-0.5">Electronic Parts-Variable Capacitors</div>
              <div className="text-gray-700 text-xs">Durgapur, West Bengal</div>
            </div>
          </div>

          {/* Section 3 - Insurer Information and Action Buttons */}
          <div className="flex items-center justify-between px-4 py-3 rounded-lg h-12 relative">
            {/* Insurer Label */}
            <div className="absolute left-0 top-0 bottom-0 bg-white border border-blue-600 flex items-center justify-center" style={{ width: '23px', height: '48px', borderRadius: '4px', borderWidth: '1px' }}>
              <span className="text-blue-600 transform -rotate-90 whitespace-nowrap" style={{ fontFamily: 'Ubuntu Sans', fontWeight: 600, fontStyle: 'normal', fontSize: '12px', lineHeight: '100%', letterSpacing: '0%', textAlign: 'center', verticalAlign: 'middle' }}>Insurer</span>
            </div>
            
            {/* Left Component - Insurer Information */}
            <div className="flex flex-col justify-center ml-5 flex-1">
              <div className="font-bold text-gray-900 text-xs mb-1">Reliance General Insurance Co Ltd</div>
              <div className="text-gray-700 text-xs mb-1">Jupiter International Ltd</div>
              <div className="text-blue-600 font-medium text-xs">Marine Cargo</div>
            </div>

            
          </div>
        </div>
      </div>

      {/* Progress Timeline */}
      <div className="bg-white rounded-xl shadow p-6 mb-8">
        <div className="flex items-center justify-between gap-2">
          {currentSteps.map((step, idx) => {
            const stageMap = {
              'Appointment': 'appointment',
              'Surveyor': 'surveyor',
              'JIR': 'jir',
              'ILA Process': 'ila-process',
              'LOR Process': 'lor-process',
              'Assessment': 'assessment',
              'Consent': 'consent',
              'FSR': 'fsr',
              'Invoice': 'invoice',
              'BBND/DBND': 'bbnd-dbnd',
              'Delivery': 'delivery',
              'Reconciliation': 'reconciliation',
              'Closed': 'closed'
            };
            
            const stageKey = stageMap[step.label];
            const isClickable = step.status === 'completed' || step.status === 'current';
            
            return (
              <div 
                key={step.label} 
                className="flex flex-col items-center flex-1 relative cursor-pointer"
                onClick={() => {
                  if (stageKey) {
                    navigateToStage(stageKey);
                  }
                }}
              >
                <div className={`w-10 h-10 flex items-center justify-center rounded-full border mb-2 relative z-10 ${
                  step.status === 'completed' 
                    ? 'border-green-500 bg-green-50 text-green-600' 
                    : step.status === 'current'
                    ? 'border-blue-600 bg-blue-50 text-blue-600'
                    : 'border-gray-300 bg-gray-100 text-gray-400'
                } ${isClickable ? 'hover:scale-110 transition-transform' : ''}`}>
                  {step.status === 'completed' ? (
                    <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  ) : step.status === 'current' ? (
                    <div className="w-5 h-5 flex items-center justify-center" style={{ filter: 'invert(31%) sepia(91%) saturate(5064%) hue-rotate(210deg) brightness(88%) contrast(103%)' }}>
                      {step.icon}
                    </div>
                  ) : (
                    step.icon
                  )}
                </div>
                <div className="text-center relative z-10" style={{
                  fontFamily: 'Ubuntu Sans',
                  fontWeight: 500,
                  fontStyle: 'Medium',
                  fontSize: '13px',
                  lineHeight: '100%',
                  letterSpacing: '0%',
                  textAlign: 'center',
                  verticalAlign: 'middle',
                  color: step.status === 'completed' ? '#10B981' : (step.status === 'current' ? '#3B82F6' : 'var(--Text-Colot, rgba(58, 58, 58, 1))')
                }}>
                  {step.label}
                  {/* {step.status === 'current' && step.label === 'JIR' && (
                    <div className="mt-2">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: '60%' }}></div>
                      </div>
                    </div>
                  )} */}
                </div>
                {idx < currentSteps.length - 1 && (
                  <div className="absolute left-1/2 right-[-50%] top-5 h-px z-0" style={{ 
                    backgroundImage: step.status === 'completed' ? 'none' : 'repeating-linear-gradient(to right, rgb(203, 212, 225) 0px, rgb(203, 212, 225) 4px, transparent 4px, transparent 8px)',
                    backgroundColor: step.status === 'completed' ? '#10B981' : 'transparent'
                  }} />
                )}
              </div>
            );
          })}
        </div>
      </div>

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
        <div className="bg-white rounded-xl shadow p-8 mb-6 w-full">
          {!selectedSurveyor ? (
            /* Integrated Surveyor Assignment Content - Properly aligned like image 2 */
            <div className="surveyor-assignment-container space-y-8 -mr-8">
              {/* Header */}
              <div className="surveyor-assignment-header mb-6">
                <h2 className="surveyor-assignment-title text-gray-700 text-left" style={{ fontFamily: 'Ubuntu Sans', fontWeight: 600, fontStyle: 'normal', fontSize: '18px', lineHeight: '30px', letterSpacing: '0%' }}>Assign a New Surveyor</h2>
              </div>
              
              {/* Filters */}
              <div className="surveyor-assignment-filters flex items-center gap-3 mb-6">
                <div className="surveyor-zone-select-container relative" style={{ width: '163px', height: '40px' }}>
                  <select 
                    className="surveyor-zone-select rounded px-3 py-2 w-full h-full appearance-none" 
                    style={{ borderRadius: '6px', border: '1px solid rgba(203, 203, 203, 1)', color: 'rgba(82, 82, 82, 1)', fontFamily: 'Ubuntu Sans', fontWeight: 400, fontStyle: 'normal', fontSize: '14px', lineHeight: '100%', letterSpacing: '0%', verticalAlign: 'middle', paddingRight: '30px' }}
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
                <div className="surveyor-city-select-container relative" style={{ width: '147px', height: '40px' }}>
                  <select 
                    className="surveyor-city-select rounded px-3 py-2 w-full h-full appearance-none" 
                    style={{ borderRadius: '6px', border: '1px solid rgba(203, 203, 203, 1)', color: 'rgba(82, 82, 82, 1)', fontFamily: 'Ubuntu Sans', fontWeight: 400, fontStyle: 'normal', fontSize: '14px', lineHeight: '100%', letterSpacing: '0%', verticalAlign: 'middle', paddingRight: '30px' }}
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
                <div className="surveyor-date-container relative" style={{ width: '122px', height: '40px' }}>
                  <input 
                    type="date" 
                    className="surveyor-date-input rounded px-3 py-2 w-full h-full appearance-none" 
                    style={{ width: '122px', height: '40px', borderRadius: '6px', border: '1px solid rgba(203, 203, 203, 1)', color: 'rgba(82, 82, 82, 1)', fontFamily: 'Ubuntu Sans', fontWeight: 400, fontStyle: 'normal', fontSize: '14px', lineHeight: '100%', letterSpacing: '0%', verticalAlign: 'middle', paddingRight: '30px' }} 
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
                <div className="surveyor-time-container relative" style={{ width: '120px', height: '40px' }}>
                  <input 
                    type="time" 
                    className="surveyor-time-input rounded px-3 py-2 w-full h-full appearance-none" 
                    style={{ width: '120px', height: '40px', borderRadius: '6px', border: '1px solid rgba(203, 203, 203, 1)', color: 'rgba(82, 82, 82, 1)', fontFamily: 'Ubuntu Sans', fontWeight: 400, fontStyle: 'normal', fontSize: '14px', lineHeight: '100%', letterSpacing: '0%', verticalAlign: 'middle', paddingRight: '30px' }} 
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
                <div className="surveyor-search-container flex items-center gap-2">
                  <input 
                    type="text" 
                    className="surveyor-search-input rounded px-3 py-2 w-full h-full appearance-none" 
                    style={{ width: '192px', height: '40px', borderRadius: '6px', border: '1px solid rgba(203, 203, 203, 1)', color: 'rgba(82, 82, 82, 1)', fontFamily: 'Ubuntu Sans', fontWeight: 400, fontStyle: 'normal', fontSize: '14px', lineHeight: '100%', letterSpacing: '0%', verticalAlign: 'middle' }} 
                    placeholder="Search surveyors..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  <button 
                    className="surveyor-search-btn flex items-center justify-center bg-white border border-blue-700" 
                    style={{ width: '37px', height: '37px', borderRadius: '6px' }}
                    onClick={() => setSearchTerm('')}
                  >
                    <FiSearch className="text-blue-700" style={{ width: '20px', height: '20px', top: '10px', left: '16px', opacity: 1 }} />
                  </button>
                </div>
                {/* Clear Filters Button */}
                {(selectedZone || selectedCity || searchTerm) && (
                  <button 
                    onClick={clearFilters}
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium px-3 py-2 border border-blue-600 rounded hover:bg-blue-50"
                  >
                    Clear Filters
                  </button>
                )}
              </div>
              
              {/* Surveyor List */}
              <div className="surveyor-list-container divide-y divide-gray-200 bg-white rounded-lg border border-gray-200">
                {filteredSurveyors.length > 0 ? (
                  filteredSurveyors.map((s, idx) => (
                    <div key={s.id} className="surveyor-list-item flex items-center py-2 px-2 hover:bg-gray-50">
                      <img src={s.avatar} alt={s.name} className="surveyor-avatar w-12 h-12 rounded-full object-cover border-2 border-white shadow mr-4" />
                      <div className="surveyor-details flex-1 flex items-center gap-44">
                        <div className="surveyor-name-role flex flex-col min-w-[140px] items-start">
                          <span className="surveyor-name font-semibold text-sm text-gray-800" style={{
                            fontFamily: 'Ubuntu Sans',
                            fontWeight: 600,
                            fontStyle: 'SemiBold',
                            fontSize: '16px',
                            lineHeight: '100%',
                            letterSpacing: '0%',
                            verticalAlign: 'middle'
                          }}>{s.name}</span>
                          <span className="surveyor-role text-xs text-gray-500">{s.role}</span>
                        </div>
                        <div className="surveyor-distance-location min-w-[180px] flex flex-col items-start">
                          <span className="surveyor-distance-text" style={{
                            color: 'var(--Primary-Color, rgba(0, 89, 223, 1))',
                            fontFamily: 'Ubuntu Sans',
                            fontWeight: 600,
                            fontStyle: 'SemiBold',
                            fontSize: '16px',
                            lineHeight: '100%',
                            letterSpacing: '0%',
                            verticalAlign: 'middle'
                          }}>{s.distance}</span>
                          <span className="surveyor-location-text text-xs text-gray-500">{s.location}</span>
                        </div>
                        {/* <div className="surveyor-fee min-w-[80px] flex flex-col items-start">
                          <span className="surveyor-fee-text text-sm text-gray-600">Fee</span>
                          <span className="surveyor-fee-amount font-semibold text-sm text-gray-800">{s.fee}</span>
                        </div> */}
                      </div>
                      <button 
                        className="surveyor-assign-btn border border-blue-600 text-blue-600 px-6 py-2 rounded font-semibold hover:bg-blue-50 transition text-sm mr-12"
                        onClick={() => handleAssignSurveyor(s)}
                      >
                        Assign
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="py-8 text-center">
                    <div className="text-gray-500 text-lg mb-2">No surveyors found</div>
                    <div className="text-gray-400 text-sm mb-4">
                      {selectedZone || selectedCity || searchTerm 
                        ? "Try adjusting your filters or search terms"
                        : "No surveyors are currently available"
                      }
                    </div>
                    {(selectedZone || selectedCity || searchTerm) && (
                      <button 
                        onClick={clearFilters}
                        className="text-blue-600 hover:text-blue-800 text-sm font-medium px-4 py-2 border border-blue-600 rounded hover:bg-blue-50"
                      >
                        Clear All Filters
                      </button>
                    )}
                  </div>
                )}
              </div>
              
              {/* Next Stage Button */}
              <div className="surveyor-submit-container flex justify-center pt-8">
                <button 
                  className="surveyor-submit-btn bg-blue-600 text-white px-10 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors text-base"
                  onClick={() => handleSubmit('surveyor')}
                >
                  Next Stage
                </button>
              </div>
            </div>
          ) : (
            /* Show Selected Surveyor Card */
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-800">Selected Surveyor</h3>
                  <button 
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                    onClick={() => setSelectedSurveyor(null)}
                  >
                    Change Surveyor
                  </button>
                </div>
                <div className="flex items-center gap-4">
                  <img src={selectedSurveyor.avatar} alt={selectedSurveyor.name} className="w-16 h-16 rounded-full object-cover" />
                  <div className="flex-1">
                    <div className="font-semibold text-lg mb-2">{selectedSurveyor.name}</div>
                    <div className="space-y-1 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <BsTelephone size={14} />
                        <span>{selectedSurveyor.phone}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <BsEnvelope size={14} />
                        <span>{selectedSurveyor.email}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <BsGeoAlt size={14} />
                        <span>{selectedSurveyor.location}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-500">Fee</div>
                    <div className="font-semibold text-lg">{selectedSurveyor.fee}</div>
                  </div>
                </div>
              </div>
              
              {/* Next Stage Button */}
              <div className="flex justify-center">
                <button 
                  className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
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