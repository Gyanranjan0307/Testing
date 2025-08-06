const TableView = ({ fields, onFieldSelect, selectedFields, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[80vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Configure Table View</h2>
          <button onClick={onClose}>✕</button>
        </div>
        
        <div className="mb-4">
          <h3 className="font-medium mb-2">Available Fields:</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {fields.map(field => (
              <div key={field.id} className="flex items-center">
                <input
                  type="checkbox"
                  id={`field-${field.id}`}
                  checked={selectedFields.includes(field.id)}
                  onChange={() => onFieldSelect(field.id)}
                  className="mr-2"
                />
                <label htmlFor={`field-${field.id}`}>
                  {field.props.label || field.type}
                </label>
              </div>
            ))}
          </div>
        </div>
        
        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
          >
            Cancel
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Apply Table View
          </button>
        </div>
      </div>
    </div>
  );
};
export default TableView;