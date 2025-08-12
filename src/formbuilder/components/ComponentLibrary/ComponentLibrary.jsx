import React, { useState } from "react";
import {
  FaHashtag,
  FaRegSquare,
  FaMinus,
  FaIdBadge,
  FaUserShield,
  FaRegEdit ,
} from "react-icons/fa";
import { BsTextareaT } from "react-icons/bs";
import { RiLockPasswordLine } from "react-icons/ri";
import { HiMiniCalendarDateRange } from "react-icons/hi2";
import { PiFiles } from "react-icons/pi";
import { BsCloudArrowUp } from "react-icons/bs";
import { MdOutlineNewLabel,MdAutoGraph,MdOutlineMail  } from "react-icons/md";
import { IoToggleOutline,IoCheckboxOutline } from "react-icons/io5";
import { GoSingleSelect } from "react-icons/go";
import { GrRadialSelected } from "react-icons/gr";
import { LiaTextWidthSolid } from "react-icons/lia";
import { HiH1 } from "react-icons/hi2";
import { TbNewSection } from "react-icons/tb";
import { RxRowSpacing,RxSpaceEvenlyHorizontally  } from "react-icons/rx";
import { LuPhone } from "react-icons/lu";

const COMPONENTS = [
  { type: "input", label: "Text", icon: <LiaTextWidthSolid /> },
  { type: "email", label: "Email", icon: <MdOutlineMail /> },
  { type: "phone", label: "Phone", icon: <LuPhone /> },
  { type: "number", label: "Number", icon: <FaHashtag /> },
  { type: "textarea", label: "Text Area", icon: < FaRegEdit/> },
  { type: "checkbox", label: "Checkbox", icon: <IoCheckboxOutline /> },
  { type: "radio", label: "Radio", icon: <GrRadialSelected /> },
  { type: "select", label: "Dropdown", icon: <GoSingleSelect /> },
  { type: "toggle", label: "Toggle", icon: <IoToggleOutline /> },
  { type: "button", label: "Button", icon: <FaRegSquare /> },
  { type: "header", label: "Header", icon: <HiH1 /> },
  { type: "label", label: "Label", icon: <MdOutlineNewLabel /> },
  { type: "file", label: "File", icon: <BsCloudArrowUp /> },
  { type: "file-multiple", label: "Files", icon: <PiFiles /> },
  { type: "divider", label: "Divider", icon: <RxRowSpacing /> },
  { type: "date", label: "Date & Time", icon: <HiMiniCalendarDateRange /> },
  { type: "section", label: "Section", icon: <TbNewSection /> },
  { type: "Status", label: "Status", icon: <MdAutoGraph /> },
  { type: "Spacer", label: "Spacer", icon: <RxSpaceEvenlyHorizontally /> },
  { type: "Text-editor", label: "Text editor", icon: <BsTextareaT  /> },
];

const SYSTEM_COMPONENTS = [
  { type: "user_id", label: "User ID", icon: <FaIdBadge /> },
  { type: "admin_note", label: "Admin Note", icon: <FaUserShield /> },
];

const ComponentLibrary = ({ onDragStart }) => {
  const [activeTab, setActiveTab] = useState("fields");

  const currentComponents =
    activeTab === "fields" ? COMPONENTS : SYSTEM_COMPONENTS;

  return (
    <div className="w-70 bg-white rounded-xl border-r border-gray-200 flex flex-col h-full justify-center items-center ">
      {/* Tabs */}

      <div className="flex  mt-4 rounded-lg bg-gray-100 p-1">
        <button
          className={`w-28 text-sm font-medium py-2 rounded-lg text-center transition duration-150 ${
            activeTab === "fields" ? "bg-blue-600 text-white" : "text-black"
          }`}
          onClick={() => setActiveTab("fields")}
        >
          Fields
        </button>

        <div className="relative w-28">
          <button
            className={`w-full text-sm font-medium py-2 rounded-lg text-center transition duration-150 ${
              activeTab === "system" ? "bg-blue-600 text-white" : "text-black"
            }`}
            onClick={() => setActiveTab("system")}
          >
            System Fields
          </button>
        </div>
      </div>

      {/* Component List */}
      <div className="flex-1 overflow-y-auto p-3 ">
        <div className="grid grid-cols-2 gap-3">
          {currentComponents.map(({ type, label, icon }) => (
            <div
              key={type}
              draggable
              onDragStart={(e) => onDragStart(e, null, type)}
              className="flex items-center p-2 bg-white rounded-md border border-gray-300 
                         hover:border-blue-400 hover:shadow-sm cursor-move transition-all 
                         duration-150 cursor-grab "
            >
              <span className="text-gray-500 text-md mr-2">{icon}</span>
              <span className="text-xs font-medium text-gray-700">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ComponentLibrary;
