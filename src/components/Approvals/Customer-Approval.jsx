import React, { useState } from 'react';

const mockCustomers = [
  {
    id: 1,
    name: 'Rahul Sharma',
    email: 'rahul@example.com',
    requestDate: '2025-07-19',
    status: 'Pending',
  },
  {
    id: 2,
    name: 'Priya Mehta',
    email: 'priya@example.com',
    requestDate: '2025-07-18',
    status: 'Approved',
  },
  {
    id: 3,
    name: 'Karan Patel',
    email: 'karan@example.com',
    requestDate: '2025-07-17',
    status: 'Rejected',
  },
];

const CustomerApproval = () => {
  const [customers, setCustomers] = useState(mockCustomers);

  const handleAction = (id, action) => {
    const updated = customers.map((customer) =>
      customer.id === id ? { ...customer, status: action } : customer
    );
    setCustomers(updated);
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Customer Approval</h2>

      <div className="overflow-x-auto border rounded shadow">
        <table className="min-w-full bg-white text-sm">
          <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
            <tr>
              <th className="px-6 py-3 text-left">Customer Name</th>
              <th className="px-6 py-3 text-left">Email</th>
              <th className="px-6 py-3 text-left">Request Date</th>
              <th className="px-6 py-3 text-left">Status</th>
              <th className="px-6 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((customer) => (
              <tr key={customer.id} className="border-t hover:bg-gray-50">
                <td className="px-6 py-4">{customer.name}</td>
                <td className="px-6 py-4">{customer.email}</td>
                <td className="px-6 py-4">{customer.requestDate}</td>
                <td className="px-6 py-4">
                  <span
                    className={`text-xs font-semibold px-2 py-1 rounded-full ${
                      customer.status === 'Approved'
                        ? 'bg-green-100 text-green-700'
                        : customer.status === 'Rejected'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}
                  >
                    {customer.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-center space-x-2">
                  <button
                    onClick={() => handleAction(customer.id, 'Approved')}
                    disabled={customer.status === 'Approved'}
                    className="bg-green-500 text-white px-3 py-1 text-xs rounded hover:bg-green-600 disabled:opacity-50"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => handleAction(customer.id, 'Rejected')}
                    disabled={customer.status === 'Rejected'}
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

export default CustomerApproval;
