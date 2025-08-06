import React, { useState } from 'react';

const sampleData = [
  {
    id: 1,
    surveyor: 'Jay Desai',
    policyNumber: 'POL123456',
    dateRequested: '2025-07-18',
    document: 'ILA_PSR_Jay.pdf',
    status: 'Pending',
  },
  {
    id: 2,
    surveyor: 'Kavita Shah',
    policyNumber: 'POL654321',
    dateRequested: '2025-07-17',
    document: 'ILA_PSR_Kavita.pdf',
    status: 'Approved',
  },
];

const ILA_PSR_Approval = () => {
  const [requests, setRequests] = useState(sampleData);

  const handleStatusChange = (id, newStatus) => {
    const updated = requests.map((item) =>
      item.id === id ? { ...item, status: newStatus } : item
    );
    setRequests(updated);
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">ILA / PSR Approval</h2>

      <div className="overflow-x-auto rounded shadow border">
        <table className="min-w-full text-sm bg-white">
          <thead className="bg-gray-100 text-gray-700 text-xs uppercase">
            <tr>
              <th className="px-6 py-3 text-left">Surveyor</th>
              <th className="px-6 py-3 text-left">Policy #</th>
              <th className="px-6 py-3 text-left">Date</th>
              <th className="px-6 py-3 text-left">Document</th>
              <th className="px-6 py-3 text-left">Status</th>
              <th className="px-6 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((item) => (
              <tr key={item.id} className="border-t hover:bg-gray-50">
                <td className="px-6 py-4">{item.surveyor}</td>
                <td className="px-6 py-4">{item.policyNumber}</td>
                <td className="px-6 py-4">{item.dateRequested}</td>
                <td className="px-6 py-4">
                  <a href="#" className="text-blue-600 underline">{item.document}</a>
                </td>
                <td className="px-6 py-4">
                  <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                    item.status === 'Approved'
                      ? 'bg-green-100 text-green-700'
                      : item.status === 'Rejected'
                      ? 'bg-red-100 text-red-700'
                      : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {item.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-center space-x-2">
                  <button
                    onClick={() => handleStatusChange(item.id, 'Approved')}
                    disabled={item.status === 'Approved'}
                    className="bg-green-500 text-white px-3 py-1 text-xs rounded hover:bg-green-600 disabled:opacity-50"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => handleStatusChange(item.id, 'Rejected')}
                    disabled={item.status === 'Rejected'}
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

export default ILA_PSR_Approval;
