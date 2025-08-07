import React, { useState } from 'react';
import Sidebar from './components/common/Sidebar';
import Header from './components/common/Header';
import AppRoutes from './routes/AppRouts';
import { MsalProvider } from '@azure/msal-react';
import { msalInstance } from './components/auth/msalConfig';
import "./App.css"

const App = () => {
  
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(false)

  return (
    <MsalProvider instance={msalInstance}>
      <div className="flex h-screen bg-gray-100">
      <Sidebar isExpanded={isSidebarExpanded} setIsExpanded={setIsSidebarExpanded} />
      <div className={`flex-1 flex flex-col transition-all duration-300 ${isSidebarExpanded ? 'ml-0 md:ml-[240px]' : 'ml-0 md:ml-[66px]'}`}>
        <Header />
     
          <main className="flex-1 overflow-auto scrollbar-hide p-2 md:p-4 mt-16 md:mt-20">
            <AppRoutes />
          </main>
        </div>
      </div>
    </MsalProvider>
  );
};

export default App;
