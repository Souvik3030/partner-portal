import React from 'react';

const SectionTitle = ({ children, action }) => (
  <div className="flex justify-between items-center mb-4">
    <h3 className="text-[#1A1D23] text-[15.5px] font-semibold m-0">
      {children}
    </h3>
    {action}
  </div>
);

export default SectionTitle;
