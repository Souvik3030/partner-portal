import React from 'react';
import { FileSignature, Download } from 'lucide-react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import SectionTitle from '../ui/SectionTitle';
import Field from '../ui/Field';
import Btn from '../ui/Btn';

const PartnerProfile = () => (
  <div className="max-w-[720px]">
    <Card className="mb-[18px]">
      <div className="flex items-center gap-4 mb-[22px] pb-5 border-b border-[#E4E7EC] flex-wrap">
        <div className="w-[60px] h-[60px] rounded-full bg-[#2563EB] flex items-center justify-center text-white font-bold text-2xl select-none">
          TP
        </div>
        <div>
          <div className="text-[#1A1D23] text-lg font-bold">TeleProTech Solutions</div>
          <div className="flex gap-2 mt-1.5">
            <Badge color="#2563EB" bg="#EFF4FF">Reseller</Badge>
            <Badge color="#64748B" bg="#F1F5F9">Silver Tier</Badge>
          </div>
        </div>
      </div>
      <SectionTitle>Profile Details</SectionTitle>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-[18px]">
        <Field label="Contact Name" value="Elil Kumaran" />
        <Field label="Company Name" value="TeleProTech Solutions" />
        <Field label="Email" value="elil@teleprotech.com" />
        <Field label="Contact Number" value="+971 50 123 4567" />
      </div>
      <div className="mt-2"><Btn primary>Save Changes</Btn></div>
    </Card>

    <Card>
      <SectionTitle action={<Badge color="#16A34A" bg="#E7F6EC">Active</Badge>}>Partner Contract</SectionTitle>
      <div className="flex items-center gap-3.5 p-3.5 bg-[#F1F3F6] rounded-xl flex-wrap">
        <div className="w-10 h-10 rounded-[9px] bg-white border border-[#E4E7EC] flex items-center justify-center shrink-0">
          <FileSignature className="text-[#2563EB] w-5 h-5" />
        </div>
        <div className="flex-grow min-w-[200px]">
          <div className="text-[#1A1D23] text-sm font-semibold">
            Reseller Partner Agreement — VW/RP/2026-014
          </div>
          <div className="text-[#5A6472] text-xs mt-1">
            Signed 12 Apr 2026 · 12-month rolling tier window · 15% base commission
          </div>
        </div>
        <Btn small icon={Download}>Download</Btn>
      </div>
    </Card>
  </div>
);

export default PartnerProfile;
