'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  Images,
  Eye,
  X,
  ChevronRight,
  ChevronLeft,
  ArrowLeft,
  Play,
  Pause,
  Maximize2,
  Sparkles,
  Paintbrush,
  Droplets,
  Hammer,
  Home,
  Umbrella,
} from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { servicesData } from '@/data/servicesData';
import { companyInfo } from '@/data/companyInfo';

interface CarouselItem {
  id: string;
  serviceSlug: string;
  serviceTitle: string;
  imageUrl: string;
  title: string;
  alt: string;
  highlight: string;
}

const SERVICE_HIGHLIGHTS: Record<string, string[]> = {
  'paints-coatings': [
    'دهانات بأحدث الألوان وخامات جوتن والجزيرة الأصلية',
    'معالجة الشقوق والرطوبة وتأسيس احترافي قبل الطلاء',
    'ضمان على ثبات اللون وجودة التنفيذ',
  ],
  'insulation-waterproofing': [
    'عزل فوم بولي يوريثان مائي وحراري معتمد للأسطح والخزانات',
    'حماية تامة من تسربات المياه والحرارة العالية',
    'شهادات ضمان رسمي معتمد حتى 10 سنوات',
  ],
  'decorations-interiors': [
    'ديكورات جبس بورد، بديل خشب وبديل رخام',
    'بانوهات فوم وشاشات عصرية وإضاءات مخفية',
    'تصاميم راقية تناسب الفلل والقصور والشقق',
  ],
  'renovation-restoration': [
    'ترميم شامل للفلل والمباني ومعالجة التصدعات',
    'تحديث شبكات السباكة والكهرباء والواجهات',
    'إشراف فني يومي وتسليم مفتاح بالمواصفات',
  ],
  'majlis-construction': [
    'بناء مجالس خارجية تسليم مفتاح بأعلى معايير الجودة',
    'تصاميم تراثية ومودرن بمواصفات عازلة',
    'ضمان شامل على الهيكل الإنشائي والتشطيب',
  ],
  'shades-screens': [
    'سواتر حديد وقماش لحفظ الخصوصية',
    'مظلات سيارات وحدائق بأقمشة PVC ألمانية وكورية',
    'مقاومة عالية للعواصف والرياح وحرارة الشمس',
  ],
};

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  'paints-coatings': <Paintbrush className="w-4 h-4 text-bronze-400" />,
  'insulation-waterproofing': <Droplets className="w-4 h-4 text-bronze-400" />,
  'decorations-interiors': <Sparkles className="w-4 h-4 text-bronze-400" />,
  'renovation-restoration': <Hammer className="w-4 h-4 text-bronze-400" />,
  'majlis-construction': <Home className="w-4 h-4 text-bronze-400" />,
  'shades-screens': <Umbrella className="w-4 h-4 text-bronze-400" />,
};

export default function ProjectCarousel() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isAutoPlay, setIsAutoPlay] = useState<boolean>(true);
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);

  const stripRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  // Collect ALL images across all services (cover + gallery)
  const allItems: CarouselItem[] = useMemo(() => {
    const list: CarouselItem[] = [];
    servicesData.forEach((service) => {
      const highlights = SERVICE_HIGHLIGHTS[service.slug] || [
        'تنفيذ معتمد بمواصفات قياسية',
        'ضمان موثق وإشراف فني يومي',
      ];
      if (service.coverImage) {
        list.push({
          id: `${service.slug}-cover`,
          serviceSlug: service.slug,
          serviceTitle: service.title,
          imageUrl: service.coverImage,
          title: `${service.title} — تنفيذ مؤسسة لمسة إتقان`,
          alt: `${service.title} - مؤسسة لمسة إتقان للمقاولات العامة`,
          highlight: highlights[0],
        });
      }
      service.galleryImages.forEach((img, idx) => {
        if (img.url !== service.coverImage) {
          list.push({
            id: `${service.slug}-g-${idx}`,
            serviceSlug: service.slug,
            serviceTitle: service.title,
            imageUrl: img.url,
            title: img.caption || service.title,
            alt: img.alt,
            highlight: highlights[(idx + 1) % highlights.length],
          });
        }
      });
    });
    return list;
  }, []);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'all') return allItems;
    return allItems.filter((item) => item.serviceSlug === selectedCategory);
  }, [selectedCategory, allItems]);

  const safeIndex =
    filteredItems.length > 0 ? Math.min(activeIndex, filteredItems.length - 1) : 0;
  const currentItem = filteredItems[safeIndex];

  // Auto-advance every 3.8s
  useEffect(() => {
    if (!isAutoPlay || isLightboxOpen || filteredItems.length <= 1) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % filteredItems.length);
    }, 3800);
    return () => clearInterval(interval);
  }, [isAutoPlay, isLightboxOpen, filteredItems.length]);

  // Keep active thumbnail smoothly scrolled into view inside the horizontal strip
  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const activeBtn = strip.querySelector<HTMLElement>(`[data-thumb-idx="${safeIndex}"]`);
    if (activeBtn) {
      const targetLeft =
        activeBtn.offsetLeft - strip.clientWidth / 2 + activeBtn.clientWidth / 2;
      strip.scrollTo({ left: targetLeft, behavior: 'smooth' });
    }
  }, [safeIndex]);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    if (!isLightboxOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsLightboxOpen(false);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev > 0 ? prev - 1 : filteredItems.length - 1));
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev + 1) % filteredItems.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isLightboxOpen, filteredItems.length]);

  const handleNext = () => {
    if (filteredItems.length === 0) return;
    setActiveIndex((prev) => (prev + 1) % filteredItems.length);
  };

  const handlePrev = () => {
    if (filteredItems.length === 0) return;
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : filteredItems.length - 1));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 40) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
  };

  const scrollStrip = (direction: 'prev' | 'next') => {
    const strip = stripRef.current;
    if (!strip) return;
    const step = Math.max(260, strip.clientWidth * 0.7);
    strip.scrollBy({ left: direction === 'next' ? -step : step, behavior: 'smooth' });
  };

  const categories = [
    { slug: 'all', name: `جميع الأعمال (${allItems.length})` },
    ...servicesData.map((s) => ({ slug: s.slug, name: s.title })),
  ];

  return (
    <section id="project-carousel" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-3xl p-4 sm:p-8 lg:p-10 border border-stonebg-200 shadow-luxury space-y-6">
        {/* Header Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-stonebg-200 pb-5">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-bronze-50 text-bronze-700 border border-bronze-200 text-xs font-bold">
              <Images className="w-3.5 h-3.5 text-bronze-600" />
              <span>معرض المشاريع والأعمال الميدانية</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-black text-olive-950">
              جولة مصورة في إنجازات مؤسسة لمسة إتقان
            </h2>
            <p className="text-xs sm:text-sm text-olive-700/80 max-w-2xl">
              تصفح نماذج حية وموثقة لأعمال الدهانات، العوازل، الديكورات، الترميم، بناء المجالس، والسواتر والمظلات.
            </p>
          </div>

          {/* Controls: Play/Pause + Live Counter */}
          <div className="flex items-center gap-2.5 self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setIsAutoPlay((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-olive-950 hover:bg-olive-900 text-bronze-300 text-xs font-bold border border-olive-800 transition-colors shadow-sm"
              title={isAutoPlay ? 'إيقاف العرض التلقائي' : 'تشغيل العرض التلقائي'}
            >
              {isAutoPlay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isAutoPlay ? 'إيقاف مؤقت' : 'تشغيل تلقائي'}</span>
            </button>

            <span className="px-3.5 py-2 rounded-xl bg-stonebg-100 border border-stonebg-200 text-olive-950 text-xs font-bold tabular-nums">
              {safeIndex + 1} / {filteredItems.length}
            </span>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.slug);
                  setActiveIndex(0);
                }}
                className={`shrink-0 px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                  isSelected
                    ? 'bg-olive-950 text-bronze-300 border-bronze-500/50 shadow-md ring-1 ring-bronze-500/30'
                    : 'bg-stonebg-100 hover:bg-stonebg-200 text-olive-800 border-stonebg-200'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Full-Width Cinematic Carousel Stage */}
        {currentItem && (
          <div
            className="relative w-full h-[380px] sm:h-[480px] lg:h-[580px] rounded-2xl overflow-hidden bg-olive-950 border border-olive-900 shadow-luxury group select-none flex flex-col justify-between"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {/* Ambient Blurred Backdrop matching the project's colors */}
            <img
              key={`${currentItem.id}-bg`}
              src={currentItem.imageUrl}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover object-center scale-110 blur-2xl opacity-55 brightness-50 pointer-events-none"
            />

            {/* Crisp Uncropped Foreground Image */}
            <img
              key={currentItem.id}
              src={currentItem.imageUrl}
              alt={currentItem.alt}
              onClick={() => setIsLightboxOpen(true)}
              className="absolute inset-0 w-full h-full object-contain object-center p-2 sm:p-4 cursor-zoom-in transition-transform duration-700 ease-out group-hover:scale-[1.02] drop-shadow-2xl"
            />

            {/* Subtle Gradient for Clear Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-olive-950/85 via-transparent to-olive-950/25 pointer-events-none" />

            {/* Top Bar inside Stage */}
            <div className="relative z-10 p-4 sm:p-5 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-olive-950/85 backdrop-blur-md text-bronze-300 border border-bronze-500/40 shadow-md">
                {SERVICE_ICONS[currentItem.serviceSlug] || (
                  <Sparkles className="w-3.5 h-3.5 text-bronze-400" />
                )}
                <span>{currentItem.serviceTitle}</span>
              </span>

              <button
                type="button"
                onClick={() => setIsLightboxOpen(true)}
                className="p-2.5 rounded-xl bg-olive-950/80 hover:bg-olive-900 text-white backdrop-blur-md border border-white/15 shadow-md hover:scale-105 transition-all"
                title="تكبير الصورة بملء الشاشة"
                aria-label="تكبير الصورة"
              >
                <Maximize2 className="w-4 h-4 text-bronze-300" />
              </button>
            </div>

            {/* Navigation Arrows (RTL: Right = Prev, Left = Next) */}
            {filteredItems.length > 1 && (
              <div className="relative z-10 px-3 sm:px-5 flex items-center justify-between pointer-events-none">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="pointer-events-auto p-2.5 sm:p-3.5 rounded-2xl bg-olive-950/80 hover:bg-olive-900 text-white backdrop-blur-md border border-bronze-500/35 shadow-xl hover:scale-110 transition-all"
                  title="السابق"
                  aria-label="السابق"
                >
                  <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-bronze-300" />
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  className="pointer-events-auto p-2.5 sm:p-3.5 rounded-2xl bg-olive-950/80 hover:bg-olive-900 text-white backdrop-blur-md border border-bronze-500/35 shadow-xl hover:scale-110 transition-all"
                  title="التالي"
                  aria-label="التالي"
                >
                  <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-bronze-300" />
                </button>
              </div>
            )}

            {/* Bottom Caption + Direct Actions */}
            <div className="relative z-10 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div className="bg-olive-950/80 backdrop-blur-md px-4 py-2.5 sm:py-3 rounded-2xl border border-white/10 max-w-2xl">
                <p className="text-xs sm:text-base font-bold text-white line-clamp-1">
                  {currentItem.title}
                </p>
                <p className="text-[11px] sm:text-xs text-bronze-300 line-clamp-1 mt-0.5">
                  {currentItem.highlight}
                </p>
              </div>

              <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
                <button
                  type="button"
                  onClick={() => setIsLightboxOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-md text-white text-xs font-bold border border-white/20 transition-all"
                >
                  <Eye className="w-3.5 h-3.5 text-bronze-300" />
                  <span className="hidden sm:inline">تكبير</span>
                </button>

                <a
                  href={`${companyInfo.whatsappUrl}?text=${encodeURIComponent(
                    `السلام عليكم، اطلعت على معرض أعمالكم في موقع مؤسسة لمسة إتقان وأرغب في استشارة وتسعيرة لخدمة: ${currentItem.serviceTitle}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black shadow-md transition-all"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  <span>تسعيرة واتساب</span>
                </a>

                <Link
                  href={`/services/${currentItem.serviceSlug}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bronze-gradient text-olive-950 text-xs font-black shadow-md hover:brightness-105 transition-all"
                >
                  <span>تفاصيل الخدمة</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Autoplay Progress Line at Bottom */}
            {isAutoPlay && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20 overflow-hidden z-20">
                <div
                  key={`progress-${safeIndex}-${selectedCategory}`}
                  className="h-full bg-gradient-to-r from-bronze-500 via-bronze-300 to-bronze-400 animate-progress-fill"
                />
              </div>
            )}
          </div>
        )}

        {/* Synchronized Thumbnail Carousel Strip */}
        {filteredItems.length > 1 && (
          <div className="space-y-2 pt-1">
            <div className="flex items-center justify-between text-xs text-olive-700">
              <span className="font-bold flex items-center gap-1.5 text-olive-900">
                <Sparkles className="w-3.5 h-3.5 text-bronze-600" />
                <span>اختر صورة لمعاينتها مباشرة ({filteredItems.length} صورة)</span>
              </span>
              <span className="hidden sm:inline text-olive-500">
                اسحب الشريط أو استخدم الأسهم للتنقل
              </span>
            </div>

            <div className="relative flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollStrip('prev')}
                className="hidden sm:flex shrink-0 w-9 h-9 rounded-xl bg-stonebg-100 hover:bg-olive-950 hover:text-bronze-300 text-olive-900 border border-stonebg-200 items-center justify-center transition-colors shadow-sm"
                aria-label="تمرير الشريط يميناً"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              <div
                ref={stripRef}
                className="flex-1 flex items-center gap-3 overflow-x-auto py-2 no-scrollbar scroll-smooth"
              >
                {filteredItems.map((item, idx) => {
                  const isActive = idx === safeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      data-thumb-idx={idx}
                      onClick={() => setActiveIndex(idx)}
                      className={`relative shrink-0 w-32 sm:w-36 h-20 sm:h-24 rounded-xl overflow-hidden border-2 transition-all text-right group ${
                        isActive
                          ? 'border-bronze-500 ring-2 ring-bronze-400/50 scale-[1.03] shadow-md'
                          : 'border-stonebg-200 opacity-70 hover:opacity-100 hover:border-olive-400'
                      }`}
                    >
                      <img
                        src={item.imageUrl}
                        alt={item.alt}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-olive-950/90 via-transparent to-transparent" />
                      <span className="absolute bottom-1.5 right-2 left-2 text-[10px] font-bold text-white line-clamp-1">
                        {item.serviceTitle}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => scrollStrip('next')}
                className="hidden sm:flex shrink-0 w-9 h-9 rounded-xl bg-stonebg-100 hover:bg-olive-950 hover:text-bronze-300 text-olive-900 border border-stonebg-200 items-center justify-center transition-colors shadow-sm"
                aria-label="تمرير الشريط يساراً"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Fullscreen Interactive Lightbox */}
      {isLightboxOpen && currentItem && (
        <div
          className="fixed inset-0 z-50 bg-olive-950/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 animate-in fade-in duration-200"
          onClick={() => setIsLightboxOpen(false)}
        >
          <div
            className="flex items-center justify-between z-20 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-olive-900 border border-bronze-500/40 text-bronze-300 text-xs font-bold tabular-nums">
                {safeIndex + 1} / {filteredItems.length}
              </span>
              <span className="text-xs sm:text-sm font-bold text-white hidden sm:inline">
                {currentItem.serviceTitle} — مؤسسة لمسة إتقان
              </span>
            </div>

            <button
              type="button"
              onClick={() => setIsLightboxOpen(false)}
              className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all"
              title="إغلاق (ESC)"
              aria-label="إغلاق"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div
            className="relative flex-1 flex items-center justify-center py-4 max-h-[82vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={currentItem.imageUrl}
              alt={currentItem.alt}
              className="max-w-full max-h-[75vh] object-contain rounded-2xl shadow-2xl select-none"
            />

            {filteredItems.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 p-3 sm:p-4 rounded-full bg-olive-950/80 hover:bg-olive-900 text-white border border-bronze-500/30 shadow-xl"
                  title="السابق"
                  aria-label="السابق"
                >
                  <ChevronRight className="w-6 h-6 text-bronze-300" />
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 p-3 sm:p-4 rounded-full bg-olive-950/80 hover:bg-olive-900 text-white border border-bronze-500/30 shadow-xl"
                  title="التالي"
                  aria-label="التالي"
                >
                  <ChevronLeft className="w-6 h-6 text-bronze-300" />
                </button>
              </>
            )}
          </div>

          <div
            className="text-center text-white space-y-2 z-20 max-w-xl mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-sm font-bold text-bronze-300">{currentItem.title}</p>
            <div className="flex items-center justify-center gap-3">
              <Link
                href={`/services/${currentItem.serviceSlug}`}
                onClick={() => setIsLightboxOpen(false)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bronze-gradient text-olive-950 text-xs font-black shadow-md"
              >
                <span>الانتقال لصفحة {currentItem.serviceTitle}</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </Link>

              <a
                href={`${companyInfo.whatsappUrl}?text=${encodeURIComponent(
                  `السلام عليكم، استفسار بخصوص: ${currentItem.title}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black shadow-md"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" />
                <span>تسعيرة فورية</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
