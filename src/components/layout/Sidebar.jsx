import React from 'react';
import { Settings, LogOut, X } from 'lucide-react';
import { NAV } from '../../constants/navigation';

const Sidebar = ({ mode, page, setPage, isSidebarOpen, setIsSidebarOpen }) => {
  const nav = NAV[mode] || [];

  return (
    <aside className={`w-[232px] bg-white border-r border-[#E4E7EC] px-3.5 py-5 flex flex-col shrink-0 transition-transform duration-250 ease-in-out max-[768px]:fixed max-[768px]:top-0 max-[768px]:bottom-0 max-[768px]:left-0 max-[768px]:z-[100] max-[768px]:shadow-[4px_0_24px_rgba(16,24,40,0.12)] ${isSidebarOpen ? 'max-[768px]:translate-x-0' : 'max-[768px]:-translate-x-full'}`}>
      <div className="flex items-center justify-between px-2 pb-[18px] mb-2.5 border-b border-[#E4E7EC]">
        <div>
          <div className="text-xl font-extrabold tracking-tight text-[#2563EB] select-none">
            VORTEX<span className="text-[#1A1D23] font-semibold">Web</span>
          </div>
          <div className="text-[#98A2B3] text-[10px] tracking-widest uppercase mt-0.5 select-none">
            Partner Network
          </div>
        </div>
        <button 
          className="hidden max-[768px]:inline-flex items-center justify-center p-1 text-[#98A2B3] cursor-pointer hover:bg-slate-100 rounded-md"
          onClick={() => setIsSidebarOpen(false)}
        >
          <X size={18} />
        </button>
      </div>

      <nav className="flex-1 space-y-0.5">
        {nav.map(([key, label, Icon]) => {
          const active = page === key;
          return (
            <button
              key={key}
              onClick={() => {
                setPage(key);
                setIsSidebarOpen(false);
              }}
              className={`flex items-center gap-[11px] w-full cursor-pointer border-none px-3 py-2.5 rounded-lg text-[13px] text-left transition-all duration-150 ${active ? 'bg-[#EFF4FF] text-[#1D4ED8] font-semibold' : 'bg-transparent text-[#5A6472] font-medium hover:bg-slate-50'}`}
            >
              <Icon size={17} className={active ? 'text-[#2563EB]' : 'text-[#98A2B3]'} />
              {label}
            </button>
          );
        })}
      </nav>

      <div className="border-t border-[#E4E7EC] pt-2.5 space-y-0.5">
        {[
          ['Settings', Settings],
          ['Sign Out', LogOut]
        ].map(([l, Icon]) => (
          <button
            key={l}
            className="flex items-center gap-[11px] w-full cursor-pointer bg-transparent border-none text-[#98A2B3] px-3 py-2 text-[13px] hover:text-[#5A6472] hover:bg-slate-50 rounded-lg transition-all text-left"
          >
            <Icon size={16} />
            {l}
          </button>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;
