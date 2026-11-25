import React from 'react';
import Link from 'next/link';
import {
  Phone,
  MapPin,
  Clock,
  Award,
  CheckCircle2,
  ArrowUpLeft,
  ExternalLink,
  Code2,
  Sparkles,
} from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import BrandLogo from '@/components/BrandLogo';
import LtrPhone from '@/components/LtrPhone';
import { companyInfo } from '@/data/companyInfo';
import { servicesData } from '@/data/servicesData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-olive-950 text-white pt-12 pb-8 border-t border-bronze-500/25 relative overflow-hidden">
      {/* Subtle Ambient Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-bronze-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-olive-800/25 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Quick Consultation Strip */}
        <div className="mb-12 rounded-2xl bg-olive-900/90 border border-bronze-500/30 p-5 sm:p-6 flex flex-col lg:flex-row items-center justify-between gap-4 shadow-luxury">
          <div className="space-y-1 text-center lg:text-right">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-bronze-300">
              <Sparkles className="w-3.5 h-3.5 text-bronze-400" />
              <span>استشارة هندسية ومعاينة موقع مجانية</span>
            </div>
            <h3 className="font-display text-lg sm:text-xl font-black text-white">
              هل تخطط لترميم أو تشطيب أو بناء مجلس جديد؟
            </h3>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
            <a
              href={companyInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black transition-all"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>محادثة واتساب فورية</span>
            </a>

            <a
              href={`tel:${companyInfo.phone}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bronze-gradient text-olive-950 text-xs font-black transition-all"
            >
              <Phone className="w-4 h-4" />
              <LtrPhone value={companyInfo.phoneDisplay} />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-olive-800/80">
          {/* Col 1: About Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl overflow-hidden border border-bronze-500/40 bg-olive-900 shadow-inner">
                <BrandLogo className="w-full h-full" />
              </div>
              <div>
                <span className="font-display text-xl font-black text-white tracking-tight">
                  مؤسسة <span className="text-bronze-300">لمسة إتقان</span>
                </span>
                <p className="text-xs text-olive-300 font-medium">
                  للمقاولات العامة والتشطيبات
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-olive-200/90 leading-relaxed">
              متخصصة في تنفيذ أعمال الدهانات، العوازل، الديكورات، الترميم، بناء المجالس، والسواتر والمظلات بأعلى جودة في الرياض.
            </p>

            <div className="pt-1">
              <Link
                href="/#process"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-olive-900 border border-bronze-500/30 text-xs text-bronze-300 hover:bg-olive-800 transition-colors"
              >
                <Award className="w-4 h-4 text-bronze-400" />
                <span>عقود رسمية وضمان شامل على التنفيذ</span>
              </Link>
            </div>
          </div>

          {/* Col 2: All 6 Services */}
          <div>
            <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-bronze-400" />
              <span>خدماتنا المتخصصة</span>
            </h3>
            <ul className="space-y-2.5">
              {servicesData.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-sm text-olive-200 hover:text-bronze-300 transition-colors flex items-center justify-between group"
                  >
                    <span className="group-hover:translate-x-[-4px] transition-transform">
                      {service.title}
                    </span>
                    <ArrowUpLeft className="w-3.5 h-3.5 text-olive-600 group-hover:text-bronze-400 transition-colors" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Quick Links & Commitments */}
          <div>
            <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-bronze-400" />
              <span>روابط ومعايير الجودة</span>
            </h3>
            <ul className="space-y-2.5 text-sm text-olive-200">
              <li>
                <Link href="/#project-carousel" className="hover:text-bronze-300 transition-colors block">
                  معرض الصور الشامل
                </Link>
              </li>
              <li>
                <Link href="/#about" className="hover:text-bronze-300 transition-colors block">
                  عن مؤسسة لمسة إتقان
                </Link>
              </li>
              <li>
                <Link href="/#process" className="hover:text-bronze-300 transition-colors flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>منهجية التنفيذ والضمان</span>
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-bronze-300 transition-colors block">
                  كافة خدمات المقاولات
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-bronze-300 transition-colors block font-bold text-bronze-300">
                  طلب تسعيرة أو معاينة موقع
                </Link>
              </li>
            </ul>

            <div className="mt-5 p-3.5 rounded-xl bg-olive-900/70 border border-olive-800 text-xs text-olive-300 space-y-1">
              <p className="font-bold text-bronze-300">التزاماتنا الميدانية:</p>
              <p>• خامات أصلية ومعتمدة 100%</p>
              <p>• إشراف فني يومي ومواعيد دقيقة</p>
              <p>• ضمان موثق بعد التسليم</p>
            </div>
          </div>

          {/* Col 4: Direct Contact */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-bronze-400" />
              <span>بيانات التواصل المباشر</span>
            </h3>

            <div className="space-y-3">
              <a
                href={`tel:${companyInfo.phone}`}
                className="flex items-center gap-3 p-3 rounded-xl bg-olive-900/90 hover:bg-olive-800 border border-olive-800 hover:border-bronze-500/40 transition-all group"
              >
                <div className="w-9 h-9 rounded-lg bg-olive-800 flex items-center justify-center text-bronze-400 group-hover:scale-110 transition-transform shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs text-olive-300 block">اتصال هاتفي مباشر</span>
                  <LtrPhone
                    value={companyInfo.phoneDisplay}
                    className="text-sm font-bold text-white group-hover:text-bronze-300 transition-colors"
                  />
                </div>
              </a>

              <a
                href={companyInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-xl bg-emerald-950/50 hover:bg-emerald-900/50 border border-emerald-800/60 hover:border-emerald-500/60 transition-all group"
              >
                <div className="w-9 h-9 rounded-lg bg-emerald-900/60 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform shrink-0">
                  <WhatsAppIcon className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs text-emerald-300 block">واتساب مدار الساعة</span>
                  <LtrPhone
                    value={companyInfo.whatsappDisplay}
                    className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors"
                  />
                </div>
              </a>
            </div>

            <div className="text-xs text-olive-300 space-y-2 pt-1">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-bronze-400 shrink-0 mt-0.5" />
                <span>{companyInfo.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-bronze-400 shrink-0" />
                <span>استجابة فورية لكافة الاستفسارات</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & MULTI CREATIVES Agency Credit */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-olive-300">
          <div className="text-center md:text-right">
            <p>
              جميع الحقوق محفوظة © {currentYear}{' '}
              <span className="text-white font-bold">{companyInfo.fullName}</span>.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex flex-wrap items-center justify-center gap-2 bg-olive-900/90 border border-olive-800 px-4 py-2 rounded-full hover:border-bronze-500/40 transition-colors">
              <Code2 className="w-3.5 h-3.5 text-bronze-400 shrink-0" />
              <span dir="ltr" className="dir-ltr text-olive-100 font-semibold inline-flex items-center gap-1">
                <span>Designed &amp; Developed by</span>
                <a
                  href={companyInfo.developer.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-no-track="true"
                  className="text-bronze-300 hover:text-bronze-200 underline underline-offset-4 font-bold transition-colors"
                  title="زيارة موقع MULTI CREATIVES"
                >
                  {companyInfo.developer.name}
                </a>
              </span>
              <span className="text-olive-700">|</span>
              <a
                href={companyInfo.developer.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-no-track="true"
                className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-bold transition-colors"
                title="تواصل مع شركة التصميم MULTI CREATIVES"
              >
                <LtrPhone value={companyInfo.developer.phoneDisplay} />
                <ExternalLink className="w-3 h-3 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
