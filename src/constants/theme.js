// ============ LIGHT THEME TOKENS ============
export const C = {
  bg: '#F7F8FA',
  surface: '#FFFFFF',
  surfaceAlt: '#F1F3F6',
  border: '#E4E7EC',
  borderStrong: '#D0D5DD',
  text: '#1A1D23',
  textSec: '#5A6472',
  textMute: '#98A2B3',
  brand: '#2563EB',
  brandDark: '#1D4ED8',
  brandLight: '#EFF4FF',
  green: '#16A34A',
  greenLight: '#E7F6EC',
  amber: '#D97706',
  amberLight: '#FEF3E2',
  red: '#DC2626',
  redLight: '#FDECEC',
  purple: '#7C3AED',
  purpleLight: '#F3EEFE',
};

export const FONT = "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";

export const TIER = {
  Bronze: { rate: 10, color: '#B45309', bg: '#FDF0E3' },
  Silver: { rate: 15, color: '#64748B', bg: '#F1F5F9' },
  Gold:   { rate: 20, color: '#CA8A04', bg: '#FEF9E7' },
};

export const STAGES = [
  { name: 'New Lead', color: C.textMute },
  { name: 'Qualified', color: C.purple },
  { name: 'Proposal Sent', color: C.brand },
  { name: 'Negotiation', color: C.amber },
  { name: 'Won', color: C.green },
];
