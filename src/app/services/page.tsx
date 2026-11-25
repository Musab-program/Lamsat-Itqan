import React from 'react';
import type { Metadata } from 'next';
import { Award } from 'lucide-react';
import { servicesData } from '@/data/servicesData';
import ServiceCard from '@/components/ServiceCard';

export const metadata: Metadata = {
  title: 'كافة خدمات المقاولات والتشطيبات بالرياض',
  description:
    'خدمات مؤسسة لمسة إتقان للمقاولات العامة بالرياض: دهانات، عوازل، ديكورات، ترميم، بناء مجالس، وسواتر ومظلات في كافة أحياء الرياض.',
  alternates: {
    canonical: '/services/',
  },
  openGraph: {
    title: 'كافة خدمات المقاولات والتشطيبات بالرياض | مؤسسة لمسة إتقان',
    description:
      'استعرض خدمات مؤسسة لمسة إتقان بالرياض: دهانات، عوازل، ديكورات، ترميم، بناء مجالس، وسواتر ومظلات.',
    url: '/services/',
    images: [{ url: '/icon.png', width: 512, height: 512, alt: 'مؤسسة لمسة إتقان للمقاولات العامة' }],
  },
};

export default function ServicesPage() {
  return (
    <div className="space-y-12 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Top Banner */}
      <div className="text-center max-w-2xl mx-auto space-y-3 pt-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-bronze-50 text-bronze-700 border border-bronze-200 text-xs font-bold">
          <Award className="w-3.5 h-3.5 text-bronze-600" />
          <span>خدمات متخصصة ومعتمدة في الرياض</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-black text-olive-950">
          خدمات المقاولات والتشطيبات الفاخرة
        </h1>
        <p className="text-xs sm:text-sm text-olive-700/80">
          استعرض خدمات مؤسسة لمسة إتقان للاطلاع على المواصفات الفنية والأنواع ومعرض الصور الميدانية
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {servicesData.map((service, index) => (
          <ServiceCard key={service.id} service={service} index={index} />
        ))}
      </div>
    </div>
  );
}
