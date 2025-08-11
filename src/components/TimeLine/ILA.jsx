import React, { useState } from 'react';
import { FiX, FiSearch } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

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
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-8">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-medium text-gray-700">Select ILA Templates</h2>
            </div>
            {/* Filters */}
            <div className="flex items-center gap-2 mb-4">
              <select 
                className="border border-gray-300 rounded px-2 py-1 text-sm min-w-[120px] text-gray-500 h-8 mr-10"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="">-Select Category-</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
              <select 
                className="border border-gray-300 rounded px-2 py-1 text-sm min-w-[120px] text-gray-500 h-8 mr-10"
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
              >
                <option value="">-Select Type-</option>
                {types.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
              <div className="flex items-center gap-2">
                <div className="flex items-center border border-gray-300 rounded px-2 py-1 w-32 bg-white h-8">
                  <input 
                    type="text" 
                    className="w-full outline-none px-1 py-0.5 text-sm bg-white text-gray-500" 
                    placeholder="Search templates..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <button 
                  className="ml-1 mr-10 border border-blue-700 text-blue-600 rounded px-2 py-1 text-sm font-semibold flex items-center bg-white h-8 hover:bg-blue-50 transition-colors"
                  onClick={() => setSearchTerm('')}
                >
                  <FiSearch />
                </button>
              </div>
              {/* Clear Filters Button */}
              {(selectedCategory || selectedType || searchTerm) && (
                <button 
                  onClick={clearFilters}
                  className="text-blue-600 hover:text-blue-800 text-sm font-medium px-3 py-1 border border-blue-600 rounded hover:bg-blue-50"
                >
                  Clear Filters
                </button>
              )}
            </div>

            {/* Template List Header */}
            <div className="flex items-center py-2 border-b border-gray-200 font-semibold text-gray-700 text-sm">
              <span className="min-w-[200px] text-left">Category</span>
              <span className="min-w-[120px] text-left">Line of Business</span>
              <span className="w-[110px] flex-shrink-0 text-left ml-auto">Actions</span>
            </div>
            {/* Template List */}
            <div className="divide-y divide-gray-200">
              {filteredTemplates.length > 0 ? (
                filteredTemplates.map((template, idx) => (
                  <div key={template.id} className="flex items-center py-3 hover:bg-gray-50 transition-colors">
                    <div className="flex-1 flex items-center">
                      <div className="min-w-[200px]">
                        <span className="font-semibold text-sm text-gray-800 leading-tight">{template.name}</span>
                        <div className="text-xs text-gray-500 mt-1">Updated: {template.updatedAt}</div>
                      </div>
                      <div className="min-w-[120px]">
                        <span className="text-sm text-gray-700">{template.lineOfBusiness}</span>
                        <div className="text-xs text-gray-500 mt-1">{template.category}</div>
                      </div>
                      <div className="min-w-[100px]">
                        <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">{template.type}</span>
                      </div>
                    </div>
                    <div className="w-[110px] flex-shrink-0 text-left ml-auto">
                      <button 
                        className="border border-blue-600 text-blue-600 px-5 py-1.5 rounded font-semibold hover:bg-blue-50 transition text-sm"
                        onClick={() => handleSelect(template)}
                      >
                        Use
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-8 text-center">
                  <div className="text-gray-500 text-lg mb-2">No templates found</div>
                  <div className="text-gray-400 text-sm mb-4">
                    {selectedCategory || selectedType || searchTerm 
                      ? "Try adjusting your filters or search terms"
                      : "No ILA templates are currently available"
                    }
                  </div>
                  {(selectedCategory || selectedType || searchTerm) && (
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
          </div>
        </div>
      </div>
    </div>
  );
};

export default ILATemplateSelection;
