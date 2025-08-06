import React from "react";
import ColumnDropdown from "../DynamicTable/ColumnDropdown";
import DynamicTable from "../DynamicTable/DynamicTable";
import { useColumnDragDrop } from "../../hooks/useColumnDragDrop";

const initialColumns = [
  { field: "grNo", label: "GR No.", visible: true },
  { field: "insurer", label: "Insurer", visible: true },
  { field: "insured", label: "Insured", visible: true },
  { field: "policyType", label: "Policy Type", visible: true },
  { field: "col", label: "COL", visible: true },
  { field: "nol", label: "NOL", visible: true },
  { field: "loss", label: "Estimated Loss", visible: true },
  { field: "status", label: "Status", visible: true },
];



const dummyData = [
  {
    grNo: "IN11-1514-1545-0000",
    insurer: "Reliance General     Insurance Co Ltd",
    insured: "Kamlesh Shahoo",
    policyType: "Marin Insurance",
    col: "Collision",
    nol: "Damage",
    loss: "₹ 250,000",
    status: "ILA Process",
  },
  {
    grNo: "IN11-1514-1669-9991",
    insurer: "Tata AIG",
    insured: "Dinesh Kumar Patel",
    policyType: "Fire Insurance",
    col: "Short Circuit",
    nol: "Burnout",
    loss: "₹ 195,000",
    status: "Closed",
  },
];

const ClaimList = () => {
  const { columns, handleVisibilityChange, handleDrag } =
    useColumnDragDrop(initialColumns);

  return (
    <div className="px-6 py-4 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-800">Claim List</h2>
        <ColumnDropdown
          columns={columns}
          onToggle={handleVisibilityChange}
          handleDrag={handleDrag}
        />
      </div>

      <DynamicTable
        columns={columns}
        data={dummyData}
        handleDrag={handleDrag}
      />
    </div>
  );
};

export default ClaimList;
