import React, { useState } from 'react';
import editIcon from '../../assets/edit.svg';
import deleteIcon from '../../assets/Delete.svg';

const initialSharedWith = [
  { person: '', archived: false, inspected: false },
];
// const initialProducts = [
//   { product: '', item: '', date: '', salvage: '', location: '', productID: '' },
// ];

export default function AssignmentCreate() {
  // const [formStatus, setFormStatus] = useState(true);
  const [sharedWith, setSharedWith] = useState(initialSharedWith);
  //  const [products, setProducts] = useState(initialProducts);
  const [companyDetailsExpanded, setCompanyDetailsExpanded] = useState(true);
  const [appointedByExpanded, setAppointedByExpanded] = useState(true);
  const [addressDetailExpanded, setAddressDetailExpanded] = useState(true);
  const [sitePersonDetailsExpanded, setSitePersonDetailsExpanded] = useState(true);
  const [sharedWithExpanded, setSharedWithExpanded] = useState(true);
  const [productsExpanded, setProductsExpanded] = useState(true);

  // Handlers for Shared With
  //  const addSharedWith = () => setSharedWith([...sharedWith, { person: '', archived: false, inspected: false }]);
  const removeSharedWith = idx => setSharedWith(sharedWith.filter((_, i) => i !== idx));
  // const updateSharedWith = (idx, key, value) => {
  //    setSharedWith(sharedWith.map((row, i) => i === idx ? { ...row, [key]: value } : row));
  //  };

  // Handlers for Products
  // const addProduct = () => setProducts([...products, { product: '', item: '', date: '', salvage: '', location: '', productID: '' }]);
  // const removeProduct = idx => setProducts(products.filter((_, i) => i !== idx));
  // const updateProduct = (idx, key, value) => {
  //   setProducts(products.map((row, i) => i === idx ? { ...row, [key]: value } : row));
  // };

  return (
    <div 
      className="min-h-screen px-6 py-4 font-sans"
      style={{
        background: 'rgba(255, 255, 255, 1)'
      }}
    >
      {/* Main Title - Moved to top */}
      <div className="claim-section-header mb-4" style={{fontSize: '20px'}}>Create Assignment Form</div>
      
      {/* Header */}
      <div 
        className="flex items-center justify-between pb-2 mb-4"
        style={{
          borderBottomStyle: 'solid'
        }}
      >
        <div className="flex items-center gap-4">
          <div className="font-['Ubuntu_Sans'] font-bold text-[14px] leading-[100%] tracking-[0%] align-middle text-[rgba(58,58,58,1)]">
            Clone Form
          </div>
          
          {/* Clone Form Section */}
          <div className="flex items-center gap-3">
            <input 
              type="text" 
              className="focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              style={{
                width: '314px',
                height: '28px',
                left: '86px',
                borderWidth: '1px',
                gap: '61px',
                paddingTop: '5px',
                paddingRight: '8px',
                paddingBottom: '5px',
                paddingLeft: '8px',
                borderRadius: '5px',
                border: '1px solid rgba(203, 203, 203, 1)'
              }}
              placeholder=""
            />
            <button 
              className="transition-colors"
              style={{
                width: '49px',
                height: '28px',
                angle: '0deg',
                opacity: 1,
                gap: '8px',
                paddingTop: '4px',
                paddingRight: '8px',
                paddingBottom: '4px',
                paddingLeft: '8px',
                borderRadius: '4px',
                backgroundColor: 'rgba(0, 89, 223, 1)',
                fontFamily: 'Ubuntu Sans',
                fontWeight: 600,
                fontStyle: 'SemiBold',
                fontSize: '12px',
                lineHeight: '20px',
                letterSpacing: '0%',
                color: 'rgba(255, 255, 255, 1)'
              }}
            >
              Clone
            </button>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          {/* <span 
            className="mr-1"
            style={{
              fontFamily: 'Ubuntu Sans',
              fontWeight: 700,
              fontStyle: 'Bold',
              fontSize: '14px',
              lineHeight: '100%',
              letterSpacing: '0%',
              verticalAlign: 'middle',
              color: 'rgba(58, 58, 58, 1)'
            }}
          >
            Form Status
          </span> */}
          {/* <button
            type="button"
            aria-pressed={formStatus}
            onClick={() => setFormStatus(!formStatus)}
            className="relative inline-flex items-center transition-colors focus:outline-none"
            style={{
              width: '53px',
              height: '22px',
              angle: '0deg',
              opacity: 1,
              borderWidth: '1px',
              borderRadius: '15px',
              backgroundColor: formStatus ? 'var(--Success-Color, rgba(10, 173, 70, 1))' : 'rgba(229, 231, 235, 1)',
              border: formStatus ? '1px solid var(--Success-Color, rgba(10, 173, 70, 1))' : '1px solid rgba(229, 231, 235, 1)',
              color: 'white',
              fontFamily: 'Ubuntu Sans',
              fontWeight: 700,
              fontSize: '10px',
              textTransform: 'uppercase'
            }}
          >
            <span className="ml-2">{formStatus ? 'ON' : 'OFF'}</span>
            <span
              className="absolute right-1 w-4 h-4 bg-white rounded-full shadow transition-transform"
              style={{
                transform: formStatus ? 'translateX(0)' : 'translateX(-20px)',
                border: '1px solid var(--Success-Color, rgba(10, 173, 70, 1))'
              }}
            />
          </button> */}
        </div>
      </div>
  
      {/* Form */}
      <form className="space-y-6">
        {/* Company Details */}
        <section className="bg-white mb-2 rounded-t-xl border border-[rgba(221,224,230,1)]">
          {/* Header */}
          <div 
            className="flex items-center justify-between cursor-pointer p-4 bg-[rgba(239,244,251,1)] border-b border-[rgba(203,203,203,1)] rounded-t-xl"
            onClick={() => setCompanyDetailsExpanded(!companyDetailsExpanded)}
          >
            <div className="font-['Ubuntu_Sans'] font-bold text-base leading-[30px] text-[var(--Text-Color,rgba(58,58,58,1))] m-0">Company Details</div>
            <svg 
              className={`w-5 h-5 text-gray-600 transition-transform ${companyDetailsExpanded ? 'rotate-180' : ''}`}
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
          
          {/* Content */}
          {companyDetailsExpanded && (
            <div className="p-4">
              <div className="grid grid-cols-2 gap-6">
                {/* Left Column */}
                <div className="space-y-4">
                  <div>
                    <label className="font-['Ubuntu_Sans'] font-bold text-sm leading-[100%] tracking-[0%] align-middle text-left block mb-2">Company Name<span className="text-red-500">*</span></label>
                    <input className="w-full h-9 border border-[rgba(203,203,203,1)] rounded px-3 py-2 bg-white font-['Ubuntu_Sans'] text-sm" />
                  </div>
                  <div>
                    <label className="font-['Ubuntu_Sans'] font-bold text-sm leading-[100%] tracking-[0%] align-middle text-left block mb-2">Nature Of Survey<span className="text-red-500">*</span></label>
                    <input className="w-full h-9 border border-[rgba(203,203,203,1)] rounded px-3 py-2 bg-white font-['Ubuntu_Sans'] text-sm" />
                  </div>
                  <div>
                    <label className="font-['Ubuntu_Sans'] font-bold text-sm leading-[100%] tracking-[0%] align-middle text-left block mb-2">Type Of Claim<span className="text-red-500">*</span></label>
                    <div className="flex items-center gap-6 mt-2">
                      <label className="flex items-center">
                        <input type="radio" name="claimType" className="mr-2" />
                        <span className="font-['Ubuntu_Sans'] font-medium text-sm leading-5 tracking-[0%] align-middle">Survey</span>
                      </label>
                      <label className="flex items-center">
                        <input type="radio" name="claimType" className="mr-2" defaultChecked />
                        <span className="font-['Ubuntu_Sans'] font-medium text-sm leading-5 tracking-[0%] align-middle">Investigation</span>
                      </label>
                    </div>
                  </div>
                </div>
                
                {/* Right Column */}
                <div className="space-y-4">
                  <div>
                    <label className="font-['Ubuntu_Sans'] font-bold text-sm leading-[100%] tracking-[0%] align-middle text-left block mb-2">Branch Office<span className="text-red-500">*</span></label>
                    <select className="w-full h-9 border border-[rgba(203,203,203,1)] rounded px-3 py-2 bg-white font-['Ubuntu_Sans'] font-normal text-sm leading-[100%] tracking-[0%] align-middle text-[rgba(145,145,145,1)]">
                      <option value="" disabled selected>-- Select Branch Office --</option>
                    </select>
                  </div>
                  <div>
                    <label className="font-['Ubuntu_Sans'] font-bold text-sm leading-[100%] tracking-[0%] align-middle text-left block mb-2">Owner<span className="text-red-500">*</span></label>
                    <select className="w-full h-9 border border-[rgba(203,203,203,1)] rounded px-3 py-2 bg-white font-['Ubuntu_Sans'] font-normal text-sm leading-[100%] tracking-[0%] align-middle text-[rgba(145,145,145,1)]">
                      <option value="" disabled selected>-- Select Owner --</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>
        {/* Appointed By */}
        <section className="bg-white mb-2 rounded-t-xl border border-[rgba(221,224,230,1)]">
          {/* Header */}
          <div 
            className="flex items-center justify-between cursor-pointer p-4 bg-[rgba(239,244,251,1)] border-b border-[rgba(203,203,203,1)] rounded-t-xl"
            onClick={() => setAppointedByExpanded(!appointedByExpanded)}
          >
            <div className="font-['Ubuntu_Sans'] font-bold text-base leading-[30px] text-[var(--Text-Color,rgba(58,58,58,1))] m-0">Appointed By</div>
            <svg 
              className={`w-5 h-5 text-gray-600 transition-transform ${appointedByExpanded ? 'rotate-180' : ''}`}
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
          
          {/* Content */}
          {appointedByExpanded && (
            <div className="p-4">
              <div className="flex flex-wrap gap-2">
                <div className="flex-1 min-w-[45%]">
                  <label className="font-['Ubuntu_Sans'] font-bold text-sm leading-[100%] tracking-[0%] align-middle text-left block mb-2">Segment<span className="text-red-500">*</span></label>
                  <input className="w-full h-9 border border-[rgba(203,203,203,1)] rounded px-3 py-2 bg-white font-['Ubuntu_Sans'] text-sm" placeholder="Segment *" />
                </div>
                <div className="flex-1 min-w-[45%]">
                  <label className="font-['Ubuntu_Sans'] font-bold text-sm leading-[100%] tracking-[0%] align-middle text-left block mb-2">Customer Officer<span className="text-red-500">*</span></label>
                  <select className="w-full h-9 border border-[rgba(203,203,203,1)] rounded px-3 py-2 bg-white font-['Ubuntu_Sans'] font-normal text-sm leading-[100%] tracking-[0%] align-middle text-[rgba(145,145,145,1)]">
                    <option value="" disabled selected>Select Customer Officer</option>
                  </select>
                </div>
                <div className="flex-1 min-w-[45%]">
                  <label className="font-['Ubuntu_Sans'] font-bold text-sm leading-[100%] tracking-[0%] align-middle text-left block mb-2">Appointment Mail<span className="text-red-500">*</span></label>
                  <div className="flex gap-2">
                    <input className="flex-1 h-9 border border-[rgba(203,203,203,1)] rounded px-3 py-2 bg-white font-['Ubuntu_Sans'] text-sm" type="file" />
                    <button className="border border-[rgba(0,89,223,1)] bg-[rgba(239,244,251,1)] font-['Ubuntu_Sans'] font-semibold text-sm leading-5 text-[rgba(0,89,223,1)] cursor-pointer transition-colors px-3 py-1 rounded">Preview</button>
                  </div>
                </div>
                <div className="flex-1 min-w-[45%]">
                  <label className="font-['Ubuntu_Sans'] font-bold text-sm leading-[100%] tracking-[0%] align-middle text-left block mb-2">Date of Appointment<span className="text-red-500">*</span></label>
                  <select className="w-full h-9 border border-[rgba(203,203,203,1)] rounded px-3 py-2 bg-white font-['Ubuntu_Sans'] font-normal text-sm leading-[100%] tracking-[0%] align-middle text-[rgba(145,145,145,1)]">
                    <option value="" disabled selected>Select Date of Appointment</option>
                  </select>
                </div>
                <div className="flex-1 min-w-[45%]">
                  <label className="font-['Ubuntu_Sans'] font-bold text-sm leading-[100%] tracking-[0%] align-middle text-left block mb-2">Date of Intimation<span className="text-red-500">*</span></label>
                  <input className="w-full h-9 border border-[rgba(203,203,203,1)] rounded px-3 py-2 bg-white font-['Ubuntu_Sans'] text-sm" type="date" placeholder="Date of Intimation" />
                </div>
                <div className="flex-1 min-w-[45%]">
                  <label className="font-['Ubuntu_Sans'] font-bold text-sm leading-[100%] tracking-[0%] align-middle text-left block mb-2">Intimated Loss<span className="text-red-500">*</span></label>
                  <input className="w-full h-9 border border-[rgba(203,203,203,1)] rounded px-3 py-2 bg-white font-['Ubuntu_Sans'] text-sm" placeholder="Intimated Loss" />
                </div>
                <div className="flex-1 min-w-[45%]">
                  <label className="font-['Ubuntu_Sans'] font-bold text-sm leading-[100%] tracking-[0%] align-middle text-left block mb-2">Insured Officer<span className="text-red-500">*</span></label>
                  <input className="w-full h-9 border border-[rgba(203,203,203,1)] rounded px-3 py-2 bg-white font-['Ubuntu_Sans'] text-sm" placeholder="Insured Officer" />
                </div>
                <div className="flex-1 min-w-[45%]">
                  <label className="font-['Ubuntu_Sans'] font-bold text-sm leading-[100%] tracking-[0%] align-middle text-left block mb-2">Insured Claim No.<span className="text-red-500">*</span></label>
                  <input className="w-full h-9 border border-[rgba(203,203,203,1)] rounded px-3 py-2 bg-white font-['Ubuntu_Sans'] text-sm" placeholder="Insured Claim No." />
                </div>
                <div className="flex-1 min-w-[100%]">
                  <label className="font-['Ubuntu_Sans'] font-bold text-sm leading-[100%] tracking-[0%] align-middle text-left block mb-2">Professional Insured<span className="text-red-500">*</span></label>
                  <input className="w-full h-9 border border-[rgba(203,203,203,1)] rounded px-3 py-2 bg-white font-['Ubuntu_Sans'] text-sm" placeholder="Professional Insured" />
                </div>
                <div className="flex-1 min-w-[45%]">
                  <label className="font-['Ubuntu_Sans'] font-bold text-sm leading-[100%] tracking-[0%] align-middle text-left block mb-2">Cause of Loss<span className="text-red-500">*</span></label>
                  <input className="w-full h-9 border border-[rgba(203,203,203,1)] rounded px-3 py-2 bg-white font-['Ubuntu_Sans'] text-sm" placeholder="Cause of Loss" />
                </div>
                <div className="flex-1 min-w-[45%]">
                  <label className="font-['Ubuntu_Sans'] font-bold text-sm leading-[100%] tracking-[0%] align-middle text-left block mb-2">Nature of Loss<span className="text-red-500">*</span></label>
                  <input className="w-full h-9 border border-[rgba(203,203,203,1)] rounded px-3 py-2 bg-white font-['Ubuntu_Sans'] text-sm" placeholder="Nature of Loss" />
                </div>
                <div className="flex-1 min-w-[45%]">
                  <label className="font-['Ubuntu_Sans'] font-bold text-sm leading-[100%] tracking-[0%] align-middle text-left block mb-2">Insurer Officer<span className="text-red-500">*</span></label>
                  <input className="w-full h-9 border border-[rgba(203,203,203,1)] rounded px-3 py-2 bg-white font-['Ubuntu_Sans'] text-sm" placeholder="Insurer Officer" />
                </div>
                <div className="flex-1 min-w-[45%]">
                  <label className="font-['Ubuntu_Sans'] font-bold text-sm leading-[100%] tracking-[0%] align-middle text-left block mb-2">Insurer Claim No.<span className="text-red-500">*</span></label>
                  <input className="w-full h-9 border border-[rgba(203,203,203,1)] rounded px-3 py-2 bg-white font-['Ubuntu_Sans'] text-sm" placeholder="Insurer Claim No." />
                </div>
                <div className="flex-1 min-w-[45%]">
                  <label className="font-['Ubuntu_Sans'] font-bold text-sm leading-[100%] tracking-[0%] align-middle text-left block mb-2">Broker Office<span className="text-red-500">*</span></label>
                  <input className="w-full h-9 border border-[rgba(203,203,203,1)] rounded px-3 py-2 bg-white font-['Ubuntu_Sans'] text-sm" placeholder="Broker Office" />
                </div>
                <div className="flex-1 min-w-[45%]">
                  <label className="font-['Ubuntu_Sans'] font-bold text-sm leading-[100%] tracking-[0%] align-middle text-left block mb-2">Broker Claim No.<span className="text-red-500">*</span></label>
                  <input className="w-full h-9 border border-[rgba(203,203,203,1)] rounded px-3 py-2 bg-white font-['Ubuntu_Sans'] text-sm" placeholder="Broker Claim No." />
                </div>
                <div className="flex-1 min-w-[45%]">
                  <label className="font-['Ubuntu_Sans'] font-bold text-sm leading-[100%] tracking-[0%] align-middle text-left block mb-2">Department<span className="text-red-500">*</span></label>
                  <input className="w-full h-9 border border-[rgba(203,203,203,1)] rounded px-3 py-2 bg-white font-['Ubuntu_Sans'] text-sm" placeholder="Department" />
                </div>
                <div className="flex-1 min-w-[45%]">
                  <label className="font-['Ubuntu_Sans'] font-bold text-sm leading-[100%] tracking-[0%] align-middle text-left block mb-2">Policy Type<span className="text-red-500">*</span></label>
                  <select className="w-full h-9 border border-[rgba(203,203,203,1)] rounded px-3 py-2 bg-white font-['Ubuntu_Sans'] font-normal text-sm leading-[100%] tracking-[0%] align-middle text-[rgba(145,145,145,1)]">
                    <option value="" disabled selected>Select Policy Type</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </section>
        {/* Address Detail */}
        <section className="bg-white mb-2 rounded-t-xl border border-[rgba(221,224,230,1)]">
          {/* Header */}
          <div 
            className="flex items-center justify-between cursor-pointer p-4 bg-[rgba(239,244,251,1)] border-b border-[rgba(203,203,203,1)] rounded-t-xl"
            onClick={() => setAddressDetailExpanded(!addressDetailExpanded)}
          >
            <div className="font-['Ubuntu_Sans'] font-bold text-base leading-[30px] text-[var(--Text-Color,rgba(58,58,58,1))] m-0">Address Detail</div>
            <svg 
              className={`w-5 h-5 text-gray-600 transition-transform ${addressDetailExpanded ? 'rotate-180' : ''}`}
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
          
          {/* Content */}
          {addressDetailExpanded && (
            <div className="p-4">
              <div className="flex flex-wrap gap-2">
                <div className="flex-1 min-w-[45%]">
                  <label className="font-['Ubuntu_Sans'] font-bold text-sm leading-[100%] tracking-[0%] align-middle text-left block mb-2">City<span className="text-red-500">*</span></label>
                  <input className="w-full h-9 border border-[rgba(203,203,203,1)] rounded px-3 py-2 bg-white font-['Ubuntu_Sans'] text-sm" placeholder="City *" />
                </div>
                <div className="flex-1 min-w-[45%]">
                  <label className="font-['Ubuntu_Sans'] font-bold text-sm leading-[100%] tracking-[0%] align-middle text-left block mb-2">Postal Code<span className="text-red-500">*</span></label>
                  <input className="w-full h-9 border border-[rgba(203,203,203,1)] rounded px-3 py-2 bg-white font-['Ubuntu_Sans'] text-sm" placeholder="Postal Code *" />
                </div>
                <div className="flex-1 min-w-[100%]">
                  <label className="font-['Ubuntu_Sans'] font-bold text-sm leading-[100%] tracking-[0%] align-middle text-left block mb-2">Address</label>
                  <textarea className="w-full border border-[rgba(203,203,203,1)] rounded px-3 py-2 bg-white font-['Ubuntu_Sans'] text-sm" placeholder="Address" rows="3" style={{height: '60px'}} />
                </div>
                <div className="flex-1 min-w-[45%]">
                  <label className="font-['Ubuntu_Sans'] font-bold text-sm leading-[100%] tracking-[0%] align-middle text-left block mb-2">Latitude<span className="text-red-500">*</span></label>
                  <input className="w-full h-9 border border-[rgba(203,203,203,1)] rounded px-3 py-2 bg-white font-['Ubuntu_Sans'] text-sm" placeholder="Latitude *" />
                </div>
                <div className="flex-1 min-w-[45%]">
                  <label className="font-['Ubuntu_Sans'] font-bold text-sm leading-[100%] tracking-[0%] align-middle text-left block mb-2">Longitude<span className="text-red-500">*</span></label>
                  <input className="w-full h-9 border border-[rgba(203,203,203,1)] rounded px-3 py-2 bg-white font-['Ubuntu_Sans'] text-sm" placeholder="Longitude *" />
                </div>
              </div>
            </div>
          )}
        </section>
        {/* Site Person Details */}
        <section className="bg-white mb-2 rounded-t-xl border border-[rgba(221,224,230,1)]">
          {/* Header */}
          <div 
            className="flex items-center justify-between cursor-pointer p-4 bg-[rgba(239,244,251,1)] border-b border-[rgba(203,203,203,1)] rounded-t-xl"
            onClick={() => setSitePersonDetailsExpanded(!sitePersonDetailsExpanded)}
          >
            <div className="font-['Ubuntu_Sans'] font-bold text-base leading-[30px] text-[var(--Text-Color,rgba(58,58,58,1))] m-0">Site Person Details</div>
            <svg 
              className={`w-5 h-5 text-gray-600 transition-transform ${sitePersonDetailsExpanded ? 'rotate-180' : ''}`}
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
          
          {/* Content */}
          {sitePersonDetailsExpanded && (
            <div className="p-4">
              <div className="flex flex-wrap gap-2">
                <div className="flex-1 min-w-[30%]">
                  <label className="font-['Ubuntu_Sans'] font-bold text-sm leading-[100%] tracking-[0%] align-middle text-left block mb-2">Site Person<span className="text-red-500">*</span></label>
                  <input className="w-full h-9 border border-[rgba(203,203,203,1)] rounded px-3 py-2 bg-white font-['Ubuntu_Sans'] text-sm" placeholder="Site Person *" />
                </div>
                <div className="flex-1 min-w-[30%]">
                  <label className="font-['Ubuntu_Sans'] font-bold text-sm leading-[100%] tracking-[0%] align-middle text-left block mb-2">Site Phone<span className="text-red-500">*</span></label>
                  <input className="w-full h-9 border border-[rgba(203,203,203,1)] rounded px-3 py-2 bg-white font-['Ubuntu_Sans'] text-sm" placeholder="Site Phone *" />
                </div>
                <div className="flex-1 min-w-[30%]">
                  <label className="font-['Ubuntu_Sans'] font-bold text-sm leading-[100%] tracking-[0%] align-middle text-left block mb-2">Site Email<span className="text-red-500">*</span></label>
                  <input className="w-full h-9 border border-[rgba(203,203,203,1)] rounded px-3 py-2 bg-white font-['Ubuntu_Sans'] text-sm" placeholder="Site Email *" />
                </div>
              </div>
            </div>
          )}
        </section>
        {/* Shared With */}
        <section className="bg-white mb-2 rounded-t-xl border border-[rgba(221,224,230,1)]">
          {/* Header */}
          <div 
            className="flex items-center justify-between cursor-pointer p-4 bg-[rgba(239,244,251,1)] border-b border-[rgba(203,203,203,1)] rounded-t-xl"
            onClick={() => setSharedWithExpanded(!sharedWithExpanded)}
          >
            <div className="font-['Ubuntu_Sans'] font-bold text-base leading-[30px] text-[var(--Text-Color,rgba(58,58,58,1))] m-0">Shared With</div>
            <svg 
              className={`w-5 h-5 text-gray-600 transition-transform ${sharedWithExpanded ? 'rotate-180' : ''}`}
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
          
          {/* Content */}
          {sharedWithExpanded && (
            <div className="p-4">
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="font-['Ubuntu_Sans'] font-bold text-sm mb-2">Persons</div>
                    <div className="flex gap-2">
                      {sharedWith.map((person, idx) => (
                        <span key={idx} className="bg-gray-100 px-2 py-1 rounded flex items-center">
                          {person.person || `Person ${idx + 1}`}
                          <button 
                            className="ml-1 text-gray-600 hover:text-gray-800" 
                            onClick={() => removeSharedWith(idx)}
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="font-['Ubuntu_Sans'] font-bold text-sm mb-2">Actions</div>
                                        <div className="flex gap-2">
                      <button className="border border-blue-500 text-blue-500 p-2 rounded hover:bg-blue-50 flex items-center justify-center w-8 h-8">
                        <img src={editIcon} alt="Edit" className="w-4 h-4" />
                      </button>
                      <button className="border border-red-500 text-red-500 p-2 rounded hover:bg-red-50 flex items-center justify-center w-8 h-8">
                        <img src={deleteIcon} alt="Delete" className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex gap-8">
                <label className="flex items-center gap-2">
                  <span className="font-['Ubuntu_Sans'] font-bold text-sm">Is Insured<span className="text-red-500">*</span></span>
                  <button
                    type="button"
                    onClick={() => {
                      const newValue = !sharedWith.some(person => person.archived);
                      const newSharedWith = sharedWith.map(person => ({...person, archived: newValue}));
                      setSharedWith(newSharedWith);
                    }}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${sharedWith.some(person => person.archived) ? 'bg-green-500' : 'bg-gray-200'}`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${sharedWith.some(person => person.archived) ? 'translate-x-6' : 'translate-x-1'}`}
                    />
                  </button>
                  <span className="font-['Ubuntu_Sans'] text-sm">Yes</span>
                </label>
                <label className="flex items-center gap-2">
                  <span className="font-['Ubuntu_Sans'] font-bold text-sm">Is Inspection<span className="text-red-500">*</span></span>
                  <button
                    type="button"
                    onClick={() => {
                      const newValue = !sharedWith.some(person => person.inspected);
                      const newSharedWith = sharedWith.map(person => ({...person, inspected: newValue}));
                      setSharedWith(newSharedWith);
                    }}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${sharedWith.some(person => person.inspected) ? 'bg-red-500' : 'bg-gray-200'}`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${sharedWith.some(person => person.inspected) ? 'translate-x-6' : 'translate-x-1'}`}
                    />
                  </button>
                  <span className="font-['Ubuntu_Sans'] text-sm">ON</span>
                </label>
              </div>
            </div>
          )}
        </section>
        {/* Products */}
        <section className="bg-white mb-2 rounded-t-xl border border-[rgba(221,224,230,1)]">
          {/* Header */}
          <div 
            className="flex items-center justify-between cursor-pointer p-4 bg-[rgba(239,244,251,1)] border-b border-[rgba(203,203,203,1)] rounded-t-xl"
            onClick={() => setProductsExpanded(!productsExpanded)}
          >
            <div className="font-['Ubuntu_Sans'] font-bold text-base leading-[30px] text-[var(--Text-Color,rgba(58,58,58,1))] m-0">Products</div>
            <svg 
              className={`w-5 h-5 text-gray-600 transition-transform ${productsExpanded ? 'rotate-180' : ''}`}
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
          
          {/* Content */}
          {productsExpanded && (
            <div className="p-4">
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="font-['Ubuntu_Sans'] font-bold text-sm leading-[100%] tracking-[0%] align-middle text-left block mb-2">Products<span className="text-red-500">*</span></label>
                    <select className="w-full h-9 border border-[rgba(203,203,203,1)] rounded px-3 py-2 bg-white font-['Ubuntu_Sans'] font-normal text-sm leading-[100%] tracking-[0%] align-middle text-[rgba(145,145,145,1)]">
                      <option value="" disabled selected>-- Select Product --</option>
                    </select>
                  </div>
                  <div className="flex-1">
                    <label className="font-['Ubuntu_Sans'] font-bold text-sm leading-[100%] tracking-[0%] align-middle text-left block mb-2">Item<span className="text-red-500">*</span></label>
                    <div className="flex">
                      <input className="flex-1 h-9 border border-[rgba(203,203,203,1)] rounded px-3 py-2 bg-white font-['Ubuntu_Sans'] text-sm" type="text" />
                      <button type="button" className="ml-2 claim-form-btn">+ Add</button>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="font-['Ubuntu_Sans'] font-bold text-sm leading-[100%] tracking-[0%] align-middle text-left block mb-2">Date of Loss<span className="text-red-500">*</span></label>
                    <input className="w-full h-9 border border-[rgba(203,203,203,1)] rounded px-3 py-2 bg-white font-['Ubuntu_Sans'] text-sm" type="date" />
                  </div>
                  <div className="flex-1">
                    <label className="font-['Ubuntu_Sans'] font-bold text-sm leading-[100%] tracking-[0%] align-middle text-left block mb-2">Salvage<span className="text-red-500">*</span></label>
                    <input className="w-full h-9 border border-[rgba(203,203,203,1)] rounded px-3 py-2 bg-white font-['Ubuntu_Sans'] text-sm" type="text" />
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="font-['Ubuntu_Sans'] font-bold text-sm leading-[100%] tracking-[0%] align-middle text-left block mb-2">Location ID<span className="text-red-500">*</span></label>
                    <div className="flex">
                      <input className="flex-1 h-9 border border-[rgba(203,203,203,1)] rounded px-3 py-2 bg-white font-['Ubuntu_Sans'] text-sm" type="text" />
                      <button type="button" className="ml-2 claim-form-btn">+ Add</button>
                    </div>
                  </div>
                  <div className="flex-1">
                    <label className="font-['Ubuntu_Sans'] font-bold text-sm leading-[100%] tracking-[0%] align-middle text-left block mb-2">Product ID<span className="text-red-500">*</span></label>
                    <div className="flex">
                      <input className="flex-1 h-9 border border-[rgba(203,203,203,1)] rounded px-3 py-2 bg-white font-['Ubuntu_Sans'] text-sm" type="text" />
                      <button type="button" className="ml-2 claim-form-btn">+ Add</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>
        {/* Actions */}
        <div className="flex justify-center gap-4 mt-4">
          <button type="submit" className="claim-form-btn px-8 py-2">Save</button>
          <button type="button" className="claim-form-btn px-8 py-2">Cancel</button>
        </div>
      </form>
    </div>
  );
}
