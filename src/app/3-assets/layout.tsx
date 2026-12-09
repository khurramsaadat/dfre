import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '3 Assets',
  description: 'DM Submission layout for 3 Assets – Pole 1-7 (1920×900) and Pole 8-13 (1920×960) side by side',
};

export default function ThreeAssetsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
