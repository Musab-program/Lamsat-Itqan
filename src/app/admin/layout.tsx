import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'لوحة تحكم إعلانات جوجل والتحليلات | مؤسسة لمسة إتقان',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="min-h-screen bg-stonebg-100">{children}</div>;
}
