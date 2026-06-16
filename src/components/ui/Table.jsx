import React from 'react';

export const Th = ({ children, w }) => (
  <th 
    className="text-left px-3.5 py-2.5 text-[#98A2B3] text-[11px] font-semibold tracking-wider uppercase bg-[#F1F3F6]"
    style={{ width: w }}
  >
    {children}
  </th>
);

export const Td = ({ children, color = '#5A6472', bold }) => {
  const weightClass = bold ? 'font-semibold' : 'font-normal';
  return (
    <td 
      className={`px-3.5 py-[13px] text-[13px] border-t border-[#E4E7EC] ${weightClass}`}
      style={{ color }}
    >
      {children}
    </td>
  );
};
