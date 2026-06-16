import React from 'react';
import { Repeat, Handshake, Settings, Send } from 'lucide-react';
import { TIER } from '../../constants/theme';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import Btn from '../ui/Btn';
import SectionTitle from '../ui/SectionTitle';
import { Th, Td } from '../ui/Table';

const AdminCommissionEngine = () => (
  <div>
    <div className="flex gap-[18px] mb-[22px] flex-wrap">
      <Card className="flex-1 min-w-[280px]">
        <div className="flex items-center gap-2.5 mb-1">
          <Repeat size={18} className="text-[#2563EB]" />
          <h3 className="text-[#1A1D23] text-[15.5px] font-semibold m-0">Reseller Commission</h3>
        </div>
        <p className="text-[#5A6472] text-[12.5px] m-0 mb-3.5">
          Resellers own the client & billing. Higher rates, includes recurring AMC share.
        </p>
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <Th>Tier</Th>
              <Th>First Sale</Th>
              <Th>Recurring AMC</Th>
            </tr>
          </thead>
          <tbody>
            {[
              ['Bronze', '10%', '5%'],
              ['Silver', '15%', '7.5%'],
              ['Gold', '20%', '10%']
            ].map((r, i) => (
              <tr key={i}>
                <Td><Badge color={TIER[r[0]].color} bg={TIER[r[0]].bg}>{r[0]}</Badge></Td>
                <Td color="#1A1D23" bold>{r[1]}</Td>
                <Td color="#1A1D23">{r[2]}</Td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-3.5">
          <Btn small ghost icon={Settings}>Edit Reseller Rules</Btn>
        </div>
      </Card>

      <Card className="flex-1 min-w-[280px]">
        <div className="flex items-center gap-2.5 mb-1">
          <Handshake size={18} className="text-[#7C3AED]" />
          <h3 className="text-[#1A1D23] text-[15.5px] font-semibold m-0">Referral Commission</h3>
        </div>
        <p className="text-[#5A6472] text-[12.5px] m-0 mb-3.5">
          Referrers pass a lead only. One-time payout on first sale, no recurring.
        </p>
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <Th>Tier</Th>
              <Th>First Sale</Th>
              <Th>Recurring AMC</Th>
            </tr>
          </thead>
          <tbody>
            {[
              ['Bronze', '5%', '—'],
              ['Silver', '7.5%', '—'],
              ['Gold', '10%', '—']
            ].map((r, i) => (
              <tr key={i}>
                <Td><Badge color={TIER[r[0]].color} bg={TIER[r[0]].bg}>{r[0]}</Badge></Td>
                <Td color="#1A1D23" bold>{r[1]}</Td>
                <Td color="#98A2B3">{r[2]}</Td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-3.5">
          <Btn small ghost icon={Settings}>Edit Referral Rules</Btn>
        </div>
      </Card>
    </div>

    <Card>
      <SectionTitle action={<Btn small icon={Send} primary>Process Payouts</Btn>}>
        Commission Approval Queue
      </SectionTitle>
      <div className="overflow-x-auto -mx-5 -mb-5 border-t border-[#E4E7EC]">
        <table className="w-full border-collapse min-w-[720px]">
          <thead>
            <tr>
              <Th w={36}><input type="checkbox" /></Th>
              <Th>Partner</Th>
              <Th>Type</Th>
              <Th>Deal</Th>
              <Th>Value</Th>
              <Th>Commission</Th>
              <Th w={150}>Action</Th>
            </tr>
          </thead>
          <tbody>
            {[
              ['TeleProTech', 'Reseller', 'Sunrise Group', 'AED 28,000', 'AED 4,200', true],
              ['Horizon', 'Reseller', 'Capital Estates', 'AED 60,000', 'AED 9,000', true],
              ['Rahul Mehta', 'Referral', 'Noida Realty Hub', '₹2,80,000', '₹14,000', false],
            ].map((r, i) => (
              <tr key={i}>
                <Td><input type="checkbox" defaultChecked={r[5]} /></Td>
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
                <Td>{r[3]}</Td>
                <Td color="#1A1D23" bold>{r[4]}</Td>
                <Td>
                  <div className="flex gap-2">
                    <Btn small primary>Approve</Btn>
                    <Btn small>Hold</Btn>
                  </div>
                </Td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  </div>
);

export default AdminCommissionEngine;
