import React, { useState } from 'react';

const mockCreditRequests = [
  {
    id: 1,
    company: 'ABC Insurance Co.',
    requestedLimit: '₹1,50,000',
    date: '2025-07-18',
    status: 'Pending',
  },
  {
    id: 2,
    company: 'XYZ General Ltd.',
    requestedLimit: '₹2,00,000',
    date: '2025-07-16',
    status: 'Approved',
  },
  {
    id: 3,
    company: 'LMN Secure Corp.',
    requestedLimit: '₹1,20,000',
    date: '2025-07-14',
    status: 'Rejected',
  },
];

const CreditLimitApproval = () => {
  const [requests, setRequests] = useState(mockCreditRequests);

  const handleApprove = (id) => {
    const updated = requests.map((req) =>
      req.id === id ? { ...req, status: 'Approved' } : req
    );
    setRequests(updated);
  };

  const handleReject = (id) => {
    const updated = requests.map((req) =>
      req.id === id ? { ...req, status: 'Rejected' } : req
    );
    setRequests(updated);
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Credit Limit Approval</h2>

      <div className="overflow-x-auto rounded border border-gray-200 shadow">
        <table className="min-w-full bg-white text-sm text-left">
          <thead className="bg-gray-100 text-xs uppercase text-gray-600">
            <tr>
              <th className="px-6 py-3">Company</th>
              <th className="px-6 py-3">Requested Limit</th>
              <th className="px-6 py-3">Date</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((req) => (
              <tr key={req.id} className="border-t hover:bg-gray-50">
                <td className="px-6 py-4">{req.company}</td>
                <td className="px-6 py-4">{req.requestedLimit}</td>
                <td className="px-6 py-4">{req.date}</td>
                <td className="px-6 py-4">
                  <span
                    className={`px-2 py-1 rounded text-xs font-semibold ${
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
                <td className="px-6 py-4 text-center space-x-2">
                  <button
                    onClick={() => handleApprove(req.id)}
                    disabled={req.status === 'Approved'}
                    className="px-3 py-1 text-xs bg-green-500 text-white rounded hover:bg-green-600 disabled:opacity-50"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => handleReject(req.id)}
                    disabled={req.status === 'Rejected'}
                    className="px-3 py-1 text-xs bg-red-500 text-white rounded hover:bg-red-600 disabled:opacity-50"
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

export default CreditLimitApproval;
