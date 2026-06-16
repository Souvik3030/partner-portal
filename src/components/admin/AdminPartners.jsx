import React, { useState } from 'react';
import { Repeat, Handshake, Users, Filter, UserPlus } from 'lucide-react';
import { TIER } from '../../constants/theme';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import Btn from '../ui/Btn';
import { Th, Td } from '../ui/Table';
import StatCard from '../ui/StatCard';

const ALL_PARTNERS = [
  ['TeleProTech Solutions', 'Reseller', 'Gold', 'Signed', '6', 'AED 186,000', 'Active', '#16A34A'],
  ['Horizon Consulting', 'Reseller', 'Silver', 'Signed', '4', 'AED 94,000', 'Active', '#16A34A'],
  ['GulfTech Partners', 'Reseller', 'Bronze', 'Pending', '0', '—', 'Onboarding', '#D97706'],
  ['Skyline Advisory', 'Reseller', 'Silver', 'Signed', '3', 'AED 71,000', 'Active', '#16A34A'],
  ['Rahul Mehta', 'Referral', 'Bronze', 'Signed', '3', 'AED 38,000', 'Active', '#16A34A'],
  ['Priya Nair', 'Referral', 'Bronze', 'Signed', '2', 'AED 22,000', 'Active', '#16A34A'],
  ['Legacy Brokers', 'Referral', 'Bronze', 'Expired', '1', 'AED 12,000', 'Suspended', '#DC2626'],
];

const AdminPartners = () => {
  const [tab, setTab] = useState('all');
  const resellers = ALL_PARTNERS.filter(p => p[1] === 'Reseller');
  const referrals = ALL_PARTNERS.filter(p => p[1] === 'Referral');
  const shown = tab === 'reseller' ? resellers : tab === 'referral' ? referrals : ALL_PARTNERS;

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-[22px] max-[480px]:gap-2">
        <StatCard icon={Repeat} label="Resellers" value={resellers.length.toString()} accent="#2563EB" />
        <StatCard icon={Handshake} label="Referral Partners" value={referrals.length.toString()} accent="#7C3AED" />
        <StatCard icon={Users} label="Total Partners" value={ALL_PARTNERS.length.toString()} accent="#16A34A" />
      </div>

      <Card>
        <div className="flex justify-between items-center mb-4 flex-wrap gap-3">
          <div className="flex gap-1 bg-[#F1F3F6] p-1 rounded-[9px]">
            {[
              ['all', `All (${ALL_PARTNERS.length})`],
              ['reseller', `Resellers (${resellers.length})`],
              ['referral', `Referral (${referrals.length})`]
            ].map(([k, l]) => (
              <button
                key={k}
                onClick={() => setTab(k)}
                className={`cursor-pointer border-none rounded-[7px] py-[7px] px-3.5 text-[12.5px] font-semibold transition-all ${
                  tab === k 
                    ? 'bg-white text-[#1A1D23] shadow-[0_1px_2px_rgba(16,24,40,0.08)]' 
                    : 'bg-transparent text-[#5A6472] hover:text-[#1A1D23]'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <Btn small icon={Filter}>Filter</Btn>
            <Btn small icon={UserPlus} primary>Invite</Btn>
          </div>
        </div>
        <div className="overflow-x-auto -mx-5 -mb-5 border-t border-[#E4E7EC]">
          <table className="w-full border-collapse min-w-[760px]">
            <thead>
              <tr>
                <Th>Partner</Th>
                <Th>Type</Th>
                <Th>Tier</Th>
                <Th>Agreement</Th>
                <Th>Deals</Th>
                <Th>Lifetime Value</Th>
                <Th>Status</Th>
              </tr>
            </thead>
            <tbody>
              {shown.map((r, i) => (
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
                  <Td><Badge color={TIER[r[2]].color} bg={TIER[r[2]].bg}>{r[2]}</Badge></Td>
                  <Td>
                    <Badge color={r[3] === 'Signed' ? '#16A34A' : r[3] === 'Pending' ? '#D97706' : '#DC2626'}>
                      {r[3]}
                    </Badge>
                  </Td>
                  <Td color="#1A1D23">{r[4]}</Td>
                  <Td color="#1A1D23" bold>{r[5]}</Td>
                  <Td><Badge color={r[7]}>{r[6]}</Badge></Td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default AdminPartners;
