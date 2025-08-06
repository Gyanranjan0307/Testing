import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  FaHome,
  FaFileAlt,
  FaUserCheck,
  FaClipboardCheck,
  FaCog,
  FaListUl,
  FaWpforms,
  FaUserPlus,
  FaClock,
  FaEnvelope,
  FaChevronLeft,
  FaChevronRight,
  FaAngleDown,
  FaAngleRight
} from 'react-icons/fa';

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [role, setRole] = useState("Admin");
  const [approvalsOpen, setApprovalsOpen] = useState(true);

  const navItems = [
    { label: 'Dashboard', path: '/dashboard', icon: <FaHome /> },
    { label: 'Claims', path: '/claims', icon: <FaFileAlt /> },
    { label: 'Timeline', path: '/timeline', icon: <FaClock /> },
    { label: 'Assign Surveyor', path: '/assign-surveyor', icon: <FaUserCheck /> },
    { label: 'Invoice', path: '/invoice', icon: <FaListUl /> },
    { label: 'Form Builder', path: '/form-builder', icon: <FaWpforms /> },
    { label: 'Forms', path: '/forms', icon: <FaWpforms /> },
    
    { label: 'Settings', path: '/setting', icon: <FaCog /> },
    { label: 'Sign In', path: '/signin', icon: <FaUserPlus /> },
    { label: 'Mail Inbox', path: '/mail-inbox', icon: <FaEnvelope /> },
  ];

  const approvalSubItems = [
    { label: 'ILA/PSR Approval', path: '/approvals/ila-psr-approval' },
    { label: 'LOR Approval', path: '/approvals/lor-approval' },
    { label: 'Invoice Approval', path: '/approvals/invoice-approval' },
    { label: 'SBC Approval', path: '/approvals/sbc-approval' },
    { label: 'Assignment Approval', path: '/approvals/assignment-approval' },
    { label: 'Credit Limit Approval', path: '/approvals/credit-limit-approval' },
    { label: 'PolicyDoc Approval', path: '/approvals/policy-doc-approval' },
    { label: 'Customer Approval', path: '/approvals/customer-approval' },
    { label: 'Customer LOR Approval', path: '/approvals/customer-lor-approval' },
  ];

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth < 768) setIsCollapsed(true);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    // Redirect to relevant default page when role changes
    if (role === "Admin") {
      navigate("/dashboard");
    } else {
      navigate("/approvals");
    }
  }, [role]);

  const toggleSidebar = () => setIsCollapsed(!isCollapsed);
  const toggleApprovals = () => setApprovalsOpen(!approvalsOpen);

  return (
    <>
      <aside
        className={`bg-white shadow-lg border-r fixed top-0 left-0 h-full transition-all duration-300 z-40 mt-16
        ${isCollapsed ? 'w-20' : 'w-64'}`}
      >
        <div className="h-full flex flex-col overflow-y-auto">
        {/* Header + Collapse Button */}
        <div className={`flex items-center justify-between px-6 py-4 border-b ${isCollapsed ? 'px-3' : ''}`}>
          <div className="text-2xl font-bold text-blue-600">
            {isCollapsed ? "CC" : "Claim CMS"}
          </div>
          <button
            onClick={toggleSidebar}
            className="text-gray-500 hover:text-gray-700"
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? <FaChevronRight /> : <FaChevronLeft />}
          </button>
        </div>

        {/* Role Dropdown */}
        {!isCollapsed && (
          <div className="px-6 mt-4">
            <label htmlFor="role" className="text-sm font-medium text-gray-600">Select Role</label>
            <select
              id="role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full mt-1 p-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="Admin">Admin</option>
              <option value="Approval">Approval</option>
            </select>
          </div>
        )}

        {/* Navigation */}
        <nav className="mt-4 space-y-1">
          {role === "Admin" && (
            <>
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`group flex items-center px-6 py-3 text-sm font-medium transition-all relative
                    ${location.pathname === item.path
                      ? 'bg-blue-100 text-blue-600 border-r-4 border-blue-600'
                      : 'text-gray-700 hover:bg-gray-100'}
                    ${isCollapsed ? 'justify-center px-3' : ''}`}
                >
                  <span className={`${!isCollapsed ? 'mr-3' : ''}`}>{item.icon}</span>
                  {!isCollapsed && item.label}
                  {isCollapsed && (
                    <span className="absolute left-full ml-4 px-2 py-1 bg-gray-800 text-white text-sm rounded opacity-0 group-hover:opacity-100 whitespace-nowrap z-50">
                      {item.label}
                    </span>
                  )}
                </Link>
              ))}

              {/* Approval Dropdown */}
              <div>
                <button
                  onClick={toggleApprovals}
                  className={`w-full flex items-center px-6 py-3 text-sm font-medium text-left hover:bg-gray-100 ${
                    isCollapsed ? 'justify-center px-3' : ''
                  }`}
                >
                  <span className={`${!isCollapsed ? 'mr-3' : ''}`}><FaClipboardCheck /></span>
                  {!isCollapsed && "Approvals"}
                  <span className="ml-auto">{!isCollapsed && (approvalsOpen ? <FaAngleDown /> : <FaAngleRight />)}</span>
                </button>
                {approvalsOpen && !isCollapsed && (
                  <div className="pl-12 space-y-1">
                    {approvalSubItems.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        className={`block py-2 text-sm font-medium hover:text-blue-600 ${
                          location.pathname === item.path ? 'text-blue-600 font-semibold' : 'text-gray-600'
                        }`}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}

          {role === "Approval" && (
            <div>
             <Link
  to="/approvals"
  onClick={() => setApprovalsOpen(true)}
  className={`w-full flex items-center px-6 py-3 text-sm font-medium text-left hover:bg-gray-100 ${
    isCollapsed ? 'justify-center px-3' : ''
  }`}
>
  <span className={`${!isCollapsed ? 'mr-3' : ''}`}><FaClipboardCheck /></span>
  {!isCollapsed && "Approvals"}
  <span className="ml-auto">
    {!isCollapsed && (approvalsOpen ? <FaAngleDown /> : <FaAngleRight />)}
  </span>
</Link>
              {approvalsOpen && !isCollapsed && (
                <div className="pl-12 space-y-1">
                  {approvalSubItems.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`block py-2 text-sm font-medium hover:text-blue-600 ${
                        location.pathname === item.path ? 'text-blue-600 font-semibold' : 'text-gray-600'
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            )}
          </nav>
        </div>
      </aside>

      <div className={`transition-all duration-300 ${isCollapsed ? 'ml-20' : 'ml-64'}`}></div>
    </>
  );
};

export default Sidebar;
