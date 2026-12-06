import React from 'react';
import type { Metadata } from 'next';
import {
  Phone,
  MapPin,
  Clock,
  ShieldCheck,
  CheckCircle2,
  HelpCircle,
} from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import LtrPhone from '@/components/LtrPhone';
import { companyInfo } from '@/data/companyInfo';
import QuoteForm from '@/components/QuoteForm';

export const metadata: Metadata = {
  title: 'تواصل معنا واطلب تسعيرة فورية بالدمام',
  description:
    'تواصل مع لمسة إتقان للمقاولات العامة بالدمام. اتصال مباشر وواتساب 0559540170 واستشارات هندسية ومعاينات ميدانية مجانية في كافة أحياء الدمام.',
  alternates: {
    canonical: '/contact/',
  },
  openGraph: {
    title: 'تواصل معنا واطلب تسعيرة فورية | لمسة إتقان بالدمام',
    description:
      'اتصال مباشر وواتساب 0559540170 لمعاينة الموقع وتسعير أعمال الدهانات، العوازل، الديكورات، الترميم، بناء المجالس، والسواتر والمظلات في الدمام.',
    url: '/contact/',
    images: [{ url: '/icon.png', width: 512, height: 512, alt: 'تواصل مع لمسة إتقان' }],
  },
};

export default function ContactPage() {
  const dammamDistricts = [
    'شمال الدمام (الشاطئ الغربي، الشاطئ الشرقي، الحمراء، المزروعية)',
    'شرق الدمام (الزهور، الخالدية، المريكبات، الفنار، النورس)',
    'وسط الدمام (العدامة، البادية، الطبيشي، العزيزية، الواحة)',
    'غرب الدمام (الفيصلية، أحد، طيبة، المنار، الندى، بدر)',
    'جنوب الدمام (الشعلة، الفاخرية، ضاحية الملك فهد، الأمانة)',
    'جميع أحياء وضواحي مدينة الدمام والمناطق المجاورة بالشرقية',
  ];

  const faqs = [
    {
      q: 'هل توفر لمسة إتقان معاينة ميدانية مجانية لرفع المقاسات؟',
      a: 'نعم، نوفر زيارة ومعاينة ميدانية مجانية لموقع العمل في كافة أحياء الدمام، لرفع المساحات بدقة وتقديم استشارة فنية وعرض سعر تفصيلي قبل البدء.',
    },
    {
      q: 'ما هي معايير الجودة والضمانات التي تقدمونها؟',
      a: 'نحرص على استخدام المواد الأصلية المعتمدة (دهانات جوتن والجزيرة، عوازل بولي يوريثان عالية الكثافة، ساندوتش بانل وأقمشة PVC ألمانية وكورية)، ونقدم عقداً رسمياً وضماناً موثقاً على التنفيذ والمواد.',
    },
    {
      q: 'كم تستغرق مشاريع الترميم وبناء المجالس والتشطيب؟',
      a: 'تعتمد المدة على حجم المشروع ومساحته، ونلتزم بجدول زمني محدد في العقد مع إشراف هندسي يومي يضمن سرعة الإنجاز دون المساس بأعلى معايير الجودة.',
    },
    {
      q: 'هل أسعاركم تشمل المواد أم عمالة وتنفيذ فقط؟',
      a: 'نوفر خياري التنفيذ: تسليم مفتاح شامل توريد المواد والعمالة بأفضل الأسعار التنافسية، أو تنفيذ ومصنعيات فقط في حال رغب العميل بتوفير المواد بنفسه.',
    },
  ];

  return (
    <div className="space-y-16 lg:space-y-24 pb-20">
      {/* Top Banner */}
      <section className="olive-hero-bg text-white pt-8 pb-14 border-b border-bronze-500/20 relative overflow-hidden">
        <div className="absolute inset-0 bg-arch-grid pointer-events-none opacity-40" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 max-w-3xl relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-bronze-500/20 text-bronze-300 border border-bronze-500/30 text-xs font-bold">
            <ShieldCheck className="w-4 h-4 text-bronze-400" />
            <span>خدمة العملاء والاستشارات الميدانية</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-black text-white tracking-tight">
            تواصل معنا مباشرة
          </h1>

          <p className="text-olive-200 text-sm sm:text-base leading-relaxed font-medium">
            فريق لمسة إتقان متواجد على مدار الساعة للرد على استفساراتكم وتقديم عروض الأسعار والمعاينات الميدانية لكافة مشاريع الدهانات، العوازل، الديكورات، الترميم، بناء المجالس، والسواتر والمظلات.
          </p>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details & Region coverage */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-4">
              <a
                href={`tel:${companyInfo.phone}`}
                className="flex items-center gap-4 p-5 rounded-2xl bg-white border border-stonebg-200 shadow-luxury hover:border-bronze-400 hover:shadow-luxury-hover transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-olive-950 text-bronze-400 flex items-center justify-center group-hover:scale-110 transition-transform shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs text-olive-600 block font-medium">اتصال هاتفي مباشر</span>
                  <LtrPhone
                    value={companyInfo.phoneDisplay}
                    className="text-lg font-bold text-olive-950 group-hover:text-bronze-700 transition-colors"
                  />
                </div>
              </a>

              <a
                href={companyInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 rounded-2xl bg-white border border-stonebg-200 shadow-luxury hover:border-emerald-500/50 hover:shadow-luxury-hover transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center group-hover:scale-110 transition-transform shrink-0">
                  <WhatsAppIcon className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs text-emerald-700 block font-bold">محادثة واتساب سريعة</span>
                  <LtrPhone
                    value={companyInfo.whatsappDisplay}
                    className="text-lg font-bold text-olive-950 group-hover:text-emerald-600 transition-colors"
                  />
                </div>
              </a>

              <div className="flex items-center gap-4 p-5 rounded-2xl bg-white border border-stonebg-200 shadow-luxury">
                <div className="w-12 h-12 rounded-xl bg-stonebg-100 text-olive-900 flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs text-olive-600 block font-medium">ساعات وأوقات العمل</span>
                  <span className="text-sm font-bold text-olive-950 block">
                    السبت - الخميس (7 ص - 10 م) | استقبال الطلبات 24/7
                  </span>
                </div>
              </div>
            </div>

            {/* Geographical coverage box */}
            <div className="p-6 rounded-3xl bg-olive-950 text-white space-y-4 border border-bronze-500/25">
              <div className="flex items-center justify-between border-b border-olive-800 pb-3">
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-bronze-400" />
                  <h3 className="font-display text-base font-bold text-white">نطاق التغطية والتنفيذ الميداني</h3>
                </div>
                <span className="text-xs bg-bronze-500/20 text-bronze-300 px-2 py-0.5 rounded-full font-bold">
                  الدمام وضواحيها
                </span>
              </div>

              <p className="text-xs text-olive-200 leading-relaxed">
                طواقم عمل ميدانية متخصصة لتنفيذ وتسليم المشاريع في كافة أحياء مدينة الدمام:
              </p>

              <div className="grid grid-cols-1 gap-2 text-xs text-olive-200 pt-1">
                {dammamDistricts.map((district, rIdx) => (
                  <div key={rIdx} className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{district}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Quote / Contact Form */}
          <div className="lg:col-span-7">
            <QuoteForm />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-stonebg-200 shadow-luxury space-y-8">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-olive-950 bg-stonebg-100 px-3 py-1 rounded-full border border-stonebg-200">
              <HelpCircle className="w-4 h-4 text-bronze-600" />
              <span>الأسئلة الشائعة والمعلومات الفنية</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-olive-950">
              كل ما تحتاج معرفته قبل بدء المشروع
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {faqs.map((faq, fIdx) => (
              <div key={fIdx} className="bg-stonebg-50 p-6 rounded-2xl border border-stonebg-200 space-y-2">
                <h4 className="font-display text-base font-bold text-olive-950">
                  {faq.q}
                </h4>
                <p className="text-xs sm:text-sm text-olive-800 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
