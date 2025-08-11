import React, { useState } from 'react';

const StatusButtons = ({ selectedStatus, onChange }) => {
  const statuses = ['Pending', 'Partial', 'Received', 'Waived'];
  const getClasses = (status) => {
    const base = 'text-xs px-3 py-1 rounded border transition-colors';
    const selected = selectedStatus === status;
    if (status === 'Received') return `${base} ${selected ? 'bg-green-600 text-white border-green-600' : 'bg-white text-gray-700 border-gray-300 hover:bg-green-50'}`;
    if (status === 'Pending') return `${base} ${selected ? 'bg-orange-500 text-white border-orange-500' : 'bg-white text-gray-700 border-gray-300 hover:bg-orange-50'}`;
    if (status === 'Waived') return `${base} ${selected ? 'bg-red-500 text-white border-red-500' : 'bg-white text-gray-700 border-gray-300 hover:bg-red-50'}`;
    // Partial
    return `${base} ${selected ? 'bg-gray-600 text-white border-gray-600' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'}`;
  };
  return (
    <div className="flex gap-2">
      {statuses.map((status) => (
        <button
          type="button"
          key={status}
          onClick={() => onChange(status)}
          className={getClasses(status)}
        >
          {status}
        </button>
      ))}
    </div>
  );
};

const DocumentToggle = ({ type, onToggle }) => {
  const isOriginal = type === 'Original';
  const containerClasses = isOriginal ? 'bg-green-600 text-white' : 'bg-red-500 text-white';
  const knobTranslate = isOriginal ? 'translate-x-[58px]' : 'translate-x-0';
  return (
    <button
      type="button"
      onClick={() => onToggle(isOriginal ? 'Copy' : 'Original')}
      className={`relative inline-flex items-center w-[78px] h-[22px] rounded-[15px] border border-[rgba(221,224,230,1)] transition-colors ${containerClasses}`}
      aria-pressed={isOriginal}
      style={{ opacity: 1 }}
    >
      <span
        className={`absolute inset-0 flex items-center text-white text-[12px] font-bold pointer-events-none ${
          isOriginal ? 'justify-start pl-3' : 'justify-end pr-3'
        }`}
      >
        {isOriginal ? 'Original' : 'Copy'}
      </span>
      <span
        className={`absolute left-[1px] top-[1px] h-[18px] w-[18px] rounded-full bg-white/90 shadow transform transition-transform ${knobTranslate}`}
      />
    </button>
  );
};

const CollapsibleSection = ({ title, count, children, defaultExpanded = true, titleClassName = '', headerClassName = '' }) => {
  const [expanded, setExpanded] = useState(defaultExpanded);
  return (
    <div className="mb-4 border rounded-[12px] border-[rgba(221,224,230,1)] overflow-hidden">
      <div
        className={headerClassName}
        style={
          headerClassName
            ? undefined
            : {
                backgroundColor: '#f9f9f9',
                cursor: 'pointer',
                padding: '8px 16px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                userSelect: 'none',
                borderBottom: '1px solid rgba(221,224,230,1)'
              }
        }
        onClick={() => setExpanded(!expanded)}
      >
        <div className={`font-bold text-[16px] ${titleClassName}`}>
          {title} {count !== undefined && <span style={{ backgroundColor: '#d9534f', color: 'white', borderRadius: '12px', padding: '2px 8px', fontSize: 12, marginLeft: 8 }}>{count}</span>}
        </div>
        <svg
          className={`w-5 h-5 text-gray-600 transition-transform ${expanded ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
      {expanded && <div className="p-4 bg-white">{children}</div>}
    </div>
  );
};

const DocumentRow = ({ label, checked, onCheckChange, selectDateValue, onDateChange, documentType, onDocumentTypeChange, status, onStatusChange, showAddButton = false }) => {
  return (
    <div className="mb-4 border border-[rgba(221,224,230,1)] rounded-lg bg-white">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-[rgba(221,224,230,1)]">
        <input type="checkbox" className="accent-blue-600" checked={checked} onChange={e => onCheckChange(e.target.checked)} />
        <span className="font-['Ubuntu_Sans'] font-bold text-sm text-gray-800">{label}</span>
      </div>
      <div className="flex flex-wrap items-center gap-4 px-4 py-3">
        <div className="flex items-center gap-2">
          <span
            className="font-['Ubuntu_Sans'] font-bold text-[14px] leading-[100%] tracking-[0%] align-middle"
            style={{ color: 'var(--Text-Color, rgba(58, 58, 58, 1))' }}
          >
            Select Date
          </span>
          <input type="date" value={selectDateValue} onChange={e => onDateChange(e.target.value)} className="h-9 min-w-[150px] border border-[rgba(203,203,203,1)] rounded px-2 text-sm" />
        </div>
        <div className="flex items-center gap-2">
          <span
            className="font-['Ubuntu_Sans'] font-bold text-[14px] leading-[100%] tracking-[0%] align-middle"
            style={{ color: 'var(--Text-Color, rgba(58, 58, 58, 1))' }}
          >
            Document Type
          </span>
          <DocumentToggle type={documentType} onToggle={onDocumentTypeChange} />
        </div>
        <div className="flex-1" />
        <StatusButtons selectedStatus={status} onChange={onStatusChange} />
        {showAddButton && (
          <button type="button" className="ml-2 text-xs border border-[rgba(0,89,223,1)] text-[rgba(0,89,223,1)] bg-[rgba(239,244,251,1)] px-3 py-1 rounded hover:bg-blue-50">+ Add New Document</button>
        )}
      </div>
    </div>
  );
};

const ToggleCheckboxWithLabel = ({ label, checked, onChange }) => (
  <label style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
    <input type="checkbox" checked={checked} onChange={e => onChange(e.target.checked)} />
    <span style={{ fontWeight: 'bold' }}>{label}</span>
  </label>
);

const ParagraphSection = ({ label, value, onChange, onFetch }) => (
  <div style={{ marginBottom: 16 }}>
    <label style={{ fontWeight: 'bold', display: 'block', marginBottom: 4 }}>{label}</label>
    <textarea
      rows={4}
      value={value}
      onChange={e => onChange(e.target.value)}
      style={{ width: '100%', padding: 8, resize: 'vertical', boxSizing: 'border-box' }}
    />
    <button onClick={onFetch} style={{ marginTop: 8, padding: '4px 8px', cursor: 'pointer' }}>
      Fetch Paragraphs
    </button>
  </div>
);

const LORForm = () => {
  // States for controls can be expanded or managed with useReducer for complex forms
  const [expandAll, setExpandAll] = useState(true);
  const [sectionsExpanded, setSectionsExpanded] = useState({
    claimDocuments: true,
    incidentRelated: false,
    insuranceRelated: true,
    atmRelated: false,
    cashLossRelated: false,
  });

  // Sample states for individual document rows and paragraph text
  const [claimFormChecked, setClaimFormChecked] = useState(true);
  const [claimFormDate, setClaimFormDate] = useState('');
  const [claimFormDocType, setClaimFormDocType] = useState('Original');
  const [claimFormStatus, setClaimFormStatus] = useState('Received');

  const [claimBillChecked, setClaimBillChecked] = useState(true);
  const [claimBillDate, setClaimBillDate] = useState('');
  const [claimBillDocType, setClaimBillDocType] = useState('Copy');
  const [claimBillStatus, setClaimBillStatus] = useState('Pending');

  const [valueAtRiskChecked, setValueAtRiskChecked] = useState(true);
  const [valueAtRiskDate, setValueAtRiskDate] = useState('');
  const [valueAtRiskDocType, setValueAtRiskDocType] = useState('Original');
  const [valueAtRiskStatus, setValueAtRiskStatus] = useState('Pending');

  const [locationListChecked, setLocationListChecked] = useState(true);
  const [locationListDate, setLocationListDate] = useState('');
  const [locationListDocType, setLocationListDocType] = useState('Copy');
  const [locationListStatus, setLocationListStatus] = useState('Waived');

  const [noticeLORChecked, setNoticeLORChecked] = useState(true);
  const [frequencyTemplate, setFrequencyTemplate] = useState('');
  const [openingParagraph, setOpeningParagraph] = useState('');
  const [closingParagraph, setClosingParagraph] = useState('');

  // Handlers for expand/collapse all and individual sections
  const toggleExpandAll = () => {
    const newState = !expandAll;
    setExpandAll(newState);
    setSectionsExpanded({
      claimDocuments: newState,
      incidentRelated: newState,
      insuranceRelated: newState,
      atmRelated: newState,
      cashLossRelated: newState,
    });
  };

  const toggleSection = (key) => {
    setSectionsExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8">
      {/* Top Toolbar */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginBottom: 16 }}>
        <button onClick={toggleExpandAll} style={{ cursor: 'pointer', padding: '4px 8px' }}>
          {expandAll ? 'Collapse All' : 'Expand All'}
        </button>
        <button onClick={toggleExpandAll} style={{ cursor: 'pointer', padding: '4px 8px' }}>
          {expandAll ? 'Expand All' : 'Collapse All'}
        </button>
        <button style={{ cursor: 'pointer', padding: '4px 8px' }} title="Edit">
          ✎ Edit
        </button>
      </div>

      {/* Claim Documents Section */}
      <CollapsibleSection
        title="Claim Documents"
        count={2}
        defaultExpanded={sectionsExpanded.claimDocuments}
        titleClassName="font-['Ubuntu_Sans'] font-bold text-[16px] leading-[30px] tracking-normal"
        headerClassName="flex items-center justify-between select-none cursor-pointer px-4 py-2 h-[45px] bg-[rgba(239,244,251,1)] border-b border-[rgba(221,224,230,1)] opacity-100"
      >
        <DocumentRow
          label="Claim Form duly filled in/stamped & signed"
          checked={claimFormChecked}
          onCheckChange={setClaimFormChecked}
          selectDateValue={claimFormDate}
          onDateChange={setClaimFormDate}
          documentType={claimFormDocType}
          onDocumentTypeChange={setClaimFormDocType}
          status={claimFormStatus}
          onStatusChange={setClaimFormStatus}
        />
        <DocumentRow
          label="Claim bill with supporting documents"
          checked={claimBillChecked}
          onCheckChange={setClaimBillChecked}
          selectDateValue={claimBillDate}
          onDateChange={setClaimBillDate}
          documentType={claimBillDocType}
          onDocumentTypeChange={setClaimBillDocType}
          status={claimBillStatus}
          onStatusChange={setClaimBillStatus}
          showAddButton={true}
        />
      </CollapsibleSection>

      {/* Incident Related Section */}
      <CollapsibleSection
        title="Incident Related"
        defaultExpanded={sectionsExpanded.incidentRelated}
        headerClassName="flex items-center justify-between select-none cursor-pointer px-4 py-2 h-[45px] bg-[rgba(239,244,251,1)] border-b border-[rgba(221,224,230,1)] opacity-100"
      >
        <div>(No content)</div>
      </CollapsibleSection>

      {/* Insurance Related Section */}
      <CollapsibleSection
        title="Insurance Related"
        defaultExpanded={sectionsExpanded.insuranceRelated}
        headerClassName="flex items-center justify-between select-none cursor-pointer px-4 py-2 h-[45px] bg-[rgba(239,244,251,1)] border-b border-[rgba(221,224,230,1)] opacity-100"
      >
        <DocumentRow
          label="Value at risk statement giving list of items installed"
          checked={valueAtRiskChecked}
          onCheckChange={setValueAtRiskChecked}
          selectDateValue={valueAtRiskDate}
          onDateChange={setValueAtRiskDate}
          documentType={valueAtRiskDocType}
          onDocumentTypeChange={setValueAtRiskDocType}
          status={valueAtRiskStatus}
          onStatusChange={setValueAtRiskStatus}
        />
        <DocumentRow
          label="List of locations covered by you /list of location submitted"
          checked={locationListChecked}
          onCheckChange={setLocationListChecked}
          selectDateValue={locationListDate}
          onDateChange={setLocationListDate}
          documentType={locationListDocType}
          onDocumentTypeChange={setLocationListDocType}
          status={locationListStatus}
          onStatusChange={setLocationListStatus}
          showAddButton={true}
        />
      </CollapsibleSection>

      {/* ATM Related Section */}
      <CollapsibleSection
        title="ATM Related"
        defaultExpanded={sectionsExpanded.atmRelated}
        headerClassName="flex items-center justify-between select-none cursor-pointer px-4 py-2 h-[45px] bg-[rgba(239,244,251,1)] border-b border-[rgba(221,224,230,1)] opacity-100"
      >
        <div>(No content)</div>
      </CollapsibleSection>

      {/* Cash Loss Related Section */}
      <CollapsibleSection
        title="Cash Loss Related"
        defaultExpanded={sectionsExpanded.cashLossRelated}
        headerClassName="flex items-center justify-between select-none cursor-pointer px-4 py-2 h-[45px] bg-[rgba(239,244,251,1)] border-b border-[rgba(221,224,230,1)] opacity-100"
      >
        <div>(No content)</div>
      </CollapsibleSection>

      {/* Notice LOR Section */}
      <div style={{ border: '1px solid #ccc', borderRadius: 6, padding: 16, marginBottom: 16 }}>
        <ToggleCheckboxWithLabel
          label="Notice LOR"
          checked={noticeLORChecked}
          onChange={setNoticeLORChecked}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <select
            value={frequencyTemplate}
            onChange={e => setFrequencyTemplate(e.target.value)}
            style={{ minWidth: 200, padding: 4 }}
          >
            <option value="">-- Select Frequency Templates --</option>
            {/* Add options here */}
          </select>
        </div>
        <ParagraphSection
          label="Opening Paragraph"
          value={openingParagraph}
          onChange={setOpeningParagraph}
          onFetch={() => alert('Fetch Opening Paragraphs')}
        />
        <ParagraphSection
          label="Closing Paragraph"
          value={closingParagraph}
          onChange={setClosingParagraph}
          onFetch={() => alert('Fetch Closing Paragraphs')}
        />
      </div>

      {/* Action Buttons */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
        <button style={{ padding: '8px 16px', cursor: 'pointer' }}>Cancel</button>
        <button style={{ padding: '8px 16px', backgroundColor: 'green', color: 'white', border: 'none', cursor: 'pointer' }}>Save</button>
      </div>
    </div>
  );
};

export default LORForm;
