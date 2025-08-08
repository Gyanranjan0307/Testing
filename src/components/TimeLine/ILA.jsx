import React from 'react';
import { FiX, FiSearch } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const ilaTemplates = [
  {
    name: 'Cargo ILA',
    updatedAt: '14-07-2017',
  },
  {
    name: 'Cargo PSR',
    updatedAt: '14-03-2018',
  },
  {
    name: 'ICICI Cargo Template',
    updatedAt: '12-12-2017',
  },
  {
    name: 'Maritime ILA',
    updatedAt: '12-12-2017',
  },
  {
    name: 'ILA Is In Docs',
    updatedAt: '12-05-2017',
  },
  {
    name: 'Property ILA',
    updatedAt: '14-07-2017',
  },
  {
    name: 'Abridged Cargo ILA',
    updatedAt: '22-05-2017',
  },
];

const ILATemplateSelection = ({ onTemplateSelected }) => {
  const navigate = useNavigate();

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

  return (
    <div className="">
      <div className="">
        {/* Content Container */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-8">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-medium text-gray-700">Select ILA Templates</h2>
            </div>
            {/* Filters */}
            <div className="flex items-center gap-2 mb-4">
              <select className="border border-gray-300 rounded px-2 py-1 text-sm min-w-[120px] text-gray-500 h-8 mr-10">
                <option value="" disabled selected>-Select Category-</option>
              </select>
              <select className="border border-gray-300 rounded px-2 py-1 text-sm min-w-[120px] text-gray-500 h-8 mr-10">
                <option value="" disabled selected>-Select Type-</option>
              </select>
              <div className="flex items-center gap-2">
                <div className="flex items-center border border-gray-300 rounded px-2 py-1 w-32 bg-white h-8">
                  <input type="text" className="w-full outline-none px-1 py-0.5 text-sm bg-white text-gray-500" placeholder="Search" />
                </div>
                <button className="ml-1 mr-10 border border-blue-700 text-blue-600 rounded px-2 py-1 text-sm font-semibold flex items-center bg-white h-8">
                  <FiSearch />
                </button>
              </div>
            </div>

            {/* Template List Header */}
            <div className="flex items-center py-2 border-b border-gray-200 font-semibold text-gray-700 text-sm">
              <span className="min-w-[200px] text-left">Category</span>
              <span className="min-w-[120px] text-left">Line of Business</span>
              <span className="w-[110px] flex-shrink-0 text-left ml-auto">Actions</span>
            </div>
            {/* Template List */}
            <div className="divide-y divide-gray-200">
              {ilaTemplates.map((template, idx) => (
                <div key={idx} className="flex items-center py-3">
                  <span className="font-semibold text-sm text-gray-800 leading-tight text-left min-w-[200px]">{template.name}</span>
                  <span className="text-sm text-gray-700 text-left min-w-[120px]">Cargo</span>
                  <div className="w-[110px] flex-shrink-0 text-left ml-auto">
                    <button 
                      className="border border-blue-600 text-blue-600 px-5 py-1.5 rounded font-semibold hover:bg-blue-50 transition text-sm"
                      onClick={() => handleSelect(template)}
                    >
                      Use
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ILATemplateSelection;
