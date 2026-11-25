import React from 'react';
import type { Metadata } from 'next';
import { servicesData } from '@/data/servicesData';
import ServicePageContent from '@/components/ServicePageContent';
import { notFound } from 'next/navigation';

export const metadata: Metadata = {
  title: 'دهانات بالرياض | تنفيذ جميع أنواع الدهانات',
  description:
    'تنفيذ أرقى الدهانات الداخلية والخارجية بالرياض بدهانات جوتن والجزيرة، دهانات بروفايل، جرافيت، رشة أمريكية، ودهانات إيبوكسي بضمان معتمد.',
  alternates: {
    canonical: '/services/paints-coatings/',
  },
  openGraph: {
    title: 'دهانات بالرياض | مؤسسة لمسة إتقان للمقاولات العامة',
    description:
      'تنفيذ أرقى الدهانات بالرياض بخامات جوتن والجزيرة الأصلية، بروفايل وجرافيت وإيبوكسي للفلل والواجهات.',
    url: '/services/paints-coatings/',
    images: [{ url: '/images/services/paints-coatings/main.jpg', alt: 'دهانات - مؤسسة لمسة إتقان بالرياض' }],
  },
};

export default function PaintsCoatingsPage() {
  const service = servicesData.find((s) => s.slug === 'paints-coatings');
  if (!service) return notFound();

  return <ServicePageContent service={service} />;
}
