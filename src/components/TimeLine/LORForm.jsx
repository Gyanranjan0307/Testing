import React, { useState } from 'react';
import './LORForm.css';

const StatusButtons = ({ selectedStatus, onChange }) => {
  const statuses = ['Pending', 'Partial', 'Received', 'Waived'];
  const getStatusClass = (status) => {
    const baseClass = 'lor-status-btn';
    const statusClass = `lor-status-${status.toLowerCase()}`;
    const selectedClass = selectedStatus === status ? 'lor-status-selected' : '';
    return `${baseClass} ${statusClass} ${selectedClass}`.trim();
  };
  
  return (
    <div className="lor-status-buttons">
      {statuses.map((status) => (
        <button
          type="button"
          key={status}
          onClick={() => onChange(status)}
          className={getStatusClass(status)}
        >
          {status}
        </button>
      ))}
    </div>
  );
};

const DocumentToggle = ({ type, onToggle }) => {
  const isOriginal = type === 'Original';
  const toggleClass = `lor-document-toggle ${isOriginal ? 'lor-toggle-original' : 'lor-toggle-copy'}`;
  
  return (
    <button
      type="button"
      onClick={() => onToggle(isOriginal ? 'Copy' : 'Original')}
      className={toggleClass}
      aria-pressed={isOriginal}
    >
      <span className="lor-document-toggle-text">
        {isOriginal ? 'Original' : 'Copy'}
      </span>
      <span className="lor-document-toggle-knob" />
    </button>
  );
};

const CollapsibleSection = ({ title, count, children, defaultExpanded = true, titleClassName = '' }) => {
  const [expanded, setExpanded] = useState(defaultExpanded);
  return (
    <div className="lor-collapsible-section">
      <div className="lor-section-header" onClick={() => setExpanded(!expanded)}>
        <div className={`lor-section-title ${titleClassName}`}>
          {title} {count !== undefined && <span className="lor-section-count">{count}</span>}
        </div>
        <svg
          className={`lor-section-chevron ${expanded ? 'lor-chevron-expanded' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
      {expanded && <div className="lor-section-content">{children}</div>}
    </div>
  );
};

const DocumentRow = ({ label, checked, onCheckChange, selectDateValue, onDateChange, documentType, onDocumentTypeChange, status, onStatusChange, showAddButton = false }) => {
  return (
    <div className="lor-document-row">
      <div className="lor-document-header">
        <div className="lor-document-label-container">
          <input type="checkbox" className="lor-document-checkbox" checked={checked} onChange={e => onCheckChange(e.target.checked)} />
          <span className="lor-document-title">{label}</span>
        </div>
        <StatusButtons selectedStatus={status} onChange={onStatusChange} />
      </div>
      <div className="lor-document-content">
        <div className="lor-date-container">
          <span className="lor-date-label">Select Date</span>
          <input type="date" value={selectDateValue} onChange={e => onDateChange(e.target.value)} className="lor-date-input" />
        </div>
        <div className="lor-document-type-container">
          <span className="lor-document-type-label">Document Type</span>
          <DocumentToggle type={documentType} onToggle={onDocumentTypeChange} />
        </div>
        {showAddButton && (
          <button type="button" className="lor-add-document-btn">+ Add New Document</button>
        )}
      </div>
    </div>
  );
};

const ToggleCheckboxWithLabel = ({ label, checked, onChange }) => (
  <label className="lor-toggle-checkbox-container">
    <input type="checkbox" className="lor-toggle-checkbox" checked={checked} onChange={e => onChange(e.target.checked)} />
    <span className="lor-toggle-label">{label}</span>
  </label>
);

const ParagraphSection = ({ label, value, onChange, onFetch }) => (
  <div className="lor-paragraph-section">
    <label className="lor-paragraph-label">{label}</label>
    <textarea
      rows={4}
      value={value}
      onChange={e => onChange(e.target.value)}
      className="lor-paragraph-textarea"
    />
    <button onClick={onFetch} className="lor-fetch-btn">Fetch Paragraphs</button>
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
    <div className="lor-form-container">
      {/* Top Toolbar */}
      <div className="lor-toolbar">
        <button onClick={toggleExpandAll} className="lor-toolbar-btn">
          {expandAll ? 'Collapse All' : 'Expand All'}
        </button>
        <button onClick={toggleExpandAll} className="lor-toolbar-btn">
          {expandAll ? 'Expand All' : 'Collapse All'}
        </button>
        <button className="lor-toolbar-btn" title="Edit">
          ✎ Edit
        </button>
      </div>

      {/* Claim Documents Section */}
      <CollapsibleSection
        title="Claim Documents"
        count={2}
        defaultExpanded={sectionsExpanded.claimDocuments}
        titleClassName="font-['Ubuntu_Sans'] font-bold text-[16px] leading-[30px] tracking-normal"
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
      >
        <div>(No content)</div>
      </CollapsibleSection>

      {/* Insurance Related Section */}
      <CollapsibleSection
        title="Insurance Related"
        defaultExpanded={sectionsExpanded.insuranceRelated}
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
      >
        <div>(No content)</div>
      </CollapsibleSection>

      {/* Cash Loss Related Section */}
      <CollapsibleSection
        title="Cash Loss Related"
        defaultExpanded={sectionsExpanded.cashLossRelated}
      >
        <div>(No content)</div>
      </CollapsibleSection>

      {/* Notice LOR Section */}
      <div className="lor-notice-section">
        <ToggleCheckboxWithLabel
          label="Notice LOR"
          checked={noticeLORChecked}
          onChange={setNoticeLORChecked}
        />
        <div className="lor-toolbar">
          <select
            value={frequencyTemplate}
            onChange={e => setFrequencyTemplate(e.target.value)}
            className="lor-frequency-select"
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
      <div className="lor-action-buttons">
        <button className="lor-cancel-btn">Cancel</button>
        <button className="lor-save-btn">Save</button>
      </div>
    </div>
  );
};

export default LORForm;
