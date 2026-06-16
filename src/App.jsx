import React, { useState } from 'react';
import './App.css';

// Constants
import { NAV } from './constants/navigation';

// Layout Components
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';

// Shared Components
import Placeholder from './components/shared/Placeholder';

// Partner Views
import PartnerDashboard from './components/partner/PartnerDashboard';
import PartnerRegister from './components/partner/PartnerRegister';
import PartnerCommissions from './components/partner/PartnerCommissions';
import PartnerProfile from './components/partner/PartnerProfile';

// Admin Views
import AdminDashboard from './components/admin/AdminDashboard';
import AdminPartners from './components/admin/AdminPartners';
import AdminCommissionEngine from './components/admin/AdminCommissionEngine';
import AgreementCreator from './components/admin/AgreementCreator';

export default function App() {
  const [mode, setMode] = useState('partner');
  const [page, setPage] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const nav = NAV[mode] || [];
  const current = nav.find(n => n[0] === page) || nav[0] || ['dashboard', 'Dashboard'];

  const renderPage = () => {
    if (mode === 'partner') {
      if (page === 'dashboard') return <PartnerDashboard onRegisterLead={() => setPage('register')} />;
      if (page === 'register') return <PartnerRegister />;
      if (page === 'commissions') return <PartnerCommissions />;
      if (page === 'profile') return <PartnerProfile />;
      return <Placeholder name={current[1]} />;
    } else {
      if (page === 'dashboard') return <AdminDashboard />;
      if (page === 'partners') return <AdminPartners />;
      if (page === 'commissions') return <AdminCommissionEngine />;
      if (page === 'agreements') return <AgreementCreator />;
      return <Placeholder name={current[1]} />;
    }
  };

  const switchMode = (m) => {
    setMode(m);
    setPage('dashboard');
    setIsSidebarOpen(false);
  };

  return (
    <div className="flex min-h-screen bg-[#F7F8FA] w-full">
      {/* Sidebar Backdrop Overlay on Mobile */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-[#101828]/40 z-[90] transition-opacity duration-200"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <Sidebar
        mode={mode}
        page={page}
        setPage={setPage}
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      />

      <div className="flex-grow flex flex-col min-w-0">
        <Header
          mode={mode}
          switchMode={switchMode}
          pageTitle={current[1]}
          setIsSidebarOpen={setIsSidebarOpen}
        />

        <main className="flex-1 overflow-y-auto p-[26px] max-[768px]:p-4">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}
