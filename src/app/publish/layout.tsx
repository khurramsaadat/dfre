import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Publish',
  description: 'Design studio for Pole 1-7 (1920×900) and Pole 8-13 (1920×960) digital signage layouts',
};

export default function PublishLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
