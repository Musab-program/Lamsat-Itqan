import React from 'react';
import type { Metadata } from 'next';
import { servicesData } from '@/data/servicesData';
import ServicePageContent from '@/components/ServicePageContent';
import { notFound } from 'next/navigation';

export const metadata: Metadata = {
  title: 'بناء مجالس بالدمام | مجالس خارجية وديوانيات تسليم مفتاح',
  description:
    'تصميم وبناء مجالس بالدمام بأعلى جودة؛ مجالس خارجية فاخرة وديوانيات تراثية ومودرن عظم وتشطيب تسليم مفتاح مع الضمان الشامل.',
  alternates: {
    canonical: '/services/majlis-construction/',
  },
  openGraph: {
    title: 'بناء مجالس بالدمام | لمسة إتقان للمقاولات العامة',
    description:
      'بناء وتشييد المجالس الخارجية والديوانيات بالدمام تسليم مفتاح بخرسانة مسلحة أو هياكل عازلة وتشطيب ملكي.',
    url: '/services/majlis-construction/',
    images: [{ url: '/images/services/majlis-construction/main.jpg', alt: 'بناء مجالس - لمسة إتقان بالدمام' }],
  },
};

export default function MajlisConstructionPage() {
  const service = servicesData.find((s) => s.slug === 'majlis-construction');
  if (!service) return notFound();

  return <ServicePageContent service={service} />;
}
