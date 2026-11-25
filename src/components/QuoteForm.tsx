'use client';

import React, { useState } from 'react';
import { Phone, Clock, ShieldCheck, CheckCircle2 } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import LtrPhone from '@/components/LtrPhone';
import { companyInfo } from '@/data/companyInfo';
import { servicesData } from '@/data/servicesData';
import { triggerConversionEvent } from '@/components/TrackingProvider';

interface QuoteFormProps {
  defaultServiceSlug?: string;
}

export default function QuoteForm({ defaultServiceSlug }: QuoteFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: defaultServiceSlug || 'paints-coatings',
    city: 'الرياض',
    approximateSize: '',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [currentWhatsappUrl, setCurrentWhatsappUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const selectedService =
      servicesData.find((s) => s.slug === formData.service)?.title || formData.service;

    triggerConversionEvent('form_submission', {
      service: selectedService,
      city: formData.city,
    });

    const message = encodeURIComponent(
      `السلام عليكم ورحمة الله وبركاته،\nأرغب في طلب تسعيرة واستشارة فنية:\n\n` +
        `👤 الاسم: ${formData.name || 'غير محدد'}\n` +
        `📱 رقم الجوال: ${formData.phone || 'غير محدد'}\n` +
        `🛠️ نوع الخدمة: ${selectedService}\n` +
        `📍 المدينة/الموقع: ${formData.city}\n` +
        `📐 المساحة/المقاس التقريبي: ${formData.approximateSize || 'غير محدد'}\n` +
        `📝 ملاحظات إضافية: ${formData.notes || 'لا يوجد'}\n\n` +
        `شكراً لكم (عبر موقع مؤسسة لمسة إتقان للمقاولات العامة)`
    );

    const whatsappUrl = `${companyInfo.whatsappUrl}?text=${message}`;
    setCurrentWhatsappUrl(whatsappUrl);
    setSubmitted(true);

    try {
      window.open(whatsappUrl, '_blank');
    } catch {
      window.location.href = whatsappUrl;
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-luxury border border-stonebg-200 relative overflow-hidden">
      <div className="absolute top-0 right-0 left-0 h-1.5 bg-gradient-to-r from-olive-950 via-bronze-500 to-olive-900" />

      <div className="mb-6 text-center sm:text-right">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-bronze-700 bg-bronze-50 px-3 py-1 rounded-full border border-bronze-200 mb-2">
          <Clock className="w-3.5 h-3.5 text-bronze-600" />
          <span>معاينة وتسعير سريع خلال 24 ساعة</span>
        </span>
        <h3 className="font-display text-xl sm:text-2xl font-black text-olive-950">
          طلب تسعيرة أو حجز معاينة ميدانية
        </h3>
        <p className="text-xs text-olive-700/80 mt-1">
          أدخل تفاصيل مشروعك ليتم تحويلك مباشرة إلى واتساب المشرف المختص بالتسعير.
        </p>
      </div>

      {submitted ? (
        <div className="text-center py-8 space-y-4 animate-in fade-in">
          <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h4 className="text-lg font-bold text-olive-950">تم تجهيز طلبك بنجاح!</h4>
          <p className="text-xs text-olive-700/80 max-w-sm mx-auto">
            تم فتح محادثة الواتساب مع فريق {companyInfo.fullName} لنوافيك بالتسعيرة وتحديد موعد المعاينة.
          </p>
          {currentWhatsappUrl && (
            <div>
              <a
                href={currentWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-all"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>فتح محادثة الواتساب مباشرة</span>
              </a>
            </div>
          )}
          <div>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="text-xs font-bold text-olive-900 underline hover:text-bronze-600 mt-2"
            >
              إرسال طلب آخر
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-olive-900 mb-1">
                الاسم الكريم *
              </label>
              <input
                type="text"
                required
                placeholder="مثال: خالد العتيبي"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stonebg-200 focus:ring-2 focus:ring-olive-900 focus:outline-none text-xs text-olive-950 bg-stonebg-50"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-olive-900 mb-1">
                رقم الجوال أو الواتساب *
              </label>
              <input
                type="tel"
                required
                dir="ltr"
                placeholder="05XXXXXXXX"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stonebg-200 focus:ring-2 focus:ring-olive-900 focus:outline-none text-xs text-olive-950 bg-stonebg-50 text-left dir-ltr"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-olive-900 mb-1">
                الخدمة المطلوبة *
              </label>
              <select
                value={formData.service}
                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stonebg-200 focus:ring-2 focus:ring-olive-900 focus:outline-none text-xs text-olive-950 bg-stonebg-50"
              >
                {servicesData.map((s) => (
                  <option key={s.id} value={s.slug}>
                    {s.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-olive-900 mb-1">
                الحي / موقع العمل بالرياض *
              </label>
              <input
                type="text"
                required
                placeholder="مثال: حي النرجس، الملقا، الياسمين، الشفا..."
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stonebg-200 focus:ring-2 focus:ring-olive-900 focus:outline-none text-xs text-olive-950 bg-stonebg-50"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-olive-900 mb-1">
              المساحة أو المواصفات التقريبية
            </label>
            <input
              type="text"
              placeholder="مثال: واجهة فيلا، سطح 300 م2، أو مجلس 6×9 م"
              value={formData.approximateSize}
              onChange={(e) => setFormData({ ...formData, approximateSize: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-stonebg-200 focus:ring-2 focus:ring-olive-900 focus:outline-none text-xs text-olive-950 bg-stonebg-50"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-olive-900 mb-1">
              ملاحظات إضافية
            </label>
            <textarea
              rows={2}
              placeholder="أي تفاصيل إضافية عن المشروع..."
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-stonebg-200 focus:ring-2 focus:ring-olive-900 focus:outline-none text-xs text-olive-950 bg-stonebg-50 resize-none"
            />
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center gap-2.5">
            <button
              type="submit"
              className="w-full sm:flex-1 py-3 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs shadow-md transition-all flex items-center justify-center gap-2"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>إرسال الطلب عبر الواتساب فوراً</span>
            </button>

            <a
              href={`tel:${companyInfo.phone}`}
              className="w-full sm:w-auto py-3 px-4 rounded-xl border border-olive-900 text-olive-950 hover:bg-olive-950 hover:text-white font-bold text-xs transition-all flex items-center justify-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5 text-bronze-600" />
              <span>اتصال:</span>
              <LtrPhone value={companyInfo.phoneDisplay} />
            </a>
          </div>

          <div className="pt-1 flex items-center justify-center gap-1 text-[11px] text-olive-600">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>نلتزم بأفضل الأسعار التنافسية والخامات المعتمدة</span>
          </div>
        </form>
      )}
    </div>
  );
}
