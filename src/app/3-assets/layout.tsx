import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '3 Assets',
  description: 'DM Submission layout for 3 Assets – Pole 1-7 and Pole 8-12 side by side',
};

export default function ThreeAssetsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
