import React from "react";

export default function LORPage() {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="bg-white rounded-lg shadow p-6 space-y-6">
        <div className="flex items-center justify-between border-b pb-2">
          <h1 className="text-lg font-semibold">LOR - IN1-1514-1545-0000</h1>
          <span className="text-sm text-gray-500">Last updated: 16 mins ago</span>
        </div>

        {/* Claim Documents Section */}
        <Section title="Claim Documents" controls>
          <DocumentRow label="Claim Form duly filled in/stamped & signed" type="Original" status="Received" />
          <DocumentRow label="Claim bill with supporting documents" type="Copy" status="Pending" addButton />
        </Section>

        {/* Insurance Related Section */}
        <Section title="Insurance Related">
          <DocumentRow label="Value at risk statement giving list of items installed" type="Original" status="Pending" />
          <DocumentRow label="List of locations covered by you / list of location submitted" type="Copy" status="Waived" addButton />
        </Section>

        {/* Notice LOR */}
        <Section title="Notice LOR">
          <textarea placeholder="Opening Paragraph" className="w-full border rounded p-2 h-20" />
          <textarea placeholder="Closing Paragraph" className="w-full border rounded p-2 h-20" />
        </Section>

        {/* Action Buttons */}
        <div className="flex justify-end space-x-3">
          <button className="px-4 py-2 rounded bg-gray-200">Cancel</button>
          <button className="px-4 py-2 rounded bg-green-500 text-white">Save</button>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children, controls }) {
  return (
    <div className="border rounded-md">
      <div className="bg-gray-100 p-3 font-semibold flex justify-between items-center">
        <span>{title}</span>
        {controls && (
          <div>
            <button className="text-blue-600 text-sm mr-4">Expand All</button>
            <button className="text-blue-600 text-sm">Collapse All</button>
          </div>
        )}
      </div>
      <div className="p-4 space-y-4">{children}</div>
    </div>
  );
}

function DocumentRow({ label, type, status, addButton }) {
  const typeColor = type === "Original" ? "green" : "red";
  const statusColors = {
    Pending: "bg-orange-500 text-white",
    Partial: "bg-gray-200",
    Received: "bg-green-500 text-white",
    Waived: "bg-red-500 text-white",
  };

  return (
    <div className="border p-3 rounded-md">
      <label className="flex items-center space-x-2">
        <input type="checkbox" defaultChecked />
        <span>{label}</span>
      </label>
      <div className="mt-2 flex items-center space-x-4 flex-wrap">
        <input type="date" className="border rounded px-2 py-1" />
        <span className={`text-xs bg-${typeColor}-100 text-${typeColor}-700 px-2 py-0.5 rounded-full border border-${typeColor}-400`}>{type}</span>
        <div className="flex space-x-2 text-sm">
          {Object.keys(statusColors).map((s) => (
            <button
              key={s}
              className={`px-3 py-0.5 rounded ${status === s ? statusColors[s] : "bg-gray-200"}`}
            >
              {s}
            </button>
          ))}
        </div>
        {addButton && <button className="ml-auto text-blue-600 text-sm">+ Add New Document</button>}
      </div>
    </div>
  );
}
