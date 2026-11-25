import React from 'react';
import type { Metadata } from 'next';
import { servicesData } from '@/data/servicesData';
import ServicePageContent from '@/components/ServicePageContent';
import { notFound } from 'next/navigation';

export const metadata: Metadata = {
  title: 'سواتر ومظلات بالرياض | مظلات سيارات وسواتر فلل',
  description:
    'توريد وتركيب سواتر ومظلات بالرياض؛ مظلات سيارات كابولي وهرمية، مظلات حدائق ومسابح بأقمشة PVC ألمانية وكورية ولكسان، وسواتر حديد شرائح ومجدول وخشب بلاستيكي.',
  alternates: {
    canonical: '/services/shades-screens/',
  },
  openGraph: {
    title: 'سواتر ومظلات بالرياض | مؤسسة لمسة إتقان للمقاولات العامة',
    description:
      'تفصيل وتركيب السواتر ومظلات السيارات والحدائق والبرجولات في كافة أحياء الرياض بضمان حتى 10 سنوات.',
    url: '/services/shades-screens/',
    images: [{ url: '/images/services/shades-screens/main.webp', alt: 'سواتر ومظلات - مؤسسة لمسة إتقان بالرياض' }],
  },
};

export default function ShadesScreensPage() {
  const service = servicesData.find((s) => s.slug === 'shades-screens');
  if (!service) return notFound();

  return <ServicePageContent service={service} />;
}
