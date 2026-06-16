import React from 'react';

export const inputClasses = "w-full box-border bg-white border border-[#D0D5DD] rounded-lg px-[13px] py-2.5 text-[#1A1D23] text-[13px] outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10 transition-all duration-200";

const Field = ({ label, placeholder, value, type = 'text', options }) => (
  <div className="mb-[15px]">
    <label className="text-[#1A1D23] text-[12.5px] font-semibold block mb-1.5">
      {label}
    </label>
    {options ? (
      <select defaultValue={value} className={inputClasses}>
        {options.map(o => <option key={o}>{o}</option>)}
      </select>
    ) : type === 'textarea' ? (
      <textarea
        rows={3}
        placeholder={placeholder}
        defaultValue={value}
        className={`${inputClasses} resize-y`}
      />
    ) : (
      <input
        placeholder={placeholder}
        defaultValue={value}
        className={inputClasses}
        type={type}
      />
    )}
  </div>
);

export default Field;
export { inputClasses as inputStyle };
