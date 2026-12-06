import React from 'react';
import type { Metadata } from 'next';
import { servicesData } from '@/data/servicesData';
import ServicePageContent from '@/components/ServicePageContent';
import { notFound } from 'next/navigation';

export const metadata: Metadata = {
  title: 'ترميم بالدمام | ترميم وصيانة الفلل والمباني',
  description:
    'خدمات ترميم بالدمام للمباني والفلل، معالجة التشققات الإنشائية والرطوبة، تجديد الواجهات الخارجية، وتحديث السباكة والكهرباء والأرضيات بضمان معتمد.',
  alternates: {
    canonical: '/services/renovation-restoration/',
  },
  openGraph: {
    title: 'ترميم بالدمام | لمسة إتقان للمقاولات العامة',
    description:
      'ترميم شامل وصيانة فلل ومباني في كافة أحياء الدمام مع معالجة التصدعات وتحديث السباكة والكهرباء والواجهات.',
    url: '/services/renovation-restoration/',
    images: [{ url: '/images/services/renovation-restoration/main.jpg', alt: 'ترميم - لمسة إتقان بالدمام' }],
  },
};

export default function RenovationRestorationPage() {
  const service = servicesData.find((s) => s.slug === 'renovation-restoration');
  if (!service) return notFound();

  return <ServicePageContent service={service} />;
}
