import React from 'react';

const Badge = ({ children, color = '#5A6472', bg }) => (
  <span 
    className="text-[11.5px] font-semibold px-2 py-0.5 rounded-[6px] whitespace-nowrap inline-block"
    style={{ color, backgroundColor: bg || `${color}18` }}
  >
    {children}
  </span>
);

export default Badge;
