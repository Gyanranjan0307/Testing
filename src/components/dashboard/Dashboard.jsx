import React from 'react';

const Dashboard = () => {
  const stats = [
    { label: 'Total Claims', value: 132, color: 'bg-blue-100 text-blue-600' },
    { label: 'Pending Claims', value: 24, color: 'bg-yellow-100 text-yellow-600' },
    { label: 'In Progress', value: 56, color: 'bg-purple-100 text-purple-600' },
    { label: 'Closed Claims', value: 52, color: 'bg-green-100 text-green-600' },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-gray-800">📊 Claim Dashboard</h2>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className={`rounded-lg p-4 shadow-sm ${stat.color} border`}
          >
            <div className="text-sm font-medium">{stat.label}</div>
            <div className="text-2xl font-bold">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Reminders / Alerts */}
      <div className="bg-white rounded-lg shadow p-4 border">
        <h3 className="text-lg font-semibold mb-2">🔔 Reminders & Alerts</h3>
        <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
          <li>5 claims pending surveyor assignment</li>
          <li>3 ILA reports overdue</li>
          <li>2 claims waiting for supervisor approval</li>
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;
