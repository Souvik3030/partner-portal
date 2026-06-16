import React from 'react';

const Card = ({ children, pad = 20, style, className = '' }) => (
  <div 
    className={`bg-white border border-[#E4E7EC] rounded-xl shadow-[0_1px_3px_rgba(16,24,40,0.06),0_1px_2px_rgba(16,24,40,0.04)] ${className}`}
    style={{ padding: pad, ...style }}
  >
    {children}
  </div>
);

export default Card;
