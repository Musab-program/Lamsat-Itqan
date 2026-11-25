import React from 'react';
import type { Metadata } from 'next';
import { servicesData } from '@/data/servicesData';
import ServicePageContent from '@/components/ServicePageContent';
import { notFound } from 'next/navigation';

export const metadata: Metadata = {
  title: 'عوازل بالرياض | عزل فوم ومائي وحراري للأسطح والخزانات',
  description:
    'تنفيذ عوازل بالرياض: عزل فوم بولي يوريثان للأسطح الخرسانية والشينكو، عزل مائي بلفائف البيتومين، وعزل إيبوكسي معتمد لخزانات المياه والمسابح مع ضمان معتمد واختبار غمر.',
  alternates: {
    canonical: '/services/insulation-waterproofing/',
  },
  openGraph: {
    title: 'عوازل بالرياض | مؤسسة لمسة إتقان للمقاولات العامة',
    description:
      'عزل فوم ومائي وحراري للأسطح والخزانات في كافة أحياء الرياض مع اختبار غمر وضمان رسمي حتى 10 سنوات.',
    url: '/services/insulation-waterproofing/',
    images: [{ url: '/images/services/insulation-waterproofing/353a37cd2519dd9489eb0cd8ba4f985b.jpg', alt: 'عوازل - مؤسسة لمسة إتقان بالرياض' }],
  },
};

export default function InsulationWaterproofingPage() {
  const service = servicesData.find((s) => s.slug === 'insulation-waterproofing');
  if (!service) return notFound();

  return <ServicePageContent service={service} />;
}
