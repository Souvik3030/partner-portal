import React from 'react';
import { FolderOpen } from 'lucide-react';

const Placeholder = ({ name }) => (
  <div className="bg-white border border-dashed border-[#D0D5DD] rounded-xl p-[50px] text-center">
    <FolderOpen className="mx-auto w-8 h-8 text-[#98A2B3] mb-3" />
    <div className="text-[#1A1D23] text-base font-semibold">{name}</div>
    <div className="text-[#98A2B3] text-[13px] mt-1.5">
      Wireframed in the spec — full UI on build.
    </div>
  </div>
);

export default Placeholder;
