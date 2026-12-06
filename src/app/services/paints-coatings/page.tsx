import React from 'react';
import type { Metadata } from 'next';
import { servicesData } from '@/data/servicesData';
import ServicePageContent from '@/components/ServicePageContent';
import { notFound } from 'next/navigation';

export const metadata: Metadata = {
  title: 'دهانات بالدمام | تنفيذ جميع أنواع الدهانات',
  description:
    'تنفيذ أرقى الدهانات الداخلية والخارجية بالدمام بدهانات جوتن والجزيرة، دهانات بروفايل، جرافيت، رشة أمريكية، ودهانات إيبوكسي بضمان معتمد.',
  alternates: {
    canonical: '/services/paints-coatings/',
  },
  openGraph: {
    title: 'دهانات بالدمام | لمسة إتقان للمقاولات العامة',
    description:
      'تنفيذ أرقى الدهانات بالدمام بخامات جوتن والجزيرة الأصلية، بروفايل وجرافيت وإيبوكسي للفلل والواجهات.',
    url: '/services/paints-coatings/',
    images: [{ url: '/images/services/paints-coatings/main.jpg', alt: 'دهانات - لمسة إتقان بالدمام' }],
  },
};

export default function PaintsCoatingsPage() {
  const service = servicesData.find((s) => s.slug === 'paints-coatings');
  if (!service) return notFound();

  return <ServicePageContent service={service} />;
}
