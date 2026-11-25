import React from 'react';
import type { Metadata } from 'next';
import { servicesData } from '@/data/servicesData';
import ServicePageContent from '@/components/ServicePageContent';
import { notFound } from 'next/navigation';

export const metadata: Metadata = {
  title: 'ديكورات بالرياض | جبس بورد وبديل الخشب والرخام',
  description:
    'تنفيذ ديكورات بالرياض: أرقى تصاميم الجبس بورد المقاوم للرطوبة، خلفيات التلفزيون ببديل الخشب والرخام، إطارات الفوم، والإضاءات المخفية العصرية للمجالس والصالات.',
  alternates: {
    canonical: '/services/decorations-interiors/',
  },
  openGraph: {
    title: 'ديكورات بالرياض | مؤسسة لمسة إتقان للمقاولات العامة',
    description:
      'تصميم وتنفيذ ديكورات الجبس بورد وبديل الخشب والرخام وبانوهات الفوم والإضاءة المخفية في كافة أحياء الرياض.',
    url: '/services/decorations-interiors/',
    images: [{ url: '/images/services/decorations-interiors/main.jpg', alt: 'ديكورات - مؤسسة لمسة إتقان بالرياض' }],
  },
};

export default function DecorationsInteriorsPage() {
  const service = servicesData.find((s) => s.slug === 'decorations-interiors');
  if (!service) return notFound();

  return <ServicePageContent service={service} />;
}
