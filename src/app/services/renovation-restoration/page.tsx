import React from 'react';
import type { Metadata } from 'next';
import { servicesData } from '@/data/servicesData';
import ServicePageContent from '@/components/ServicePageContent';
import { notFound } from 'next/navigation';

export const metadata: Metadata = {
  title: 'ترميم بالرياض | ترميم وصيانة الفلل والمباني',
  description:
    'خدمات ترميم بالرياض للمباني والفلل، معالجة التشققات الإنشائية والرطوبة، تجديد الواجهات الخارجية، وتحديث السباكة والكهرباء والأرضيات بضمان معتمد.',
  alternates: {
    canonical: '/services/renovation-restoration/',
  },
  openGraph: {
    title: 'ترميم بالرياض | مؤسسة لمسة إتقان للمقاولات العامة',
    description:
      'ترميم شامل وصيانة فلل ومباني في كافة أحياء الرياض مع معالجة التصدعات وتحديث السباكة والكهرباء والواجهات.',
    url: '/services/renovation-restoration/',
    images: [{ url: '/images/services/renovation-restoration/main.jpg', alt: 'ترميم - مؤسسة لمسة إتقان بالرياض' }],
  },
};

export default function RenovationRestorationPage() {
  const service = servicesData.find((s) => s.slug === 'renovation-restoration');
  if (!service) return notFound();

  return <ServicePageContent service={service} />;
}
