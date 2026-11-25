import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Home, ArrowLeft, ShieldAlert } from 'lucide-react';

export const metadata: Metadata = {
  title: 'الصفحة غير موجودة | 404',
};

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-16">
      <div className="bg-white rounded-3xl p-8 sm:p-12 max-w-lg w-full text-center space-y-6 shadow-luxury border border-stonebg-200">
        <div className="w-16 h-16 rounded-2xl bg-bronze-50 text-bronze-600 mx-auto flex items-center justify-center border border-bronze-200">
          <ShieldAlert className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="font-display text-4xl font-black text-olive-950 block">404</span>
          <h1 className="font-display text-xl font-bold text-olive-950">الصفحة المطلوبة غير موجودة</h1>
          <p className="text-xs text-olive-700/80 leading-relaxed">
            عذراً، الرابط الذي حاولت الوصول إليه غير متوفر أو تم نقله. يمكنك العودة للصفحة الرئيسية أو استعراض خدماتنا.
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-olive-950 hover:bg-olive-900 text-white font-bold text-xs shadow-md transition-all border border-bronze-500/30"
          >
            <Home className="w-4 h-4 text-bronze-300" />
            <span>الرئيسية</span>
          </Link>

          <Link
            href="/services"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-stonebg-100 hover:bg-stonebg-200 text-olive-900 font-bold text-xs transition-all border border-stonebg-200"
          >
            <span>خدماتنا</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
