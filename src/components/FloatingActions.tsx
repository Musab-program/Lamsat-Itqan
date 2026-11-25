'use client';

import React, { useState, useEffect } from 'react';
import { Phone, ChevronUp } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import LtrPhone from '@/components/LtrPhone';
import { companyInfo } from '@/data/companyInfo';

export default function FloatingActions() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col items-center gap-3">
      {/* Scroll to Top */}
      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          className="w-11 h-11 rounded-full bg-olive-950/95 text-white flex items-center justify-center shadow-lg hover:bg-bronze-500 hover:text-olive-950 transition-all duration-300 hover:scale-110 border border-bronze-500/30"
          aria-label="الرجوع للأعلى"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}

      {/* Direct Phone Call */}
      <a
        href={`tel:${companyInfo.phone}`}
        className="w-12 h-12 rounded-full bg-olive-950 text-white flex items-center justify-center shadow-luxury hover:bg-olive-900 transition-all duration-300 hover:scale-110 border-2 border-bronze-400/70 group relative"
        aria-label="اتصال هاتفي"
        title="اتصل بنا الآن"
      >
        <Phone className="w-5 h-5 text-bronze-300 group-hover:rotate-12 transition-transform" />
        <span className="absolute left-full ml-3 px-3 py-1.5 bg-olive-950 text-white border border-bronze-500/30 text-xs font-bold rounded-lg shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none hidden sm:flex items-center gap-1.5">
          <span>اتصل بنا:</span>
          <LtrPhone value={companyInfo.phoneDisplay} className="text-bronze-300" />
        </span>
      </a>

      {/* WhatsApp Floating Button */}
      <a
        href={companyInfo.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center shadow-xl hover:scale-110 transition-all duration-300 border-2 border-white relative group"
        aria-label="محادثة واتساب"
        title="تواصل معنا عبر واتساب"
      >
        <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-30" />
        <WhatsAppIcon className="w-7 h-7 relative z-10" />
        <span className="absolute left-full ml-3 px-3 py-1.5 bg-emerald-800 text-white text-xs font-bold rounded-lg shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none hidden sm:flex items-center gap-1.5">
          <span>راسلنا واتساب:</span>
          <LtrPhone value={companyInfo.whatsappDisplay} />
        </span>
      </a>
    </div>
  );
}
