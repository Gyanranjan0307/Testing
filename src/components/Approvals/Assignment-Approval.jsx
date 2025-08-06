import React, { useState } from 'react';

const mockData = [
  {
    id: 1,
    name: 'Surveyor Assignment - Claim #1234',
    assignedTo: 'John Doe',
    date: '2025-07-20',
    status: 'Pending',
  },
  {
    id: 2,
    name: 'Surveyor Assignment - Claim #5678',
    assignedTo: 'Jane Smith',
    date: '2025-07-19',
    status: 'Approved',
  },
  {
    id: 3,
    name: 'Surveyor Assignment - Claim #9876',
    assignedTo: 'Mike Johnson',
    date: '2025-07-18',
    status: 'Rejected',
  },
];

const AssignmentApproval = () => {
  const [data, setData] = useState(mockData);

  const handleApprove = (id) => {
    const updated = data.map((item) =>
      item.id === id ? { ...item, status: 'Approved' } : item
    );
    setData(updated);
  };

  const handleReject = (id) => {
    const updated = data.map((item) =>
      item.id === id ? { ...item, status: 'Rejected' } : item
    );
    setData(updated);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Assignment Approval</h1>

      <div className="overflow-x-auto rounded-lg shadow border border-gray-200">
        <table className="min-w-full text-sm text-left text-gray-700 bg-white">
          <thead className="bg-gray-100 text-xs uppercase text-gray-500">
            <tr>
              <th className="px-6 py-3">Assignment</th>
              <th className="px-6 py-3">Assigned To</th>
              <th className="px-6 py-3">Date</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr
                key={item.id}
                className="border-t hover:bg-gray-50 transition"
              >
                <td className="px-6 py-4">{item.name}</td>
                <td className="px-6 py-4">{item.assignedTo}</td>
                <td className="px-6 py-4">{item.date}</td>
                <td className="px-6 py-4 font-medium">
                  <span
                    className={`px-2 py-1 rounded text-xs font-semibold ${
                      item.status === 'Approved'
                        ? 'bg-green-100 text-green-700'
                        : item.status === 'Rejected'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}
                  >
                    {item.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-center space-x-2">
                  <button
                    onClick={() => handleApprove(item.id)}
                    disabled={item.status === 'Approved'}
                    className="px-3 py-1 text-xs bg-green-500 text-white rounded hover:bg-green-600 disabled:opacity-50"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => handleReject(item.id)}
                    disabled={item.status === 'Rejected'}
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

export default AssignmentApproval;
