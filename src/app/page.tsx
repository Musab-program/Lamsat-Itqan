'use client';

import React from 'react';
import {
  Phone,
  Sparkles,
  Award,
} from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import LtrPhone from '@/components/LtrPhone';
import { companyInfo } from '@/data/companyInfo';
import { servicesData } from '@/data/servicesData';
import ServiceCard from '@/components/ServiceCard';
import QuoteForm from '@/components/QuoteForm';
import ProjectCarousel from '@/components/ProjectCarousel';

export default function HomePage() {
  return (
    <div className="space-y-16 lg:space-y-24">
      {/* 1. HERO SECTION - DARK ARCHITECTURAL LUXURY */}
      <section className="relative overflow-hidden pt-8 pb-14 lg:pt-12 lg:pb-20 olive-hero-bg text-white border-b border-bronze-500/20">
        <div className="absolute inset-0 bg-arch-grid pointer-events-none opacity-40" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            {/* Direct Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-olive-900/90 text-bronze-300 border border-bronze-500/30 text-xs font-bold shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>مؤسسة معتمدة رسمياً | التنفيذ في الرياض</span>
            </div>

            {/* Main Title */}
            <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">
              مؤسسة <span className="bronze-text-gradient">لمسة إتقان</span> للمقاولات العامة
              <span className="block text-lg sm:text-2xl lg:text-3xl text-olive-200 font-bold mt-3">
                دهانات • عوازل • ديكورات • ترميم • بناء مجالس • سواتر ومظلات
              </span>
            </h1>

            {/* Punchy Description */}
            <p className="text-sm sm:text-base text-olive-200/90 leading-relaxed max-w-2xl mx-auto font-medium">
              نقدم أرقى حلول المقاولات والتشطيبات المعمارية بمستويات تنفيذ فاخرة، مع التزام تام بالجداول الزمنية، وأجود الخامات الأصلية، وعقود وضمانات موثقة تدوم لسنوات.
            </p>

            {/* Primary CTAs: WhatsApp + Call */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5 max-w-md mx-auto">
              <a
                href={companyInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm shadow-md hover:shadow-lg transition-all"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>طلب تسعيرة واتساب فورية</span>
              </a>

              <a
                href={`tel:${companyInfo.phone}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bronze-gradient text-olive-950 font-black text-sm shadow-bronze-glow hover:brightness-105 transition-all"
              >
                <Phone className="w-4 h-4 text-olive-950" />
                <LtrPhone value={companyInfo.phoneDisplay} />
              </a>
            </div>

            {/* Key Value Points */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs font-bold text-olive-200 max-w-2xl mx-auto">
              <div className="p-2.5 rounded-xl bg-olive-900/70 border border-olive-800 text-center">
                ✓ معاينة ورفع مقاسات مجانية
              </div>
              <div className="p-2.5 rounded-xl bg-olive-900/70 border border-olive-800 text-center">
                ✓ عقود وضمانات رسمية
              </div>
              <div className="p-2.5 rounded-xl bg-olive-900/70 border border-olive-800 text-center">
                ✓ خامات ومواد أصلية معتمدة
              </div>
              <div className="p-2.5 rounded-xl bg-olive-900/70 border border-olive-800 text-center">
                ✓ أسعار تنافسية وتسليم مفتاح
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PROJECT CAROUSEL - IMMEDIATELY UNDER HERO AS REQUESTED */}
      <ProjectCarousel />

      {/* 3. SERVICES SECTION - 6 DEDICATED ARCHITECTURAL SERVICES */}
      <section id="services" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-xs font-bold text-bronze-700 bg-bronze-50 px-3 py-1 rounded-full border border-bronze-200 uppercase tracking-wider">
            أعمالنا وخدماتنا المتخصصة
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-black text-olive-950">
            خدمات المقاولات والتشطيبات الفاخرة
          </h2>
          <p className="text-olive-700/80 text-xs sm:text-sm">
            نضع بين يديك خبرة متكاملة تشمل كافة متطلبات البناء والتشطيب الداخلي والخارجي
          </p>
        </div>

        {/* 6 Distinct Horizontal Split Service Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {servicesData.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>

        {/* Quick Direct Consultation Strip */}
        <div className="mt-12 olive-hero-bg rounded-3xl p-6 sm:p-8 text-white border border-bronze-500/25 shadow-luxury flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-right">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-bronze-500/15 text-bronze-300 text-xs font-bold border border-bronze-500/30">
              <Sparkles className="w-3.5 h-3.5 text-bronze-400" />
              <span>جاهزون للتنفيذ الفوري في كافة أحياء الرياض</span>
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-black text-white">
              هل تحتاج استشارة فنية أو عرض سعر تفصيلي لمشروعك؟
            </h3>
            <p className="text-xs sm:text-sm text-olive-200/90">
              تواصل مباشرة مع المشرف لمعاينة الموقع ورفع المقاسات وتقديم أنسب الحلول الهندسية مجاناً
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto shrink-0">
            <a
              href={companyInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm shadow-md transition-all"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>تواصل عبر الواتساب</span>
            </a>

            <a
              href={`tel:${companyInfo.phone}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bronze-gradient text-olive-950 font-black text-sm shadow-bronze-glow hover:brightness-105 transition-all"
            >
              <Phone className="w-4 h-4 text-olive-950" />
              <LtrPhone value={companyInfo.phoneDisplay} />
            </a>
          </div>
        </div>
      </section>

      {/* 4. EXECUTION METHODOLOGY & GUARANTEE BAND (#process) */}
      <section id="process" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-olive-950 text-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-bronze-500/25 space-y-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-arch-grid opacity-30 pointer-events-none" />

          <div className="text-center max-w-2xl mx-auto space-y-2 relative z-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-bronze-500/20 text-bronze-300 text-xs font-bold">
              <Award className="w-3.5 h-3.5" />
              <span>معايير التنفيذ والالتزام الهندسي</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-white">
              منهجية العمل والضمان لدى مؤسسة لمسة إتقان
            </h2>
            <p className="text-xs sm:text-sm text-olive-300">
              خطوات مدروسة من أول اتصال وحتى استلام المشروع بضمان رسمي موثق
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
            <div className="bg-olive-900/80 border border-olive-800 p-6 rounded-2xl space-y-3 hover:border-bronze-500/40 transition-colors">
              <div className="flex items-center justify-between">
                <span className="w-9 h-9 rounded-xl bronze-gradient text-olive-950 font-black text-xs flex items-center justify-center shadow-md">
                  01
                </span>
                <span className="text-[11px] font-bold text-bronze-300">مرحلة أولى</span>
              </div>
              <h3 className="font-display text-base font-bold text-white">
                المعاينة الميدانية ورفع المقاسات
              </h3>
              <p className="text-xs text-olive-300 leading-relaxed">
                زيارة مجانية للموقع لتحديد المتطلبات بدقة، فحص الأسطح والجدران، واقتراح أنسب المواد الهندسية.
              </p>
            </div>

            <div className="bg-olive-900/80 border border-olive-800 p-6 rounded-2xl space-y-3 hover:border-bronze-500/40 transition-colors">
              <div className="flex items-center justify-between">
                <span className="w-9 h-9 rounded-xl bronze-gradient text-olive-950 font-black text-xs flex items-center justify-center shadow-md">
                  02
                </span>
                <span className="text-[11px] font-bold text-bronze-300">مرحلة ثانية</span>
              </div>
              <h3 className="font-display text-base font-bold text-white">
                دراسة المخطط وعرض السعر
              </h3>
              <p className="text-xs text-olive-300 leading-relaxed">
                تزويد العميل بجدول كميات شفاف يوضح نوع الخامات، السماكات، والمدة الزمنية لإنجاز المشروع.
              </p>
            </div>

            <div className="bg-olive-900/80 border border-olive-800 p-6 rounded-2xl space-y-3 hover:border-bronze-500/40 transition-colors">
              <div className="flex items-center justify-between">
                <span className="w-9 h-9 rounded-xl bronze-gradient text-olive-950 font-black text-xs flex items-center justify-center shadow-md">
                  03
                </span>
                <span className="text-[11px] font-bold text-bronze-300">مرحلة ثالثة</span>
              </div>
              <h3 className="font-display text-base font-bold text-white">
                التنفيذ الاحترافي والإشراف الميداني
              </h3>
              <p className="text-xs text-olive-300 leading-relaxed">
                طواقم فنية متخصصة ومعدات حديثة بإشراف يومي لضمان خلو الأعمال من أي عيوب أو تأخير.
              </p>
            </div>

            <div className="bg-olive-900/80 border border-olive-800 p-6 rounded-2xl space-y-3 hover:border-bronze-500/40 transition-colors">
              <div className="flex items-center justify-between">
                <span className="w-9 h-9 rounded-xl bronze-gradient text-olive-950 font-black text-xs flex items-center justify-center shadow-md">
                  04
                </span>
                <span className="text-[11px] font-bold text-emerald-400">تسليم نهائي</span>
              </div>
              <h3 className="font-display text-base font-bold text-white">
                التسليم النهائي وشهادة الضمان
              </h3>
              <p className="text-xs text-olive-300 leading-relaxed">
                استلام العميل للمشروع جاهزاً، مع تقديم عقد رسمي وضمان شامل على المواد والتنفيذ.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. EDITORIAL ABOUT SECTION (#about) */}
      <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-stonebg-200 shadow-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-bold text-olive-900 bg-stonebg-100 px-3 py-1 rounded-full border border-stonebg-200">
                من نحن ورؤيتنا
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-black text-olive-950">
                خبرة عملية وتنفيذ هندسي راقٍ في الرياض
              </h2>
              <p className="text-sm text-olive-800/85 leading-relaxed">
                مؤسسة لمسة إتقان للمقاولات العامة والتشطيبات — متخصصة في تنفيذ أعمال الدهانات، العوازل، الديكورات، الترميم، بناء المجالس، والسواتر والمظلات. نعتمد على كوادر فنية مدربة وخامات معتمدة تضمن الجودة والمتانة.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs font-bold text-olive-950">
                <div className="bg-stonebg-50 p-3.5 rounded-2xl border border-stonebg-200 flex items-center gap-2">
                  <span className="text-base">📍</span>
                  <span>التنفيذ في كافة أحياء الرياض</span>
                </div>
                <div className="bg-stonebg-50 p-3.5 rounded-2xl border border-stonebg-200 flex items-center gap-2">
                  <span className="text-base">📑</span>
                  <span>عقود رسمية وضمان موثق</span>
                </div>
                <div className="bg-stonebg-50 p-3.5 rounded-2xl border border-stonebg-200 flex items-center gap-2">
                  <span className="text-base">⚡</span>
                  <span>سرعة تسليم وجداول دقيقة</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-olive-950 text-white p-6 sm:p-8 rounded-2xl border border-bronze-500/30 space-y-4 shadow-luxury">
              <h3 className="font-display text-base font-bold text-bronze-300">
                معلومات التواصل المباشر
              </h3>
              <p className="text-xs text-olive-300">
                لحجز موعد معاينة أو طلب استشارة فنية لمشروعك:
              </p>
              <div className="space-y-2.5 text-sm">
                <div className="p-3 bg-olive-900 rounded-xl flex items-center justify-between">
                  <span className="text-xs text-olive-400">الهاتف والواتساب:</span>
                  <LtrPhone
                    value={companyInfo.phoneDisplay}
                    className="text-bronze-300 font-bold"
                  />
                </div>
                <div className="p-3 bg-olive-900 rounded-xl flex items-center justify-between">
                  <span className="text-xs text-olive-400">ساعات العمل:</span>
                  <span className="text-xs text-white">طوال أيام الأسبوع 24/7</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. INSTANT QUOTE / BOOKING SECTION (#quote-section) */}
      <section id="quote-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-bold text-bronze-700 bg-bronze-50 px-3 py-1 rounded-full border border-bronze-200">
              معاينة وتسعير فوري
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-olive-950">
              جاهزون لبدء مشروعك وتسليمه بالوقت المحدد
            </h2>
            <p className="text-sm text-olive-700/85 leading-relaxed">
              املأ البيانات وسيصلك عرض سعر فوري أو يمكنك التواصل مباشرة مع المشرف الميداني لتحديد موعد المعاينة ورفع المقاسات.
            </p>

            <div className="p-5 rounded-2xl bg-white border border-stonebg-200 shadow-sm space-y-3">
              <div className="text-xs font-bold text-olive-900">اتصال مباشر بالمشرف:</div>
              <a
                href={`tel:${companyInfo.phone}`}
                className="flex items-center justify-between p-3.5 rounded-xl bg-olive-950 text-white font-bold hover:bg-olive-900 transition-colors border border-bronze-500/30"
              >
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-bronze-400" />
                  <span className="text-xs text-olive-300">اتصال الآن</span>
                </div>
                <LtrPhone value={companyInfo.phoneDisplay} className="text-bronze-300" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <QuoteForm />
          </div>
        </div>
      </section>
    </div>
  );
}
