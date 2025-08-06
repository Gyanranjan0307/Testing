import React, { useState } from 'react';
import Sidebar from './components/common/Sidebar';
import Header from './components/common/Header';
import AppRoutes from './routes/AppRouts';
import { MsalProvider } from '@azure/msal-react';
import { msalInstance } from './components/auth/msalConfig';
import './App.css';

const App = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Optional: sidebarItems could be moved to a separate file if you want
  const sidebarItems = [
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/claims', label: 'Claims' },
    { path: '/assign-surveyor', label: 'Assign Surveyor' },
    { path: '/approvals', label: 'Approvals' },
    { path: '/form-builder', label: 'Form Builder' },
    { path: '/forms', label: 'Forms' },
    { path: '/invoice', label: 'Invoice' },
    { path: '/delivery', label: 'Delivery' },
    { path: '/policy-doc', label: 'Policy Doc' },
    { path: '/reconciliation', label: 'Reconciliation' },
    { path: '/location', label: 'Location' },
    { path: '/consent', label: 'Consent' },
  ];

  return (
    <MsalProvider instance={msalInstance}>
      <div className="min-h-screen flex flex-col bg-gray-50  ">
        {/* Header at the top (full-width) */}
        <div className="flex flex-col flex-1 fixed top-0 left-0 right-0 z-50">
        <Header />
        </div>
        {/* Body: Sidebar + Main content */}
        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar */}
          <Sidebar/>

          {/* Page Content */}
          <main className="flex-1 overflow-y-auto mt-16">
            <AppRoutes />
          </main>
        </div>
      </div>
    </MsalProvider>
  );
};

export default App;
