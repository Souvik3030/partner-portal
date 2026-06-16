import React from 'react';

const Btn = ({ children, primary, ghost, small, icon: Icon, onClick }) => {
  const baseClasses = "inline-flex items-center gap-[7px] cursor-pointer rounded-lg font-semibold transition-all duration-200 select-none";
  const sizeClasses = small ? "px-3 py-[7px] text-[12.5px]" : "px-[15px] py-[9px] text-[13px]";
  
  let typeClasses = "";
  if (primary) {
    typeClasses = "bg-[#2563EB] text-white border-none shadow-[0_1px_2px_rgba(37,99,235,0.2)] hover:bg-[#1D4ED8] active:scale-[0.98]";
  } else if (ghost) {
    typeClasses = "bg-transparent text-[#1A1D23] border-none hover:bg-slate-100 active:bg-slate-200";
  } else {
    typeClasses = "bg-white text-[#1A1D23] border border-[#D0D5DD] shadow-sm hover:bg-slate-50 active:bg-slate-100 active:scale-[0.98]";
  }

  return (
    <button 
      onClick={onClick} 
      className={`${baseClasses} ${sizeClasses} ${typeClasses}`}
    >
      {Icon && <Icon size={small ? 14 : 16} />}
      {children}
    </button>
  );
};

export default Btn;
