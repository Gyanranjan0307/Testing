import React, { useState } from 'react';

const mockInvoices = [
  {
    id: 1,
    customer: 'Amit Patel',
    invoiceNo: 'INV-001',
    amount: '₹15,000',
    date: '2025-07-18',
    status: 'Pending',
    file: 'invoice1.pdf',
  },
  {
    id: 2,
    customer: 'Seema Reddy',
    invoiceNo: 'INV-002',
    amount: '₹22,300',
    date: '2025-07-16',
    status: 'Approved',
    file: 'invoice2.pdf',
  },
];

const InvoiceApproval = () => {
  const [invoices, setInvoices] = useState(mockInvoices);

  const updateStatus = (id, status) => {
    setInvoices((prev) =>
      prev.map((inv) => (inv.id === id ? { ...inv, status } : inv))
    );
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Invoice Approval</h2>

      <div className="overflow-x-auto shadow border rounded">
        <table className="min-w-full bg-white text-sm">
          <thead className="bg-gray-100 text-gray-700 uppercase text-xs">
            <tr>
              <th className="px-4 py-3 text-left">Customer</th>
              <th className="px-4 py-3 text-left">Invoice No</th>
              <th className="px-4 py-3 text-left">Amount</th>
              <th className="px-4 py-3 text-left">Date</th>
              <th className="px-4 py-3 text-left">File</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((inv) => (
              <tr key={inv.id} className="border-t hover:bg-gray-50">
                <td className="px-4 py-2">{inv.customer}</td>
                <td className="px-4 py-2">{inv.invoiceNo}</td>
                <td className="px-4 py-2">{inv.amount}</td>
                <td className="px-4 py-2">{inv.date}</td>
                <td className="px-4 py-2">
                  <a href="#" className="text-blue-500 underline">{inv.file}</a>
                </td>
                <td className="px-4 py-2">
                  <span
                    className={`text-xs font-semibold px-2 py-1 rounded-full ${
                      inv.status === 'Approved'
                        ? 'bg-green-100 text-green-700'
                        : inv.status === 'Rejected'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}
                  >
                    {inv.status}
                  </span>
                </td>
                <td className="px-4 py-2 text-center space-x-2">
                  <button
                    onClick={() => updateStatus(inv.id, 'Approved')}
                    disabled={inv.status === 'Approved'}
                    className="bg-green-500 text-white px-3 py-1 text-xs rounded hover:bg-green-600 disabled:opacity-50"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => updateStatus(inv.id, 'Rejected')}
                    disabled={inv.status === 'Rejected'}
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

export default InvoiceApproval;
