import React from 'react';
import { Users, DollarSign, Wallet, AlertTriangle, Trophy } from 'lucide-react';
import StatCard from '../ui/StatCard';
import Card from '../ui/Card';
import SectionTitle from '../ui/SectionTitle';
import Badge from '../ui/Badge';
import Btn from '../ui/Btn';
import { Th, Td } from '../ui/Table';

const AdminDashboard = () => (
  <div>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 mb-[22px] max-[480px]:gap-2">
      <StatCard icon={Users} label="Active Partners" value="18" sub="4 pending approval" accent="#2563EB" />
      <StatCard icon={DollarSign} label="Partner-Sourced Revenue" value="AED 612K" sub="this year" accent="#16A34A" />
      <StatCard icon={Wallet} label="Payout Liability" value="AED 28,400" sub="approved, unpaid" accent="#DC2626" />
      <StatCard icon={AlertTriangle} label="Lead Conflicts" value="2" sub="need resolution" accent="#D97706" />
    </div>

    <div className="bg-[#DC2626]/5 border border-[#DC2626]/20 rounded-xl p-[18px] mb-[22px]">
      <div className="flex items-center gap-2 mb-3">
        <AlertTriangle size={18} className="text-[#DC2626]" />
        <span className="text-[#1A1D23] text-sm font-semibold">Lead Conflicts — Action Required</span>
      </div>
      <div className="flex justify-between items-center py-2.5 border-t border-[#DC2626]/10 flex-wrap gap-2.5">
        <div>
          <div className="text-[#1A1D23] text-[13px] font-semibold">Skyline Properties LLC</div>
          <div className="text-[#5A6472] text-xs mt-0.5">
            Registered by <strong className="text-[#1A1D23]">Elil (TeleProTech)</strong> · Also in VortexWeb pipeline since May 12
          </div>
        </div>
        <div className="flex gap-2">
          <Btn small>Assign to Partner</Btn>
          <Btn small>Keep Direct</Btn>
        </div>
      </div>
    </div>

    <Card className="mb-[22px]">
      <SectionTitle action={<Badge color="#D97706" bg="#FEF3E2">4 PENDING</Badge>}>
        Partner Applications
      </SectionTitle>
      <div className="overflow-x-auto -mx-5 -mb-5 border-t border-[#E4E7EC]">
        <table className="w-full border-collapse min-w-[660px]">
          <thead>
            <tr>
              <Th>Applicant</Th>
              <Th>Type</Th>
              <Th>Country</Th>
              <Th>Docs</Th>
              <Th>Applied</Th>
              <Th w={170}>Action</Th>
            </tr>
          </thead>
          <tbody>
            {[
              ['Horizon Consulting', 'Reseller', 'UAE', 'Complete', '2d ago', '#16A34A'],
              ['Rahul Mehta', 'Referral', 'India', 'Pending KYC', '3d ago', '#D97706'],
              ['GulfTech Partners', 'Reseller', 'KSA', 'Complete', '5d ago', '#16A34A'],
            ].map((r, i) => (
              <tr key={i}>
                <Td color="#1A1D23" bold>{r[0]}</Td>
                <Td>
                  <Badge
                    color={r[1] === 'Reseller' ? '#2563EB' : '#7C3AED'}
                    bg={r[1] === 'Reseller' ? '#EFF4FF' : '#F3EEFE'}
                  >
                    {r[1]}
                  </Badge>
                </Td>
                <Td>{r[2]}</Td>
                <Td><Badge color={r[5]}>{r[3]}</Badge></Td>
                <Td>{r[4]}</Td>
                <Td>
                  <div className="flex gap-2">
                    <Btn small primary>Approve</Btn>
                    <Btn small>Review</Btn>
                  </div>
                </Td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>

    <Card>
      <SectionTitle action={<Trophy size={16} className="text-[#CA8A04]" />}>Top Performers</SectionTitle>
      {[
        ['TeleProTech (Elil)', 'Gold', 'AED 186K', '6 deals'],
        ['Horizon Consulting', 'Silver', 'AED 94K', '4 deals'],
        ['Rahul Mehta', 'Bronze', 'AED 38K', '3 deals'],
      ].map((r, i) => (
        <div key={i} className="flex items-center gap-3 py-2.5 border-t border-[#E4E7EC] first:border-t-0">
          <div className="w-[26px] h-[26px] rounded-full bg-[#F1F3F6] flex items-center justify-center text-[#2563EB] text-xs font-bold shrink-0">
            {i + 1}
          </div>
          <div className="flex-grow">
            <div className="text-[#1A1D23] text-[13px] font-semibold">{r[0]}</div>
            <div className="text-[#98A2B3] text-[11px] mt-0.5">{r[3]} closed</div>
          </div>
          <Badge color={r[1] === 'Gold' ? '#CA8A04' : r[1] === 'Silver' ? '#64748B' : '#B45309'} bg={r[1] === 'Gold' ? '#FEF9E7' : r[1] === 'Silver' ? '#F1F5F9' : '#FDF0E3'}>{r[1]}</Badge>
          <div className="text-[#1A1D23] text-[13px] font-semibold w-[76px] text-right">
            {r[2]}
          </div>
        </div>
      ))}
    </Card>
  </div>
);

export default AdminDashboard;
