import React, { useState } from 'react';

const mockLORRequests = [
  {
    id: 1,
    customerName: 'Amit Patel',
    documentName: 'LOR_Amit_2025.pdf',
    requestDate: '2025-07-18',
    status: 'Pending',
  },
  {
    id: 2,
    customerName: 'Neha Shah',
    documentName: 'LOR_Neha_2025.pdf',
    requestDate: '2025-07-17',
    status: 'Approved',
  },
  {
    id: 3,
    customerName: 'Raj Mehta',
    documentName: 'LOR_Raj_2025.pdf',
    requestDate: '2025-07-16',
    status: 'Rejected',
  },
];

const CustomerLORApproval = () => {
  const [requests, setRequests] = useState(mockLORRequests);

  const handleAction = (id, newStatus) => {
    const updated = requests.map((req) =>
      req.id === id ? { ...req, status: newStatus } : req
    );
    setRequests(updated);
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Customer LOR Approval</h2>

      <div className="overflow-x-auto rounded shadow border">
        <table className="min-w-full bg-white text-sm">
          <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
            <tr>
              <th className="px-6 py-3 text-left">Customer</th>
              <th className="px-6 py-3 text-left">LOR Document</th>
              <th className="px-6 py-3 text-left">Requested On</th>
              <th className="px-6 py-3 text-left">Status</th>
              <th className="px-6 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((req) => (
              <tr key={req.id} className="border-t hover:bg-gray-50">
                <td className="px-6 py-4">{req.customerName}</td>
                <td className="px-6 py-4">
                  <a href="#" className="text-blue-600 underline">{req.documentName}</a>
                </td>
                <td className="px-6 py-4">{req.requestDate}</td>
                <td className="px-6 py-4">
                  <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                    req.status === 'Approved'
                      ? 'bg-green-100 text-green-700'
                      : req.status === 'Rejected'
                      ? 'bg-red-100 text-red-700'
                      : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {req.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-center space-x-2">
                  <button
                    onClick={() => handleAction(req.id, 'Approved')}
                    disabled={req.status === 'Approved'}
                    className="bg-green-500 text-white px-3 py-1 text-xs rounded hover:bg-green-600 disabled:opacity-50"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => handleAction(req.id, 'Rejected')}
                    disabled={req.status === 'Rejected'}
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

export default CustomerLORApproval;
