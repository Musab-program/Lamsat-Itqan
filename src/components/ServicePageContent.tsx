'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  CheckCircle2,
  Phone,
  Award,
  ChevronRight,
  ChevronLeft,
  Camera,
  Maximize2,
  X,
  Eye,
} from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import LtrPhone from '@/components/LtrPhone';
import { ServiceItem, GalleryImageItem } from '@/data/servicesData';
import { companyInfo } from '@/data/companyInfo';
import ServiceVisual from '@/components/ServiceVisual';
import QuoteForm from '@/components/QuoteForm';

interface ServicePageContentProps {
  service: ServiceItem;
}

export default function ServicePageContent({ service }: ServicePageContentProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'specs' | 'types' | 'applications'>(
    'overview'
  );

  const allImages: GalleryImageItem[] = React.useMemo(() => {
    const list: GalleryImageItem[] = [];
    if (service.coverImage) {
      list.push({
        url: service.coverImage,
        alt: `الصورة الرئيسية لـ ${service.title} - ${companyInfo.fullName}`,
        caption: `نموذج رئيسي لأعمال ${service.title}`,
      });
    }
    if (service.galleryImages && service.galleryImages.length > 0) {
      service.galleryImages.forEach((img) => {
        if (img.url !== service.coverImage) {
          list.push(img);
        }
      });
    }
    return list;
  }, [service]);

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  useEffect(() => {
    if (!isLightboxOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsLightboxOpen(false);
      } else if (e.key === 'ArrowRight') {
        setActiveImageIndex((prev) => (prev > 0 ? prev - 1 : allImages.length - 1));
      } else if (e.key === 'ArrowLeft') {
        setActiveImageIndex((prev) => (prev < allImages.length - 1 ? prev + 1 : 0));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen, allImages.length]);

  const handleNext = () => {
    setActiveImageIndex((prev) => (prev < allImages.length - 1 ? prev + 1 : 0));
  };

  const handlePrev = () => {
    setActiveImageIndex((prev) => (prev > 0 ? prev - 1 : allImages.length - 1));
  };

  const currentImage = allImages[activeImageIndex] || allImages[0];

  const serviceWhatsAppUrl = (msg: string) =>
    `${companyInfo.whatsappUrl}?text=${encodeURIComponent(msg)}`;

  return (
    <div className="space-y-16 lg:space-y-24 pb-20">
      {/* 1. Dark Olive Architectural Header */}
      <section className="olive-hero-bg text-white pt-8 pb-14 border-b border-bronze-500/20 relative overflow-hidden">
        <div className="absolute inset-0 bg-arch-grid pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-xs text-olive-300 mb-6 font-medium">
            <Link href="/" className="hover:text-bronze-300 transition-colors">
              الرئيسية
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-olive-500 rotate-180" />
            <Link href="/services" className="hover:text-bronze-300 transition-colors">
              الخدمات
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-olive-500 rotate-180" />
            <span className="text-bronze-300 font-bold">{service.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-bronze-500/15 text-bronze-300 border border-bronze-500/30 text-xs font-bold">
                <Award className="w-3.5 h-3.5 text-bronze-400" />
                <span>خدمة متخصصة — {companyInfo.fullName}</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
                {service.title}
              </h1>

              <p className="text-base sm:text-lg text-olive-200 leading-relaxed font-medium">
                {service.subtitle}
              </p>

              {/* Fast Action Row */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={serviceWhatsAppUrl(
                    `السلام عليكم، أود طلب تسعيرة فورية لخدمة: ${service.title}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm shadow-md transition-all"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>طلب تسعيرة عبر الواتساب</span>
                </a>

                <a
                  href={`tel:${companyInfo.phone}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bronze-gradient text-olive-950 font-black text-sm shadow-bronze-glow transition-all"
                >
                  <Phone className="w-4 h-4" />
                  <LtrPhone value={companyInfo.phoneDisplay} />
                </a>

                <span className="text-xs text-olive-300 font-semibold px-2">
                  ✓ معاينة واستشارة فنية سريعة
                </span>
              </div>
            </div>

            {/* Summary Card */}
            <div className="lg:col-span-4 bg-olive-900/90 backdrop-blur-md p-6 rounded-3xl border border-bronze-500/30 shadow-luxury space-y-4">
              <h3 className="text-sm font-bold text-bronze-300 border-b border-olive-800 pb-2">
                موجز الخدمة والمواصفات:
              </h3>
              <div className="space-y-2.5 text-xs text-olive-200">
                <div className="flex items-center justify-between">
                  <span className="text-olive-400">التصنيف:</span>
                  <span className="font-bold text-white">مقاولات عامة وتشطيبات</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-olive-400">نطاق التنفيذ:</span>
                  <span className="font-bold text-white">مدينة الدمام وضواحيها</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-olive-400">الضمان:</span>
                  <span className="font-bold text-emerald-400">موثق على الخامات والتنفيذ</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-olive-400">المعاينة:</span>
                  <span className="font-bold text-bronze-300">مجانية في الموقع</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Image Gallery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stonebg-200 pb-4">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-black text-olive-950 flex items-center gap-2.5">
                <Camera className="w-6 h-6 text-bronze-600" />
                <span>معرض صور {service.title}</span>
              </h2>
              <p className="text-xs sm:text-sm text-olive-700/80 mt-1 font-medium">
                نماذج وتصاميم مختارة من أعمال {companyInfo.fullName}
              </p>
            </div>

            {allImages.length > 0 && (
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200 self-start sm:self-auto">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{allImages.length} صورة متاحة للمعاينة</span>
              </span>
            )}
          </div>

          {allImages.length > 0 ? (
            <div className="space-y-4">
              <div className="relative w-full h-96 sm:h-[480px] lg:h-[560px] bg-olive-950 rounded-3xl overflow-hidden shadow-luxury border border-stonebg-200 group">
                {/* Ambient Blurred Backdrop */}
                <img
                  src={currentImage.url}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover object-center scale-110 blur-2xl opacity-55 brightness-50 pointer-events-none"
                />

                {/* Crisp Uncropped Foreground Image */}
                <img
                  src={currentImage.url}
                  alt={currentImage.alt}
                  className="relative z-[1] w-full h-full object-contain object-center p-2 sm:p-4 cursor-zoom-in transition-transform duration-500 ease-out group-hover:scale-[1.02] drop-shadow-2xl"
                  onClick={() => setIsLightboxOpen(true)}
                  loading="eager"
                />

                <div className="absolute inset-0 z-[2] bg-gradient-to-t from-olive-950/85 via-transparent to-olive-950/20 pointer-events-none" />

                <div className="absolute top-4 right-4 left-4 flex items-center justify-between z-10 pointer-events-none">
                  <span className="px-3 py-1.5 rounded-full text-xs font-bold bg-olive-950/80 backdrop-blur-md text-bronze-300 border border-bronze-500/30 shadow-md tabular-nums">
                    صورة {activeImageIndex + 1} من {allImages.length}
                  </span>

                  <button
                    type="button"
                    onClick={() => setIsLightboxOpen(true)}
                    className="pointer-events-auto p-2.5 rounded-xl bg-olive-950/80 hover:bg-olive-900 text-white backdrop-blur-md border border-white/20 shadow-md hover:scale-105 transition-all"
                    title="تكبير الصورة بالحجم الكامل"
                  >
                    <Maximize2 className="w-4 h-4 text-bronze-300" />
                  </button>
                </div>

                {allImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-2xl bg-olive-950/75 hover:bg-olive-900 text-white backdrop-blur-md border border-bronze-500/30 shadow-lg hover:scale-110 transition-all"
                      title="الصورة السابقة"
                      aria-label="Previous image"
                    >
                      <ChevronRight className="w-5 h-5 text-bronze-300" />
                    </button>

                    <button
                      type="button"
                      onClick={handleNext}
                      className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-2xl bg-olive-950/75 hover:bg-olive-900 text-white backdrop-blur-md border border-bronze-500/30 shadow-lg hover:scale-110 transition-all"
                      title="الصورة التالية"
                      aria-label="Next image"
                    >
                      <ChevronLeft className="w-5 h-5 text-bronze-300" />
                    </button>
                  </>
                )}

                <div className="absolute bottom-4 right-4 left-4 z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-3 text-white">
                  <div className="space-y-1 max-w-2xl bg-olive-950/70 backdrop-blur-md p-3.5 rounded-2xl border border-white/10">
                    <p className="text-sm sm:text-base font-bold text-white">
                      {currentImage.caption || currentImage.alt}
                    </p>
                    <p className="text-xs text-olive-200 line-clamp-1">{currentImage.alt}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsLightboxOpen(true)}
                    className="self-start sm:self-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bronze-gradient text-olive-950 text-xs font-black transition-all shadow-md"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>عرض ملء الشاشة</span>
                  </button>
                </div>
              </div>

              {allImages.length > 1 && (
                <div className="flex items-center gap-2.5 overflow-x-auto pb-2 pt-1 no-scrollbar">
                  {allImages.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveImageIndex(idx)}
                      className={`relative shrink-0 w-20 h-16 sm:w-24 sm:h-20 rounded-xl overflow-hidden border-2 transition-all ${
                        activeImageIndex === idx
                          ? 'border-bronze-500 ring-2 ring-bronze-400/50 scale-105'
                          : 'border-stonebg-200 hover:border-olive-500 opacity-75 hover:opacity-100'
                      }`}
                      title={img.caption || `صورة ${idx + 1}`}
                    >
                      <img
                        src={img.url}
                        alt={img.alt}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <ServiceVisual
              slug={service.slug}
              title={service.title}
              imageUrl={service.coverImage}
              className="h-80 sm:h-96"
            />
          )}
        </div>
      </section>

      {/* Fullscreen Lightbox Modal */}
      {isLightboxOpen && currentImage && (
        <div
          className="fixed inset-0 z-50 bg-olive-950/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 animate-in fade-in duration-200"
          onClick={() => setIsLightboxOpen(false)}
        >
          <div
            className="flex items-center justify-between z-20 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <span className="px-3.5 py-1.5 rounded-full bg-olive-900 border border-bronze-500/40 text-bronze-300 text-xs font-bold tabular-nums">
                {activeImageIndex + 1} / {allImages.length}
              </span>
              <span className="text-sm font-bold text-white hidden sm:inline">
                {service.title}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setIsLightboxOpen(false)}
              className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all"
              title="إغلاق المعاينة (ESC)"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div
            className="relative flex-1 flex items-center justify-center py-4 max-h-[82vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={currentImage.url}
              alt={currentImage.alt}
              className="max-w-full max-h-[75vh] object-contain rounded-2xl shadow-2xl select-none"
            />

            {allImages.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 p-3 sm:p-4 rounded-full bg-olive-950/80 hover:bg-olive-900 text-white border border-bronze-500/30 shadow-xl"
                  title="السابق"
                >
                  <ChevronRight className="w-6 h-6 text-bronze-300" />
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 p-3 sm:p-4 rounded-full bg-olive-950/80 hover:bg-olive-900 text-white border border-bronze-500/30 shadow-xl"
                  title="التالي"
                >
                  <ChevronLeft className="w-6 h-6 text-bronze-300" />
                </button>
              </>
            )}
          </div>

          <div
            className="text-center text-white space-y-1 z-20 max-w-2xl mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-sm sm:text-base font-bold text-bronze-300">
              {currentImage.caption}
            </p>
            <p className="text-xs text-olive-300">{currentImage.alt}</p>
          </div>
        </div>
      )}

      {/* 3. Tabbed Technical Details */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-stonebg-200 shadow-luxury overflow-hidden">
          {/* Mobile Visual Header */}
          <div className="md:hidden px-4 pt-3 pb-1.5 bg-stonebg-100 border-b border-stonebg-200/60 flex items-center justify-between text-[11px] font-bold text-olive-800">
            <span>أقسام ومواصفات الخدمة:</span>
            <span className="text-bronze-700 text-[10px] bg-bronze-50 px-2 py-0.5 rounded border border-bronze-200">
              انقر للاستعراض
            </span>
          </div>

          <div className="grid grid-cols-2 md:flex border-b border-stonebg-200 bg-stonebg-100/70">
            {[
              { id: 'overview', label: 'نظرة عامة ومميزات' },
              { id: 'specs', label: 'المواصفات الفنية' },
              { id: 'types', label: 'الأنواع والنماذج' },
              { id: 'applications', label: 'مجالات التطبيق' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`py-3 px-3 md:px-6 md:py-4 text-xs md:text-sm font-bold text-center border-b-2 transition-all flex items-center justify-center ${
                  activeTab === tab.id
                    ? 'border-bronze-500 text-olive-950 bg-white shadow-sm'
                    : 'border-transparent text-olive-700 hover:text-olive-950 hover:bg-white/50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === 'overview' && (
            <div className="p-6 sm:p-10 space-y-8 animate-in fade-in">
              <div className="space-y-4">
                <h3 className="font-display text-xl font-bold text-olive-950">
                  تفاصيل الخدمة ومعايير التنفيذ
                </h3>
                <p className="text-olive-800/85 leading-relaxed text-sm sm:text-base">
                  {service.fullDesc}
                </p>
              </div>

              <div>
                <h4 className="text-base font-bold text-olive-950 mb-4">
                  أبرز المميزات التي نقدمها:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.features.map((feat, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-4 rounded-2xl bg-stonebg-50 border border-stonebg-200"
                    >
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="text-sm font-semibold text-olive-900">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'specs' && (
            <div className="p-6 sm:p-10 space-y-6 animate-in fade-in">
              <div className="space-y-2">
                <h3 className="font-display text-xl font-bold text-olive-950">
                  جدول المواصفات الفنية القياسية
                </h3>
                <p className="text-xs text-olive-600">
                  خامات ومواد معتمدة مطابقة للمواصفات القياسية السعودية.
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-right border-collapse text-sm">
                  <thead>
                    <tr className="bg-olive-950 text-white">
                      <th className="p-4 rounded-r-xl font-bold text-xs text-bronze-300">
                        البند / المكون
                      </th>
                      <th className="p-4 rounded-l-xl font-bold text-xs text-bronze-300">
                        المواصفة والقياسات المعتمدة
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stonebg-200">
                    {service.specifications.map((spec, sIdx) => (
                      <tr key={sIdx} className="hover:bg-stonebg-50 transition-colors">
                        <td className="p-4 font-bold text-olive-950 bg-stonebg-50/70 w-1/3">
                          {spec.label}
                        </td>
                        <td className="p-4 text-olive-800 font-medium">{spec.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'types' && (
            <div className="p-6 sm:p-10 space-y-6 animate-in fade-in">
              <div className="space-y-2">
                <h3 className="font-display text-xl font-bold text-olive-950">
                  الأنواع والتصاميم المتاحة للتنفيذ
                </h3>
                <p className="text-xs text-olive-600">
                  ننفذ كافة التصاميم والأشكال وفق احتياج الموقع وذوق العميل.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {service.types.map((type, tIdx) => (
                  <div
                    key={tIdx}
                    className="p-5 rounded-2xl bg-stonebg-50 border border-stonebg-200 space-y-2 hover:border-bronze-400 transition-colors"
                  >
                    <span className="w-7 h-7 rounded-lg bg-olive-950 text-bronze-300 font-bold text-xs flex items-center justify-center">
                      {tIdx + 1}
                    </span>
                    <h4 className="text-sm font-bold text-olive-950">{type.name}</h4>
                    <p className="text-xs text-olive-700/80 leading-relaxed">{type.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'applications' && (
            <div className="p-6 sm:p-10 space-y-6 animate-in fade-in">
              <div className="space-y-2">
                <h3 className="font-display text-xl font-bold text-olive-950">
                  القطاعات ومجالات الاستخدام
                </h3>
                <p className="text-xs text-olive-600">
                  نخدم المشاريع السكنية والتجارية والاستراحات والمجمعات في كافة أحياء الدمام.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.applications.map((app, aIdx) => (
                  <div
                    key={aIdx}
                    className="flex items-center gap-3 p-4 rounded-2xl bg-stonebg-50 border border-stonebg-200"
                  >
                    <div className="w-8 h-8 rounded-xl bg-bronze-100 text-bronze-700 flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-bold text-olive-950">{app}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4. Service Specific Quote Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-bold text-bronze-700 bg-bronze-50 px-3 py-1 rounded-full border border-bronze-200">
              تسعيرة فورية ومباشرة
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-olive-950 leading-tight">
              هل ترغب في تنفيذ {service.title} لمشروعك؟
            </h2>
            <p className="text-olive-700/85 text-sm leading-relaxed">
              تواصل مع فريق {companyInfo.fullName} للحصول على عرض سعر فوري ومعاينة ميدانية مجانية، أو احجز موعداً لرفع المقاسات.
            </p>

            <div className="space-y-3 pt-2">
              <a
                href={`tel:${companyInfo.phone}`}
                className="flex items-center justify-between p-4 rounded-2xl bg-olive-950 text-white border border-olive-800 hover:border-bronze-500/50 transition-colors shadow-sm group"
              >
                <div>
                  <span className="text-xs text-olive-300 block font-medium">
                    اتصال مباشر بالمشرف:
                  </span>
                  <LtrPhone
                    value={companyInfo.phoneDisplay}
                    className="text-lg font-bold text-bronze-300 group-hover:text-bronze-200 transition-colors"
                  />
                </div>
                <div className="p-2.5 rounded-xl bronze-gradient text-olive-950 group-hover:scale-110 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
              </a>

              <a
                href={serviceWhatsAppUrl(`السلام عليكم، أحتاج عرض سعر فوري لـ ${service.title}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-2xl bg-emerald-950 text-white border border-emerald-800 hover:border-emerald-500 transition-colors shadow-sm group"
              >
                <div>
                  <span className="text-xs text-emerald-300 block font-medium">
                    واتساب المقاولات السريع:
                  </span>
                  <LtrPhone
                    value={companyInfo.whatsappDisplay}
                    className="text-lg font-bold text-emerald-400 group-hover:text-emerald-300 transition-colors"
                  />
                </div>
                <div className="p-2.5 rounded-xl bg-emerald-500 text-white group-hover:scale-110 transition-transform">
                  <WhatsAppIcon className="w-5 h-5" />
                </div>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <QuoteForm defaultServiceSlug={service.slug} />
          </div>
        </div>
      </section>
    </div>
  );
}
