import React, { useState } from 'react';
import { Repeat, Handshake, FileSignature, FileText } from 'lucide-react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import Btn from '../ui/Btn';
import SectionTitle from '../ui/SectionTitle';
import Field from '../ui/Field';

const AgreementCreator = () => {
  const [type, setType] = useState('Reseller');
  return (
    <div>
      <div className="mb-4.5">
        <h3 className="text-[#1A1D23] text-base font-semibold m-0">Agreement Creator</h3>
        <p className="text-[#5A6472] text-[13px] mt-1 m-0">
          Pick a template, fill the partner details, and generate a ready-to-sign agreement.
        </p>
      </div>

      <div className="flex gap-[18px] flex-wrap">
        <Card className="flex-grow flex-shrink-0 basis-[280px]">
          <SectionTitle>1 · Choose Template</SectionTitle>
          <div className="flex gap-3 mb-5">
            {[
              ['Reseller', Repeat, 'text-[#2563EB]', 'bg-[#EFF4FF] border-[#2563EB]', 'hover:border-[#2563EB]/50'],
              ['Referral', Handshake, 'text-[#7C3AED]', 'bg-[#F3EEFE] border-[#7C3AED]', 'hover:border-[#7C3AED]/50']
            ].map(([t, Icon, iconClass, activeClass, hoverClass]) => (
              <button
                key={t}
                onClick={() => setType(t)}
                className={`flex-grow cursor-pointer text-left p-3.5 rounded-[10px] border-[1.5px] transition-all ${
                  type === t 
                    ? activeClass 
                    : `bg-white border-[#E4E7EC] ${hoverClass}`
                }`}
              >
                <Icon size={20} className={iconClass} />
                <div className="text-[#1A1D23] text-sm font-semibold mt-2">
                  {t} Agreement
                </div>
                <div className="text-[#5A6472] text-[11.5px] mt-0.5">
                  {t === 'Reseller' ? 'Owns client + billing' : 'Lead pass-through only'}
                </div>
              </button>
            ))}
          </div>

          <SectionTitle>2 · Fill Partner Details</SectionTitle>
          <Field label="Partner / Company Name" placeholder="e.g. Horizon Consulting FZ-LLC" />
          <div className="flex gap-3">
            <div className="flex-grow flex-shrink-0 basis-0">
              <Field label="Authorized Signatory" placeholder="Full name" />
            </div>
            <div className="flex-grow flex-shrink-0 basis-0">
              <Field label="Designation" placeholder="e.g. Managing Director" />
            </div>
          </div>
          <div className="flex gap-3">
            <div className="flex-grow flex-shrink-0 basis-0">
              <Field label="Country / Jurisdiction" value="UAE" options={['UAE', 'KSA', 'India', 'Pakistan']} />
            </div>
            <div className="flex-grow flex-shrink-0 basis-0">
              <Field label="Starting Tier" value="Bronze" options={['Bronze', 'Silver', 'Gold']} />
            </div>
          </div>
          <Field label="Effective Date" placeholder="DD / MM / YYYY" />
          <div className="flex gap-2.5 mt-2">
            <Btn primary icon={FileSignature}>Generate Agreement</Btn>
            <Btn ghost icon={FileText}>Edit Template</Btn>
          </div>
        </Card>

        <Card className="flex-grow flex-shrink-0 basis-[280px] !bg-[#F1F3F6]">
          <div className="flex justify-between items-center mb-3.5">
            <span className="text-[#5A6472] text-xs font-semibold uppercase tracking-[0.4px]">
              Live Preview
            </span>
            <Badge
              color={type === 'Reseller' ? '#2563EB' : '#7C3AED'}
              bg={type === 'Reseller' ? '#EFF4FF' : '#F3EEFE'}
            >
              {type}
            </Badge>
          </div>
          <div className="bg-white border border-[#E4E7EC] rounded-lg py-6 px-[22px] text-[12.5px] leading-[1.7] text-[#5A6472] min-h-[360px]">
            <div className="text-center mb-4.5 pb-3.5 border-b border-[#E4E7EC]">
              <div className="text-base font-bold text-[#1A1D23]">
                VORTEXWEB {type.toUpperCase()} PARTNER AGREEMENT
              </div>
              <div className="text-[11px] text-[#98A2B3] mt-1">
                Ref: VW/{type === 'Reseller' ? 'RP' : 'REF'}/2026-XXX
              </div>
            </div>
            <p className="m-0 mb-2.5">
              This Agreement is made between <strong className="text-[#1A1D23]">VortexWeb LLC</strong> ("Company") and <strong className="text-[#1A1D23]">[Partner Name]</strong> ("Partner"), effective <strong className="text-[#1A1D23]">[Date]</strong>.</p>
            <p className="m-0 mb-1.5 text-[#1A1D23] font-semibold">1. Scope</p>
            <p className="m-0 mb-2.5">
              {type === 'Reseller'
                ? 'Partner is authorized to resell VortexWeb Bitrix24 implementation services, owning the client relationship and billing.'
                : 'Partner shall refer qualified leads to the Company. The Company manages all sales, delivery, and billing.'}
            </p>
            <p className="m-0 mb-1.5 text-[#1A1D23] font-semibold">2. Commission</p>
            <p className="m-0 mb-2.5">
              {type === 'Reseller'
                ? 'Tiered: Bronze 10%, Silver 15%, Gold 20% on first sale, plus 5–10% recurring on AMC renewals, per the 12-month rolling window.'
                : 'Tiered one-time payout: Bronze 5%, Silver 7.5%, Gold 10% of first-sale value. No recurring commission applies.'}
            </p>
            <p className="m-0 mb-1.5 text-[#1A1D23] font-semibold">3. Lead Protection</p>
            <p className="m-0">
              Registered leads are protected for 60 days from the date of registration, subject to conflict check.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AgreementCreator;
