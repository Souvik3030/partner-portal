import React from 'react';
import { Bell, Menu } from 'lucide-react';

const Header = ({ mode, switchMode, pageTitle, setIsSidebarOpen }) => {
  return (
    <header className="h-[62px] border-b border-[#E4E7EC] flex items-center justify-between px-[26px] bg-white shrink-0 max-[768px]:px-4">
      <div className="flex items-center gap-3">
        <button 
          className="hidden max-[768px]:inline-flex items-center justify-center p-1.5 text-[#5A6472] cursor-pointer hover:bg-[#F1F3F6] rounded-md border-none bg-transparent" 
          onClick={() => setIsSidebarOpen(true)}
        >
          <Menu size={20} />
        </button>
        <h1 className="text-[#1A1D23] text-base font-semibold m-0 select-none">
          {pageTitle}
        </h1>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex bg-[#F1F3F6] rounded-lg p-[3px]">
          {[
            ['partner', 'Partner View', 'Partner'],
            ['admin', 'Admin View', 'Admin']
          ].map(([m, l, short]) => {
            const active = mode === m;
            return (
              <button
                key={m}
                onClick={() => switchMode(m)}
                className={`cursor-pointer border-none rounded-[6px] px-[13px] py-1.5 text-[12.5px] font-semibold transition-all duration-150 max-[480px]:px-2.5 max-[480px]:text-[11.5px] ${active ? 'bg-white text-[#1A1D23] shadow-sm' : 'bg-transparent text-[#5A6472] hover:text-[#1A1D23]'}`}
              >
                <span className="max-[480px]:hidden">{l}</span>
                <span className="hidden max-[480px]:inline">{short}</span>
              </button>
            );
          })}
        </div>
        <Bell size={18} className="text-[#98A2B3] cursor-pointer hover:text-[#5A6472] transition-colors" />
        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-[12.5px] select-none ${mode === 'admin' ? 'bg-[#1A1D23]' : 'bg-[#2563EB]'}`}>
          {mode === 'admin' ? 'IV' : 'TP'}
        </div>
      </div>
    </header>
  );
};

export default Header;
