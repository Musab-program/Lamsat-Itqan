import React from 'react';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import ServiceVisual from '@/components/ServiceVisual';
import { ServiceItem } from '@/data/servicesData';
import { companyInfo } from '@/data/companyInfo';

interface ServiceCardProps {
  service: ServiceItem;
  index: number;
}

/**
 * Responsive horizontal split architectural card across mobile, tablet, and desktop.
 */
export default function ServiceCard({ service, index }: ServiceCardProps) {
  return (
    <div className="bg-white rounded-2xl sm:rounded-3xl overflow-hidden border border-stonebg-200 shadow-sm hover:shadow-luxury hover:border-bronze-400 transition-all duration-300 flex flex-row items-stretch h-[240px] sm:h-[290px] group">
      {/* Side Visual (Uniform fixed height matching portrait & landscape works seamlessly) */}
      <div className="w-[38%] sm:w-5/12 p-2 sm:p-3 pl-0 shrink-0 h-full">
        <ServiceVisual
          slug={service.slug}
          title={service.title}
          imageUrl={service.coverImage}
          altText={`تنفيذ ${service.title} - ${companyInfo.fullName}`}
          className="h-full"
        />
      </div>

      {/* Side Content */}
      <div className="flex-1 sm:w-7/12 p-3.5 sm:p-6 flex flex-col justify-between gap-2.5 sm:gap-4 min-w-0">
        <div className="space-y-2 sm:space-y-3">
          <div className="flex items-center justify-between gap-1">
            <span className="text-[10px] sm:text-[11px] font-bold text-bronze-700 bg-bronze-50 px-2 sm:px-2.5 py-0.5 rounded-full border border-bronze-200 tabular-nums whitespace-nowrap">
              خدمة 0{index + 1}
            </span>
            <span className="text-[10px] sm:text-[11px] text-emerald-700 font-bold bg-emerald-50 px-2 sm:px-2.5 py-0.5 rounded-full border border-emerald-200/60 whitespace-nowrap">
              ضمان معتمد
            </span>
          </div>

          <div>
            <h3 className="font-display text-base sm:text-xl font-black text-olive-950 group-hover:text-bronze-700 transition-colors leading-snug">
              {service.title}
            </h3>
            <p className="text-[11px] sm:text-xs text-olive-700/85 mt-1 sm:mt-1.5 line-clamp-2 sm:line-clamp-3 leading-relaxed">
              {service.shortDesc}
            </p>
          </div>

          {/* Highlights Checklist */}
          <ul className="space-y-1 sm:space-y-1.5 text-[10px] sm:text-xs text-olive-800 pt-1.5 sm:pt-2 border-t border-stonebg-100">
            {service.features.slice(0, 2).map((feat, fIdx) => (
              <li key={fIdx} className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-600 shrink-0" />
                <span className="line-clamp-1">{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="pt-2 sm:pt-3 border-t border-stonebg-200 flex items-center justify-between gap-1.5 sm:gap-2">
          <Link
            href={`/services/${service.slug}`}
            className="inline-flex items-center gap-1 sm:gap-1.5 text-[11px] sm:text-xs font-bold text-olive-950 hover:text-bronze-700 transition-colors whitespace-nowrap"
          >
            <span className="sm:hidden">التفاصيل</span>
            <span className="hidden sm:inline">التفاصيل والمواصفات</span>
            <ArrowLeft className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
          </Link>

          <a
            href={`${companyInfo.whatsappUrl}?text=${encodeURIComponent(
              `السلام عليكم، استفسار بخصوص: ${service.title}`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] sm:text-xs font-bold transition-colors flex items-center gap-1 sm:gap-1.5 shadow-sm shrink-0"
          >
            <WhatsAppIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            <span>تسعيرة</span>
          </a>
        </div>
      </div>
    </div>
  );
}
