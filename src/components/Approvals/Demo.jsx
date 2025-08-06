import React from 'react';

const approvalData = [
  { label: 'Surveyor Approvals', count: 0, color: 'bg-pink-600' },
  { label: 'ILA/PSR Approvals', count: 12, color: 'bg-purple-600' },
  { label: 'LOR Approvals', count: 57, color: 'bg-blue-600' },
  { label: 'Invoice Approvals', count: 11, color: 'bg-green-500' },
  { label: 'Assignment Approvals', count: 4, color: 'bg-red-500' },
  { label: 'Customer Approval', count: 0, color: 'bg-gray-500' },
  { label: 'PolicyDoc Approval', count: 3, color: 'bg-amber-700' },
  { label: 'Credit Limit Approvals', count: 0, color: 'bg-yellow-400' },
];

const Demo = () => {
  const total = approvalData.reduce((sum, item) => sum + item.count, 0);

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Approvals Pending</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {approvalData.map((item, index) => (
          <div
            key={index}
            className={`rounded-md p-4 text-white shadow-md ${item.color} flex flex-col justify-center items-center h-24`}
          >
            <p className="text-2xl font-bold">{item.count}</p>
            <p className="text-sm text-center">{item.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 text-2xl font-bold text-black">
        Total: {total}
      </div>
    </div>
  );
};

export default Demo;
