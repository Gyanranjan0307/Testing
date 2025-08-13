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
import BuildIcon from '../../assets/build.svg';
import PhoneIcon from '../../assets/phone.svg';
import EmailIcon from '../../assets/em.svg';
import LocationIcon from '../../assets/loc.svg';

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

const VerticalLabel = ({ text, width, height }) => (
  <div style={{
    writingMode: 'vertical-rl',
    textOrientation: 'mixed',
    padding: width || height ? 0 : '6px 8px',
    border: '1px solid #0d6efd',
    borderRadius: '4px',
    color: '#0d6efd',
    fontWeight: '600',
    fontSize: '12px',
    width: width ? `${width}px` : undefined,
    height: height ? `${height}px` : '80px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 1,
    userSelect: 'none',
    cursor: 'pointer',
    margin: '0 8px',
  }}>
    <span style={{ display: 'inline-block', transform: 'rotate(180deg)' }}>{text}</span>
  </div>
);

const ContactItem = ({ icon, children }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '12px', color: '#555' }}>
    <span role="img" aria-label="icon">{icon}</span>
    {children}
  </div>
);

const InfoCell = ({ label, value, children }) => {
  // Define the labels that need special styling
  const specialLabels = [
    'GR Owner', 'GR No.', 'Closing Date', 'Insured', 'Branch', 
    'Policy Type', 'COL', 'Insurer Office', 'Policy Department', 
    'Broker Claim No.', 'Insurer Claim No.', 'Pipeline', 'Broker Office', 
    'Stage', 'NOL', 'Amount'
  ];
  
  const isSpecialLabel = specialLabels.includes(label);
  
  return (
    <div style={{ marginBottom: 12, maxWidth: '220px' }}>
      <div style={{ 
        fontSize: isSpecialLabel ? '13px' : '12px', 
        color: '#888', 
        marginBottom: 6, 
        fontWeight: isSpecialLabel ? '700' : '600',
        fontFamily: isSpecialLabel ? 'Ubuntu Sans' : 'inherit',
        fontStyle: isSpecialLabel ? 'normal' : 'inherit',
        lineHeight: isSpecialLabel ? '100%' : 'inherit',
        letterSpacing: isSpecialLabel ? '0%' : 'inherit',
        verticalAlign: isSpecialLabel ? 'middle' : 'inherit'
      }}>{label}</div>
      {typeof value === 'string' ? (
        <div style={{ fontSize: 14 }}>{value}</div>
      ) : value}
      {children}
    </div>
  );
};

const ClaimDetailsPage = () => {
  const navigate = useNavigate();
  const { id, stage, tab } = useParams();
  
  // Initialize state from URL parameters or defaults
  const [activeTab, setActiveTab] = useState(tab || 'single-pager');
  const [currentStage, setCurrentStage] = useState(stage || 'surveyor');
  const [showAssignSurveyor, setShowAssignSurveyor] = useState(false);
  const [selectedSurveyor, setSelectedSurveyor] = useState(null);
  const [isCollapsed, setIsCollapsed] = useState(false);
  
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
      {/* New Claim Details Layout */}
      <div className="bg-white rounded-xl shadow p-6 mb-8" style={{ position: 'relative', paddingTop: 56, paddingBottom: isCollapsed ? 0 : undefined, height: isCollapsed ? '148px' : undefined, minHeight: isCollapsed ? undefined : '600px' }}>
        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '6px', backgroundColor: '#EF4444', borderTopLeftRadius: '8px', borderBottomLeftRadius: '8px' }} />
        <div style={{ position: 'absolute', top: 8, left: 16, fontFamily: 'Ubuntu Sans', fontWeight: 700, fontSize: 16, lineHeight: '30px', letterSpacing: 0, color: '#3A3A3A' }}>Claim Details</div>
        <div style={{ position: 'absolute', left: 16, right: 16, top: 40, height: '1px', backgroundColor: '#E5E7EB', zIndex: 2 }} />
        
        {/* Top Section */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 24, borderBottom: isCollapsed ? 'none' : '1px solid #ccc', paddingBottom: isCollapsed ? 0 : 12, marginBottom: isCollapsed ? 0 : 16 }}>
          
          {/* Profile */}
          <div style={{ display: 'flex',background: "red", alignItems: 'center', flex: '1 1 30%' }}>
            <img src="https://i.pravatar.cc/50?img=5" alt="Profile" style={{ borderRadius: '50%', marginRight: 12 }} />
            <div>
              <div style={{ fontFamily: 'Ubuntu Sans', fontWeight: 600, fontSize: 14, lineHeight: '100%', letterSpacing: 0, verticalAlign: 'middle' }}>Dipakbhai Krishna Madhasiya</div>
              <div style={{ fontFamily: 'Ubuntu Sans', fontWeight: 500, fontSize: 12, lineHeight: '100%', letterSpacing: 0, verticalAlign: 'middle', color: 'rgba(115, 115, 115, 1)' }}>Back Office</div>
              <div style={{ fontWeight: 'bold', fontSize: 12, color: '#c82333' }}>Unassigned</div>
            </div>
          </div>
          
          {/* GR No */}
          <div style={{ flex: '1 1 15%', background: "orange", borderLeft: '1px solid #ccc', paddingLeft: 16, marginLeft: 16, borderRight: '1px solid #ccc', paddingRight: 0, marginRight: 0 }}>
            <div style={{ fontWeight: '600', fontSize: 12, marginBottom: 6 }}>GR No.</div>
            <a href="#!" style={{ color: '#0d6efd', textDecoration: 'underline', fontWeight: '600' }}>IN11-1514-1545-0000</a>
          </div>
          
          {/* Details vertical label */}
          <VerticalLabel text="Details" width={23} height={74} />
          
          {/* Claim info */}
          <div style={{ flex: '2 1 30%', padding: '0 16px', borderRight: '1px solid #ccc' }}>
            <div style={{ fontWeight: '700', fontSize: 16 }}>₹ 250,000</div>
            <div style={{ fontWeight: '700', fontSize: 14, marginBottom: 6 }}>Collision - Damage</div>
            <div style={{ fontSize: 12, color: '#555' }}>Electronic Parts-Variable Capacitors & Others</div>
            <div style={{ fontSize: 12, color: '#555' }}>Durgapur, West Bengal</div>
          </div>
          
          {/* Insurer vertical label */}
          <VerticalLabel text="Insurer" width={23} height={74} />
          
          {/* Insurer info */}
          <div style={{ flex: '1 1 30%' }}>
            <div style={{ fontWeight: '600', fontSize: 14 }}>Reliance General Insurance Co Ltd</div>
            <div style={{ fontSize: 12, color: '#666', marginBottom: 6 }}>Jupiter International Ltd</div>
            <a href="#!" style={{ color: '#0d6efd', textDecoration: 'underline', fontSize: 12 }}>Marin Cargo</a>
          </div>
          
          {/* Edit and collapse buttons */}
          <div style={{ position: 'absolute', top: 8, right: 16, position: 'absolute', zIndex: 3, width: 105, height: 28 }}>
            <button style={{ 
              background: 'white', 
              border: '1px solid #3B82F6', 
              borderRadius: '4px',
              cursor: 'pointer', 
              fontSize: 14,
              padding: '0 8px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              color: '#3B82F6',
              fontWeight: '500',
              width: '69px',
              height: '28px',
              position: 'absolute',
              left: 0,
              top: 0
            }} title="Edit">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M11 4H4C3.46957 4 2.96086 4.21071 2.58579 4.58579C2.21071 4.96086 2 5.46957 2 6V20C2 20.5304 2.21071 21.0391 2.58579 21.4142C2.96086 21.7893 3.46957 22 4 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V13" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M18.5 2.50023C18.8978 2.1025 19.4374 1.87891 20 1.87891C20.5626 1.87891 21.1022 2.1025 21.5 2.50023C21.8978 2.89795 22.1214 3.43757 22.1214 4.00023C22.1214 4.56288 21.8978 5.1025 21.5 5.50023L12 15.0002L8 16.0002L9 12.0002L18.5 2.50023Z" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Edit
            </button>
            <button style={{ 
              background: 'white', 
              border: '1px solid #3B82F6', 
              borderRadius: '4px',
              cursor: 'pointer', 
              fontSize: 16,
              padding: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#3B82F6',
              width: '28px',
              height: '28px',
              position: 'absolute',
              left: 77,
              top: 0
            }} title="Collapse" onClick={() => setIsCollapsed(prev => !prev)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                {isCollapsed ? (
                  <path d="M18 15L12 9L6 15" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                ) : (
                  <path d="M6 9L12 15L18 9" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                )}
              </svg>
          </button>
        </div>
          
        </div>
        
        {!isCollapsed && (
        /* Company and Insured Details */
        <div style={{ display: 'flex', gap: 24, marginBottom: 32 }}>
          
          {/* Company details */}
          <div style={{ flex: 1, borderRight: '1px solid #ccc', paddingRight: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
              <span style={{ fontFamily: 'Ubuntu Sans', fontWeight: 700, fontSize: 16, lineHeight: '100%', letterSpacing: 0, verticalAlign: 'middle' }}>Company Details</span>
              {/* <button style={{ cursor: 'pointer', background: 'none', border: 'none', fontSize: 16, color: '#0d6efd' }} title="Edit">✎</button> */}
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              <img src="https://i.pravatar.cc/40?img=7" alt="Company" style={{ 
                width: '36px', 
                height: '36px', 
                borderRadius: '50%',
                opacity: 1,
                border: '1px solid #ccc'
              }} />
              <div>
                <div style={{ fontFamily: 'Ubuntu Sans', fontWeight: 700, fontSize: 14, lineHeight: '100%', letterSpacing: 0, verticalAlign: 'middle' }}>Nirmal Kumar Sukla</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '14px', color: '#555', fontFamily: 'Ubuntu Sans', fontWeight: 500, lineHeight: '100%', letterSpacing: 0, verticalAlign: 'middle', marginTop: 4 }}>
                  <img src={BuildIcon} alt="Building" style={{ width: '16px', height: '16px' }} />
                  MB Son, Mumbai Central Branch
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '14px', color: '#555', fontFamily: 'Ubuntu Sans', fontWeight: 500, lineHeight: '100%', letterSpacing: 0, verticalAlign: 'middle', marginTop: 4 }}>
                  <img src={PhoneIcon} alt="Phone" style={{ width: '16px', height: '16px' }} />
                  95625 56562
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '14px', color: '#555', fontFamily: 'Ubuntu Sans', fontWeight: 500, lineHeight: '100%', letterSpacing: 0, verticalAlign: 'middle', marginTop: 4 }}>
                  <img src={EmailIcon} alt="Email" style={{ width: '16px', height: '16px' }} />
                  nirmalsskla@example.com
                </div>
            </div>
            </div>
          </div>

          {/* Insured details */}
          <div style={{ flex: 1, paddingLeft: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
              <span style={{ fontFamily: 'Ubuntu Sans', fontWeight: 700, fontSize: 16, lineHeight: '100%', letterSpacing: 0, verticalAlign: 'middle' }}>Insured Details</span>
              {/* <button style={{ cursor: 'pointer', background: 'none', border: 'none', fontSize: 16, color: '#0d6efd' }} title="Edit">✎</button> */}
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              <img src="https://i.pravatar.cc/40?img=8" alt="Insured" style={{ 
                width: '36px', 
                height: '36px', 
                borderRadius: '50%',
                opacity: 1,
                border: '1px solid #ccc'
              }} />
              <div>
                <div style={{ fontFamily: 'Ubuntu Sans', fontWeight: 700, fontSize: 14, lineHeight: '100%', letterSpacing: 0, verticalAlign: 'middle' }}>Kamlesh Sahoo</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '14px', color: '#555', fontFamily: 'Ubuntu Sans', fontWeight: 500, lineHeight: '100%', letterSpacing: 0, verticalAlign: 'middle', marginTop: 4 }}>
                  <img src={PhoneIcon} alt="Phone" style={{ width: '16px', height: '16px' }} />
                  52656 02366
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '14px', color: '#555', fontFamily: 'Ubuntu Sans', fontWeight: 500, lineHeight: '100%', letterSpacing: 0, verticalAlign: 'middle', marginTop: 4 }}>
                  <img src={EmailIcon} alt="Email" style={{ width: '16px', height: '16px' }} />
                  kam2656@example.com
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '14px', color: '#555', fontFamily: 'Ubuntu Sans', fontWeight: 500, lineHeight: '100%', letterSpacing: 0, verticalAlign: 'middle', marginTop: 4 }}>
                  <img src={LocationIcon} alt="Location" style={{ width: '16px', height: '16px' }} />
                  255B M.G. Road, Kolkata 700018
                </div>
              </div>
            </div>
          </div>

            </div>
        )}
        
        {/* Line separator */}
        {!isCollapsed && (
          <div style={{ height: '1px', backgroundColor: '#E5E7EB', marginBottom: 24 }} />
        )}
        
        {/* GR Information */}
        {!isCollapsed && (
        <div>
          <h3 style={{ margin: 0, marginBottom: 16, fontFamily: 'Ubuntu Sans', fontWeight: 700, fontSize: 16, lineHeight: '100%', letterSpacing: 0, verticalAlign: 'middle' }}>GR Information</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', fontSize: 14, color: '#444' }}>
            
            <InfoCell label="GR Owner" value="Dipak Krishna Maloo" />
            <InfoCell label="GR No." value="IN11-1514-1545-0000" />
            <InfoCell label="Closing Date" value="30/7/2025" />
            <InfoCell label="Amount" value="₹ 250,000" >
              {/* <div style={{ marginTop: 4, display: 'flex', gap: 8 }}>
                <button title="Edit" style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#0d6efd' }}>✎</button>
                <button title="Save" style={{ border: 'none', background: 'none', cursor: 'pointer', color: 'green' }}>💾</button>
            </div> */}
            </InfoCell>
            
            <InfoCell label="Insured" value="Reliance General Insurance Co Ltd" />
            <InfoCell label="Branch" value="Jupiter International Ltd" />
            {/* <InfoCell label="Policy Type" value={<><span>Marin Cargo</span> <span style={{color: 'green', marginLeft: 4}}>✔</span></>} /> */}
            <InfoCell label="Stage" value={<span style={{ backgroundColor: '#f8d7da', color: '#721c24', borderRadius: 16, padding: '2px 12px', fontWeight: '600' }}>Unassigned</span>} />
            
            <InfoCell label="NOL" value="Damage" />
            <InfoCell label="COL" value="Collision" />
            <InfoCell label="Insurer Office" value="Vasai, Mumbai" />
            <InfoCell label="Broker Office" value="Navagam, Mumbai" />
            
            <InfoCell label="Insurer Claim No." value="66466/912656/3589" />
            <InfoCell label="Broker Claim No." value="996666357900001" />
            <InfoCell label="Policy Department" value="--" />
            <InfoCell label="Pipeline" value="Standard" />
            
          </div>
        </div>
        )}
        
      </div>

      {/* Progress Timeline */}
      <Timeline
        steps={currentSteps}
        onStageClick={navigateToStage}
      />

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

      {/* Assign Surveyor Modal */}
      {showAssignSurveyor && (
        <AssignSurveyorPage onSurveyorSelected={handleSurveyorSelected} />
      )}
    </div>
  )
}

export default ClaimDetailsPage 