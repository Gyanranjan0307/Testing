import React from 'react';
// import Demo from '../components/Approvals/Demo';
import { Outlet } from 'react-router-dom';

const ApprovalsPage = () => {
  return (
    <div className="w-full min-h-[calc(100vh-100px)] flex items-center justify-center bg-gray-50 px-4">
      <div className="text-center">
       {/* <Demo /> */}
        <Outlet />
      </div>
    </div>
  );
};

export default ApprovalsPage;
