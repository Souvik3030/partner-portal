import React from 'react';
import { TrendingUp } from 'lucide-react';

const StatCard = ({ icon: Icon, label, value, sub, accent = '#2563EB', trend }) => {
  const subColor = trend === 'up' ? 'text-[#16A34A]' : 'text-[#98A2B3]';
  const subWeight = trend ? 'font-semibold' : 'font-normal';

  return (
    <div className="bg-white border border-[#E4E7EC] rounded-xl p-[18px] flex-1 min-w-0 shadow-[0_1px_3px_rgba(16,24,40,0.06),0_1px_2px_rgba(16,24,40,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(16,24,40,0.08),0_2px_4px_rgba(16,24,40,0.04)] max-[480px]:p-3">
      <div className="flex justify-between items-start">
        <div className="min-w-0">
          <div className="text-[#5A6472] text-[12.5px] font-medium max-[480px]:text-[10.5px]">
            {label}
          </div>
          <div className="text-[#1A1D23] text-2xl font-bold mt-1.5 tracking-tight max-[480px]:text-[15px] max-[480px]:mt-0.5">
            {value}
          </div>
          {sub && (
            <div className={`flex items-center gap-[3px] text-xs mt-1 ${subColor} ${subWeight} max-[480px]:text-[9px] max-[480px]:mt-0.5`}>
              {trend === 'up' && <TrendingUp className="w-3 h-3 max-[480px]:w-2.5 max-[480px]:h-2.5" />}
              {sub}
            </div>
          )}
        </div>
        <div 
          className="w-[38px] h-[38px] rounded-[9px] flex items-center justify-center shrink-0 max-[480px]:w-7 max-[480px]:h-7 max-[480px]:rounded-md"
          style={{ backgroundColor: `${accent}14` }}
        >
          <Icon className="w-[19px] h-[19px] max-[480px]:w-3.5 max-[480px]:h-3.5" style={{ color: accent }} />
        </div>
      </div>
    </div>
  );
};

export default StatCard;
