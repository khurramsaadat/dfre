import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Publish',
  description: 'Design studio for Pole 1-7 and Pole 8-12 digital signage layouts',
};

export default function PublishLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
