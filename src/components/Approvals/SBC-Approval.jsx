import React, { useState } from 'react';

const mockSBCRequests = [
  {
    id: 1,
    name: 'Rajesh Mehta',
    sbcAmount: '₹15,000',
    submittedOn: '2025-07-10',
    status: 'Pending',
  },
  {
    id: 2,
    name: 'Kavita Shah',
    sbcAmount: '₹22,500',
    submittedOn: '2025-07-15',
    status: 'Approved',
  },
];

const SBCApproval = () => {
  const [requests, setRequests] = useState(mockSBCRequests);

  const handleStatusChange = (id, newStatus) => {
    setRequests(prev =>
      prev.map(req =>
        req.id === id ? { ...req, status: newStatus } : req
      )
    );
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">SBC Approval Requests</h2>

      <div className="overflow-x-auto bg-white rounded shadow border">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-gray-100 text-gray-700 text-xs uppercase">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">SBC Amount</th>
              <th className="px-4 py-3">Submitted On</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {requests.map(req => (
              <tr key={req.id} className="border-t hover:bg-gray-50">
                <td className="px-4 py-2">{req.name}</td>
                <td className="px-4 py-2">{req.sbcAmount}</td>
                <td className="px-4 py-2">{req.submittedOn}</td>
                <td className="px-4 py-2">
                  <span
                    className={`text-xs font-semibold px-2 py-1 rounded-full ${
                      req.status === 'Approved'
                        ? 'bg-green-100 text-green-700'
                        : req.status === 'Rejected'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}
                  >
                    {req.status}
                  </span>
                </td>
                <td className="px-4 py-2 text-center space-x-2">
                  <button
                    onClick={() => handleStatusChange(req.id, 'Approved')}
                    disabled={req.status === 'Approved'}
                    className="bg-green-500 text-white px-3 py-1 text-xs rounded hover:bg-green-600 disabled:opacity-50"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => handleStatusChange(req.id, 'Rejected')}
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

export default SBCApproval;
