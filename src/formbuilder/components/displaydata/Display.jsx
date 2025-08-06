import React, { useEffect, useState } from 'react';
import DataTable from 'react-data-table-component';
import { fetchFormSubmissions } from '../../service/api';

const FILE_BASE_URL = 'https://localhost:7263/images/';
const imageExtensions = ["jpg", "jpeg", "png", "gif", "bmp", "webp", "svg"];
const previewableExtensions = [
  "pdf", "doc", "docx", "xls", "xlsx", "ppt", "pptx", "txt", "csv", "json", "xml", "md"
];

const getExtension = (filename) => {
  if (!filename) return "";
  const parts = filename.split('.');
  return parts.length > 1 ? parts.pop().toLowerCase() : "";
};

const renderFileCell = (value) => {
  if (!value) return null;
  
  const files = value.split(',').filter(file => file.trim() !== '');
  
  if (files.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {files.map((file, index) => {
        const ext = getExtension(file);
        const url = `${FILE_BASE_URL}${file}`;
        
        if (imageExtensions.includes(ext)) {
          return (
            <div key={index} className="relative group">
              <a href={url} target="_blank" rel="noopener noreferrer">
                <img 
                  src={url} 
                  alt="preview" 
                  className="w-16 h-16 object-cover border rounded hover:opacity-90"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE5IDV2MTRIMVY1aDhtMi0ySDN2MThoMThWNWgtNHYyaDJ2MTBIN1Y1aDJWM3ptLTQgMkg5djJoNlYzem0yIDZoLTJ2LTJoMnYyem0wLTRIOTl2LTJoNnYyem0wLTZoLTJWM2gydjZ6Ii8+PC9zdmc+';
                  }}
                />
              </a>
              <span className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white text-xs text-center hidden group-hover:block truncate px-1">
                {file}
              </span>
            </div>
          );
        } else if (previewableExtensions.includes(ext)) {
          return (
            <div key={index} className="flex items-center">
              <a 
                href={url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-blue-600 hover:text-blue-800 text-sm flex items-center"
              >
                <span className="material-icons-outlined text-base mr-1">description</span>
                {file}
              </a>
            </div>
          );
        } else {
          return (
            <div key={index} className="flex items-center text-gray-500 text-sm">
              <span className="material-icons-outlined text-base mr-1">insert_drive_file</span>
              {file} (No preview)
            </div>
          );
        }
      })}
    </div>
  );
};

const FormSubmissions = () => {
  const [rows, setRows] = useState([]);
  const [columns, setColumns] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await fetchFormSubmissions();
        
        if (!data || data.length === 0) {
          setRows([]);
          setColumns([]);
          return;
        }

        const grouped = {};
        const uniqueFields = new Set();

        data.forEach(item => {
          const key = `${item.formId}_${item.formName}`;
          if (!grouped[key]) {
            grouped[key] = {
              formId: item.formId,
              formName: item.formName,
              values: {}
            };
          }

          if (item.fieldValue !== "" && item.fieldValue !== null) {
            grouped[key].values[item.formfieldLabel] = item.fieldValue;
            uniqueFields.add(item.formfieldLabel);
          }
        });

        const finalRows = Object.values(grouped).map(item => ({
          formId: item.formId,
          formName: item.formName,
          ...item.values
        }));

        const dynamicColumns = Array.from(uniqueFields).map(label => ({
          name: label,
          selector: row => row[label] || '',
          cell: row => {
            const val = row[label];
            if (!val) return null;
            
            // Check if any file in the comma-separated list is previewable
            const hasPreviewableFiles = val.split(',').some(file => {
              const ext = getExtension(file);
              return ext && (imageExtensions.includes(ext) || previewableExtensions.includes(ext));
            });
            
            return hasPreviewableFiles ? renderFileCell(val) : val;
          },
          sortable: true,
          wrap: true,
          minWidth: '200px'
        }));

        setColumns([
          { 
            name: 'Form ID', 
            selector: row => row.formId, 
            sortable: true,
            width: '100px'
          },
          { 
            name: 'Form Name', 
            selector: row => row.formName, 
            sortable: true,
            width: '150px'
          },
          ...dynamicColumns
        ]);

        setRows(finalRows);
      } catch (error) {
        console.error('Error loading form submissions:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Form Submissions</h2>
      <DataTable
        columns={columns}
        data={rows}
        pagination
        highlightOnHover
        responsive
        striped
        progressPending={loading}
        noDataComponent={
          <div className="py-8 text-center text-gray-500">
            {loading ? 'Loading data...' : 'No form submissions found'}
          </div>
        }
      />
    </div>
  );
};

export default FormSubmissions;