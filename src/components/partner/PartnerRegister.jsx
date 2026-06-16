import React, { useState } from 'react';
import { Plus, Shield, X } from 'lucide-react';
import { STAGES } from '../../constants/theme';
import Btn from '../ui/Btn';
import Badge from '../ui/Badge';
import Field from '../ui/Field';

const KANBAN = {
  'New Lead': [{ name: 'Noida Realty Hub', val: '₹2,80,000', country: 'India', days: 58 }],
  'Qualified': [{ name: 'Capital Estates', val: 'AED 60,000', country: 'KSA', days: 41 }],
  'Proposal Sent': [{ name: 'Bayview Brokers', val: 'AED 36,000', country: 'UAE', days: 24 }],
  'Negotiation': [],
  'Won': [{ name: 'Marina Heights', val: 'AED 48,000', country: 'UAE', days: null }],
};

const PartnerRegister = () => {
  const [showForm, setShowForm] = useState(false);
  return (
    <div>
      <div className="flex justify-between items-center mb-[18px] flex-wrap gap-3">
        <div>
          <h3 className="text-[#1A1D23] text-base font-semibold m-0">Lead Pipeline</h3>
          <p className="text-[#5A6472] text-[13px] mt-1 mb-0">
            Track registered leads across stages. Drag cards between columns in the live build.
          </p>
        </div>
        <Btn primary icon={Plus} onClick={() => setShowForm(true)}>Register Lead</Btn>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-2 select-none">
        {STAGES.map(stage => (
          <div key={stage.name} className="min-w-[240px] flex-grow flex-shrink-0 basis-[240px] bg-[#F1F3F6] rounded-xl p-3">
            <div className="flex items-center justify-between mb-3 px-1">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: stage.color }} />
                <span className="text-[#1A1D23] text-[13px] font-semibold">{stage.name}</span>
              </div>
              <span className="text-[#98A2B3] text-xs font-semibold bg-white rounded-full px-2 py-0.5">
                {KANBAN[stage.name].length}
              </span>
            </div>
            {KANBAN[stage.name].map((card, i) => (
              <div key={i} className="bg-white border border-[#E4E7EC] rounded-[9px] p-[13px] mb-2 shadow-sm cursor-grab active:cursor-grabbing hover:shadow-md transition-shadow duration-150">
                <div className="text-[#1A1D23] text-[13px] font-semibold mb-1.5">{card.name}</div>
                <div className="text-[#2563EB] text-sm font-bold mb-2">{card.val}</div>
                <div className="flex justify-between items-center">
                  <Badge color="#5A6472">{card.country}</Badge>
                  {card.days != null && (
                    <span className="text-[#98A2B3] text-[11px] flex items-center gap-[3px]">
                      <Shield size={11} />{card.days}d
                    </span>
                  )}
                </div>
              </div>
            ))}
            {KANBAN[stage.name].length === 0 && (
              <div className="text-[#98A2B3] text-xs text-center py-4">
                No leads
              </div>
            )}
          </div>
        ))}
      </div>

      {showForm && (
        <div 
          className="fixed inset-0 bg-[#101828]/40 flex justify-end z-[150]" 
          onClick={() => setShowForm(false)}
        >
          <div 
            onClick={e => e.stopPropagation()} 
            className="w-[440px] max-w-full bg-white h-full overflow-y-auto p-6 shadow-[-4px_0_24px_rgba(16,24,40,0.12)]"
          >
            <div className="flex justify-between items-center mb-1.5">
              <h3 className="text-[#1A1D23] text-[17px] font-bold m-0">Register New Lead</h3>
              <X size={20} className="text-[#98A2B3] cursor-pointer hover:text-[#5A6472]" onClick={() => setShowForm(false)} />
            </div>
            <p className="text-[#5A6472] text-[13px] mb-[18px] mt-0">
              This lead will be checked against existing deals and protected for 60 days.
            </p>
            <div className="bg-[#EFF4FF] border border-[#2563EB]/20 rounded-[9px] p-3 mb-[18px] flex gap-2.25">
              <Shield size={16} className="text-[#2563EB] shrink-0 mt-0.5" />
              <span className="text-[#1D4ED8] text-xs leading-normal">
                Conflict check runs automatically on submit. You'll be notified if this client is already engaged.
              </span>
            </div>
            <Field label="Client / Company Name" placeholder="e.g. Skyline Properties LLC" />
            <Field label="Primary Contact" placeholder="Name & designation" />
            <Field label="Email" placeholder="contact@company.com" />
            <Field label="Phone" placeholder="+971 50 000 0000" />
            <div className="flex gap-3">
              <div className="flex-1">
                <Field label="Country" value="UAE" options={['UAE', 'KSA', 'India', 'Pakistan']} />
              </div>
              <div className="flex-1">
                <Field label="Stage" value="New Lead" options={STAGES.map(s => s.name)} />
              </div>
            </div>
            <Field label="Est. Deal Size" placeholder="AED 40,000" />
            <Field label="Notes" type="textarea" placeholder="Context, requirements, timeline…" />
            <div className="flex gap-2.5 mt-2">
              <Btn primary icon={Shield} onClick={() => setShowForm(false)}>Check Conflict & Submit</Btn>
              <Btn ghost onClick={() => setShowForm(false)}>Cancel</Btn>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PartnerRegister;
