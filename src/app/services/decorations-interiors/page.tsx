import React from 'react';
import type { Metadata } from 'next';
import { servicesData } from '@/data/servicesData';
import ServicePageContent from '@/components/ServicePageContent';
import { notFound } from 'next/navigation';

export const metadata: Metadata = {
  title: 'ديكورات بالدمام | جبس بورد وبديل الخشب والرخام',
  description:
    'تنفيذ ديكورات بالدمام: أرقى تصاميم الجبس بورد المقاوم للرطوبة، خلفيات التلفزيون ببديل الخشب والرخام، إطارات الفوم، والإضاءات المخفية العصرية للمجالس والصالات.',
  alternates: {
    canonical: '/services/decorations-interiors/',
  },
  openGraph: {
    title: 'ديكورات بالدمام | لمسة إتقان للمقاولات العامة',
    description:
      'تصميم وتنفيذ ديكورات الجبس بورد وبديل الخشب والرخام وبانوهات الفوم والإضاءة المخفية في كافة أحياء الدمام.',
    url: '/services/decorations-interiors/',
    images: [{ url: '/images/services/decorations-interiors/main.jpg', alt: 'ديكورات - لمسة إتقان بالدمام' }],
  },
};

export default function DecorationsInteriorsPage() {
  const service = servicesData.find((s) => s.slug === 'decorations-interiors');
  if (!service) return notFound();

  return <ServicePageContent service={service} />;
}
