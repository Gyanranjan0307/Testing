import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FiMenu, FiX, FiChevronDown, FiChevronUp } from "react-icons/fi";

// Import all your custom icons
import DashboardIcon from "../../assets/icon1.svg";
import ClaimListIcon from "../../assets/icon2.svg";
import EmailIcon from "../../assets/icon3.svg";
import RoleIcon from "../../assets/icon4.svg";
import CompanySetupIcon from "../../assets/icon5.svg";
import LocationIcon from "../../assets/icon6.svg";
import ProductsIcon from "../../assets/icon7.svg";
import FinanceIcon from "../../assets/icon8.svg";
import CustomersIcon from "../../assets/icon9.svg";
import EmployeeIcon from "../../assets/icon10.svg";
import InsuranceIcon from "../../assets/icon11.svg";
import AssignmentsIcon from "../../assets/icon12.svg";
import ApprovalIcon from "../../assets/icon13.svg";
import ReimbursementIcon from "../../assets/icon14.svg";
import KnowledgeBaseIcon from "../../assets/icon15.svg";
import InvoiceIcon from "../../assets/icon16.svg";
import LogisticIcon from "../../assets/icon17.svg";
import ReportsIcon from "../../assets/icon18.svg";

// Custom Icon Component
const CustomIcon = ({ src, isActive, size = 22, className = "" }) => {
  return (
    <img
      src={src}
      alt="icon"
      style={{
        width: size,
        height: size,
        filter: isActive
          ? "brightness(0) saturate(100%) invert(15%) sepia(100%) saturate(10000%) hue-rotate(210deg) brightness(0.8) contrast(1.2)"
          : "none",
      }}
      className={className}
    />
  );
};

const menuItems = [
  { icon: DashboardIcon, label: "Dashboard", path: "/" },
  { icon: ClaimListIcon, label: "Claim List", path: "/claims" },
  { icon: EmailIcon, label: "Email", path: "/email" },
  { icon: RoleIcon, label: "Role", path: "/role" },
  { icon: CompanySetupIcon, label: "Company Setup", path: "/company-setup" },
  { icon: LocationIcon, label: "Location", path: "/location" },
  { icon: ProductsIcon, label: "Products", path: "/products" },
  { icon: FinanceIcon, label: "Finance", path: "/finance" },
  { icon: CustomersIcon, label: "Customers", path: "/customers" },
  { icon: EmployeeIcon, label: "Employee", path: "/employee" },
  { icon: InsuranceIcon, label: "Insurance", path: "/insurance" },
  { icon: AssignmentsIcon, label: "Assignments", path: "/assignments" },
  {
    icon: ApprovalIcon,
    label: "Approval",
    path: "/approval",
    notification: 20,
    subItems: [
      {
        label: "ILA/PSR Approval",
        path: "/approvals/ila-psr-approval",
        notification: 6,
      },
      {
        label: "LOR Approval",
        path: "/approvals/lor-approval",
        notification: 5,
      },
      {
        label: "Invoice Approval",
        path: "/approvals/invoice-approval",
        notification: 3,
      },
      {
        label: "Invoice Assignment",
        path: "/approvals/assignment-approval",
        notification: 3,
      },
      {
        label: "Customer LOR Approval",
        path: "/approvals/customer-lor-approval ",
        notification: 1,
      },
    ],
  },
  {
    icon: ReimbursementIcon,
    label: "Templates",
    path: "/templates",
    subItems: [
      { label: "Template Item", path: "/templates/item" },
      { label: "Template Display", path: "/templates/display" },
    ],
  },
  { icon: KnowledgeBaseIcon, label: "Reimbursement", path: "/reimbursement" },
  { icon: InvoiceIcon, label: "Knowledge Base", path: "/knowledgebase" },
  { icon: LogisticIcon, label: "Invoice", path: "/invoice" },
  { icon: ReportsIcon, label: "Logistic", path: "/logistic" },
];

const SidebarItem = ({
  item,
  isExpanded,
  isActive,
  isSubItem = false,
  onClick,
  hasChildren,
  isChildExpanded,
}) => {
  return (
    <div
      onClick={onClick}
      className={`
        flex items-center 
        ${
          isExpanded
            ? "px-4 py-3 mx-2 rounded-lg font-['Ubuntu_Sans']"
            : "w-12 h-8 justify-center rounded-xl font-['Ubuntu_Sans']"
        } 
        ${
          isActive
            ? isExpanded
              ? "bg-blue-50 text-blue-600 w-[200px] h-[44px] border border-blue-500"
              : "text-blue-600"
            : "text-gray-500 hover:bg-gray-50"
        }
        cursor-pointer transition-all duration-200 relative
        ${isSubItem ? "ml-4" : ""}
      `}
    >
      <div className="flex-shrink-0 w-[22px] h-[22px] flex items-center justify-center font-['Ubuntu_Sans']">
        <CustomIcon
          src={item.icon}
          isActive={isActive}
          className={`${
            isActive ? "text-blue-600" : "text-gray-500"
          } font-['Ubuntu_Sans']`}
        />
      </div>

      {isExpanded && (
        <div className="flex items-center flex-1 min-w-0 ml-3 font-['Ubuntu_Sans']">
          <span
            className={`${item.label === "Approval" ? "" : "truncate"} ${
              isActive ? "text-blue-600 font-bold" : "text-gray-700"
            } font-['Ubuntu_Sans']`}
            style={{
              fontFamily: "Ubuntu Sans",
              fontSize: "16px",
              lineHeight: "30px",
            }}
          >
            {item.label}
          </span>

          {item.notification && (
            <div className="flex-shrink-0 ml-2 font-['Ubuntu_Sans']">
              <span className="inline-flex items-center justify-center px-2 py-1 text-xs font-medium text-white bg-red-500 rounded-full min-w-[20px] h-5 font-['Ubuntu_Sans']">
                {item.notification}
              </span>
            </div>
          )}

          {hasChildren && (
            <div className="flex-shrink-0 ml-auto font-['Ubuntu_Sans']">
              {isChildExpanded ? (
                <FiChevronUp
                  size={16}
                  className="text-gray-500 font-['Ubuntu_Sans']"
                />
              ) : (
                <FiChevronDown
                  size={16}
                  className="text-gray-500 font-['Ubuntu_Sans']"
                />
              )}
            </div>
          )}
        </div>
      )}

      {!isExpanded && item.notification && (
        <div className="absolute -top-1 -right-1 font-['Ubuntu_Sans']">
          <span className="inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-medium text-white bg-red-500 rounded-full min-w-[16px] h-4 font-['Ubuntu_Sans']">
            {item.notification}
          </span>
        </div>
      )}
    </div>
  );
};

const SubItem = ({ subItem, isActive, onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`
        flex items-center gap-3 px-4 py-2 mx-2 ml-4 rounded-lg 
        cursor-pointer transition-all duration-200 font-['Ubuntu_Sans']
        ${isActive ? "text-blue-600 border border-blue-500" : "text-gray-500"}
      `}
    >
      <div className="flex-shrink-0 w-[22px] h-[22px] flex items-center justify-center font-['Ubuntu_Sans']">
        <span
          className="text-gray-400 text-lg font-bold font-['Ubuntu_Sans']"
          style={{
            width: "6px",
            height: "1.5px",
            borderRadius: "2px",
            backgroundColor: "#9CA3AF",
            display: "block",
          }}
        ></span>
      </div>

      <div className="flex items-center justify-between flex-1 min-w-0 font-['Ubuntu_Sans']">
        <span
          className={`truncate ${
            isActive ? "text-blue-600" : "text-gray-700"
          } font-['Ubuntu_Sans']`}
          style={{
            fontFamily: "Ubuntu Sans",
            fontWeight: 500,
            fontSize: "14px",
            lineHeight: "18px",
          }}
        >
          {subItem.label}
        </span>

        {subItem.notification && (
          <div className="flex-shrink-0 font-['Ubuntu_Sans']">
            <span className="inline-flex items-center justify-center px-2 py-1 text-xs font-medium text-white bg-red-500 rounded-full min-w-[20px] h-5 font-['Ubuntu_Sans']">
              {subItem.notification}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

const Sidebar = ({ isExpanded, setIsExpanded }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [expandedItems, setExpandedItems] = useState(new Set());

  const handleMenuToggle = () => {
    setIsExpanded(!isExpanded);
  };

  const handleItemClick = (path, hasSubItems) => {
    if (hasSubItems) {
      setExpandedItems((prev) => {
        const newSet = new Set(prev);
        if (newSet.has(path)) {
          newSet.delete(path);
        } else {
          newSet.add(path);
        }
        return newSet;
      });
    } else {
      navigate(path);
    }
  };

  return (
    <aside
      className={`font-['Ubuntu_Sans'] overflow-x-auto 
      fixed left-0 top-[66px] h-[calc(100vh-66px)] bg-white shadow-md z-20 
      transition-all duration-300 ease-in-out
      ${isExpanded ? "w-[240px]" : "w-[66px] rounded-br-[20px]"}
    `}
    >
      {/* Menu Toggle Section */}
      <div className="flex items-center justify-between p-4 border-b border-gray-100 font-['Ubuntu_Sans']">
        <button
          onClick={handleMenuToggle}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors mt-2 font-['Ubuntu_Sans']"
        >
          {isExpanded ? (
            <FiX size={20} className="text-gray-600 font-['Ubuntu_Sans']" />
          ) : (
            <FiMenu size={20} className="text-gray-600 font-['Ubuntu_Sans']" />
          )}
        </button>

        {isExpanded && (
          <span className="font-['Ubuntu_Sans'] font-medium text-base leading-[30px] text-gray-700 w-[96px] h-[30px] absolute top-[30px] left-[52px]">
            Menu Toggle
          </span>
        )}
      </div>

      {/* Navigation Items */}
      <div className="flex-1  overflow-y-auto py-4 max-h-[calc(100vh-150px)] hide-scrollbar font-['Ubuntu_Sans']">
        <nav
          className={`${
            isExpanded
              ? "space-y-1"
              : "space-y-[11px] flex flex-col items-center"
          } font-['Ubuntu_Sans']`}
        >
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            const hasSubItems = item.subItems && item.subItems.length > 0;
            const isExpandedItem = expandedItems.has(item.path);

            return (
              <div key={item.label} className="font-['Ubuntu_Sans']">
                <SidebarItem
                  item={item}
                  isExpanded={isExpanded}
                  isActive={isActive}
                  onClick={() => handleItemClick(item.path, hasSubItems)}
                  hasChildren={hasSubItems}
                  isChildExpanded={isExpandedItem}
                />

                {/* Sub-items */}
                {isExpanded && hasSubItems && isExpandedItem && (
                  <div
                    className={`${
                      item.label === "Approval"
                        ? "bg-blue-50 rounded-lg mx-2 my-1"
                        : ""
                    } font-['Ubuntu_Sans']`}
                  >
                    {item.subItems.map((subItem) => (
                      <SubItem
                        key={subItem.path}
                        subItem={subItem}
                        isActive={location.pathname === subItem.path}
                        onClick={() => handleItemClick(subItem.path, false)}
                      />
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </div>
    </aside>
  );
};
export default Sidebar;
