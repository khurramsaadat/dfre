import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '6 Assets',
  description: 'DM Submission layout for 6 Assets – Pole 1-7 (1920×900) and Pole 8-13 (1920×960)',
};

export default function SixAssetsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
