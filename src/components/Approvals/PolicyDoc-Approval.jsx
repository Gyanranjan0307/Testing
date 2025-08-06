import React, { useState } from 'react';

const mockDocuments = [
  {
    id: 1,
    customer: 'Amit Patel',
    fileName: 'policy_amit_2025.pdf',
    submittedOn: '2025-07-18',
    status: 'Pending',
  },
  {
    id: 2,
    customer: 'Priya Desai',
    fileName: 'policy_priya_2025.pdf',
    submittedOn: '2025-07-15',
    status: 'Approved',
  },
];

const PolicyDocApproval = () => {
  const [docs, setDocs] = useState(mockDocuments);

  const handleStatusChange = (id, newStatus) => {
    setDocs((prevDocs) =>
      prevDocs.map((doc) =>
        doc.id === id ? { ...doc, status: newStatus } : doc
      )
    );
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Policy Document Approval</h2>

      <div className="overflow-x-auto bg-white shadow rounded border">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-gray-100 text-gray-700 text-xs uppercase">
            <tr>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">File Name</th>
              <th className="px-4 py-3">Submitted On</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {docs.map((doc) => (
              <tr key={doc.id} className="border-t hover:bg-gray-50">
                <td className="px-4 py-2">{doc.customer}</td>
                <td className="px-4 py-2 underline text-blue-600 cursor-pointer">
                  {doc.fileName}
                </td>
                <td className="px-4 py-2">{doc.submittedOn}</td>
                <td className="px-4 py-2">
                  <span
                    className={`text-xs font-semibold px-2 py-1 rounded-full ${
                      doc.status === 'Approved'
                        ? 'bg-green-100 text-green-700'
                        : doc.status === 'Rejected'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}
                  >
                    {doc.status}
                  </span>
                </td>
                <td className="px-4 py-2 text-center space-x-2">
                  <button
                    onClick={() => handleStatusChange(doc.id, 'Approved')}
                    disabled={doc.status === 'Approved'}
                    className="bg-green-500 text-white px-3 py-1 text-xs rounded hover:bg-green-600 disabled:opacity-50"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => handleStatusChange(doc.id, 'Rejected')}
                    disabled={doc.status === 'Rejected'}
                    className="bg-red-500 text-white px-3 py-1 text-xs rounded hover:bg-red-600 disabled:opacity-50"
                  >
                    Reject
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PolicyDocApproval;
