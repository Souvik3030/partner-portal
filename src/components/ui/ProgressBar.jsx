import React from 'react';

const ProgressBar = ({ pct, color }) => (
  <div className="h-[7px] bg-[#F1F3F6] rounded-full overflow-hidden">
    <div 
      className="h-full rounded-full transition-all duration-300"
      style={{ width: `${pct}%`, backgroundColor: color }}
    />
  </div>
);

export default ProgressBar;
