import {
  LayoutDashboard, Users, FileText, DollarSign, FolderOpen,
  LifeBuoy, User, FileSignature, Plus
} from 'lucide-react';

export const NAV = {
  partner: [
    ['dashboard', 'Dashboard', LayoutDashboard],
    ['register', 'Register Lead', Plus],
    ['commissions', 'My Commissions', DollarSign],
    ['assets', 'Marketing Assets', FolderOpen],
    ['profile', 'My Profile', User],
    ['support', 'Support', LifeBuoy],
  ],
  admin: [
    ['dashboard', 'Overview', LayoutDashboard],
    ['partners', 'Partners', Users],
    ['commissions', 'Commission Engine', DollarSign],
    ['deals', 'Deals & Conflicts', FileText],
    ['content', 'Content & Catalog', FolderOpen],
    ['agreements', 'Agreement Creator', FileSignature],
  ],
};
