import React from 'react';
import {
  DollarSign, TrendingUp, Wallet, Clock, CheckCircle2, Crown, Plus
} from 'lucide-react';
import StatCard from '../ui/StatCard';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import ProgressBar from '../ui/ProgressBar';
import SectionTitle from '../ui/SectionTitle';
import Btn from '../ui/Btn';
import { Th, Td } from '../ui/Table';

const PartnerDashboard = ({ onRegisterLead }) => (
  <div>
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 mb-[22px] max-[480px]:gap-2">
      <StatCard icon={DollarSign} label="Total Sales" value="AED 210,000" sub="+12% vs last quarter" trend="up" accent="#2563EB" />
      <StatCard icon={TrendingUp} label="Net Profit (Commission)" value="AED 31,500" sub="at 15% Silver rate" accent="#16A34A" />
      <StatCard icon={Wallet} label="YTD Sales" value="AED 142,000" sub="Jan–Jun 2026" accent="#7C3AED" />
      <StatCard icon={Clock} label="Pending Payout" value="AED 4,200" sub="2 deals approved" accent="#D97706" />
      <StatCard icon={CheckCircle2} label="Deals Won" value="9" sub="of 23 registered" accent="#16A34A" />
      <StatCard icon={TrendingUp} label="Conversion Rate" value="39%" sub="lead → won" accent="#2563EB" />
    </div>

    <Card className="mb-[22px]">
      <div className="flex-grow min-w-[280px]">
        <div className="flex items-center gap-2.5 mb-2">
          <Crown size={20} color="#64748B" />
          <span className="text-[#1A1D23] text-[17px] font-bold">Silver Partner</span>
          <Badge color="#64748B" bg="#F1F5F9">15% COMMISSION</Badge>
        </div>
        <div className="text-[#5A6472] text-[13px] mb-3 leading-relaxed">
          Close <strong className="text-[#1A1D23]">2 more deals</strong> or <strong className="text-[#1A1D23]">AED 140,000</strong> in your rolling 12-month window to unlock <strong className="text-[#CA8A04]">Gold (20%)</strong>.
        </div>
        <div className="flex justify-between text-[11.5px] text-[#98A2B3] mb-1.5">
          <span>Progress to Gold</span><span>AED 210K / 350K</span>
        </div>
        <ProgressBar pct={60} color="#2563EB" />
      </div>
    </Card>

    <Card>
      <SectionTitle action={<Btn small icon={Plus} primary onClick={onRegisterLead}>Register Lead</Btn>}>My Registered Deals</SectionTitle>
      <div className="overflow-x-auto -mx-5 -mb-5 border-t border-[#E4E7EC]">
        <table className="w-full border-collapse min-w-[640px]">
          <thead>
            <tr>
              <Th>Client</Th>
              <Th>Country</Th>
              <Th>Deal Size</Th>
              <Th>Stage</Th>
              <Th>My Commission</Th>
              <Th>Protected Until</Th>
            </tr>
          </thead>
          <tbody>
            {[
              ['Marina Heights Realty', 'UAE', 'AED 48,000', 'Won', '#16A34A', 'AED 7,200', '—'],
              ['Bayview Brokers', 'UAE', 'AED 36,000', 'Proposal', '#2563EB', 'AED 5,400', '24 days'],
              ['Capital Estates', 'KSA', 'AED 60,000', 'Qualified', '#7C3AED', 'AED 9,000', '41 days'],
              ['Noida Realty Hub', 'India', '₹2,80,000', 'New', '#98A2B3', '₹42,000', '58 days'],
            ].map((r, i) => (
              <tr key={i}>
                <Td color="#1A1D23" bold>{r[0]}</Td>
                <Td>{r[1]}</Td>
                <Td color="#1A1D23" bold>{r[2]}</Td>
                <Td><Badge color={r[4]}>{r[3]}</Badge></Td>
                <Td color="#1A1D23">{r[5]}</Td>
                <Td>{r[6]}</Td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  </div>
);

export default PartnerDashboard;
