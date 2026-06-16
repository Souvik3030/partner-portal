import React from 'react';
import { Clock, CheckCircle2, Wallet, AlertTriangle, Download } from 'lucide-react';
import StatCard from '../ui/StatCard';
import Card from '../ui/Card';
import SectionTitle from '../ui/SectionTitle';
import Btn from '../ui/Btn';
import Badge from '../ui/Badge';
import { Th, Td } from '../ui/Table';

const PartnerCommissions = () => (
  <div>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 mb-[22px] max-[480px]:gap-2">
      <StatCard icon={Clock} label="Pending Approval" value="AED 5,400" accent="#D97706" />
      <StatCard icon={CheckCircle2} label="Approved" value="AED 4,200" sub="ready to invoice" accent="#16A34A" />
      <StatCard icon={Wallet} label="Paid Out" value="AED 31,500" accent="#2563EB" />
      <StatCard icon={AlertTriangle} label="Clawback Risk" value="AED 0" accent="#DC2626" />
    </div>
    <Card>
      <SectionTitle action={<Btn small icon={Download}>Statement</Btn>}>Commission Ledger</SectionTitle>
      <div className="overflow-x-auto -mx-5 -mb-5 border-t border-[#E4E7EC]">
        <table className="w-full border-collapse min-w-[680px]">
          <thead>
            <tr>
              <Th>Deal</Th>
              <Th>Deal Value</Th>
              <Th>Tier</Th>
              <Th>Rate</Th>
              <Th>Commission</Th>
              <Th>Type</Th>
              <Th>Status</Th>
            </tr>
          </thead>
          <tbody>
            {[
              ['Marina Heights — Year 1', 'AED 48,000', '15%', 'AED 7,200', 'One-time', 'Paid', '#16A34A'],
              ['Marina Heights — AMC', 'AED 12,000', '15%', 'AED 1,800', 'Recurring', 'Paid', '#16A34A'],
              ['Sunrise Group', 'AED 28,000', '15%', 'AED 4,200', 'One-time', 'Approved', '#2563EB'],
              ['Bayview Brokers', 'AED 36,000', '15%', 'AED 5,400', 'One-time', 'Pending', '#D97706'],
            ].map((r, i) => (
              <tr key={i}>
                <Td color="#1A1D23" bold>{r[0]}</Td>
                <Td>{r[1]}</Td>
                <Td><Badge color="#64748B" bg="#F1F5F9">Silver</Badge></Td>
                <Td color="#1A1D23">{r[2]}</Td>
                <Td color="#1A1D23" bold>{r[3]}</Td>
                <Td>{r[4]}</Td>
                <Td><Badge color={r[6]}>{r[5]}</Badge></Td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  </div>
);

export default PartnerCommissions;
