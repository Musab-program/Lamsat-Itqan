'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Phone,
  Menu,
  X,
  ChevronDown,
  ShieldCheck,
  Clock,
  MapPin,
  Paintbrush,
  Droplets,
  Sparkles,
  Hammer,
  Home,
  Umbrella,
  Images,
  ArrowLeft,
  ChevronLeft,
} from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import BrandLogo from '@/components/BrandLogo';
import LtrPhone from '@/components/LtrPhone';
import { companyInfo } from '@/data/companyInfo';
import { servicesData } from '@/data/servicesData';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const serviceIcons: Record<string, React.ReactNode> = {
    'paints-coatings': <Paintbrush className="w-4 h-4 text-bronze-400" />,
    'insulation-waterproofing': <Droplets className="w-4 h-4 text-bronze-400" />,
    'decorations-interiors': <Sparkles className="w-4 h-4 text-bronze-400" />,
    'renovation-restoration': <Hammer className="w-4 h-4 text-bronze-400" />,
    'majlis-construction': <Home className="w-4 h-4 text-bronze-400" />,
    'shades-screens': <Umbrella className="w-4 h-4 text-bronze-400" />,
  };

  return (
    <header className="sticky top-0 z-50 transition-all duration-300">
      {/* Top Utility Bar - Compact Single Line on Mobile */}
      <div className="bg-olive-950 text-olive-100 text-[11px] sm:text-xs py-1.5 sm:py-2 border-b border-bronze-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center gap-2">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-olive-200">
              <MapPin className="w-3.5 h-3.5 text-bronze-400 shrink-0" />
              <span className="truncate">التنفيذ في الرياض</span>
            </span>
            <span className="hidden md:flex items-center gap-1.5 text-olive-300">
              <Clock className="w-3.5 h-3.5 text-bronze-400 shrink-0" />
              <span>معاينة واستقبال الطلبات 24/7</span>
            </span>
          </div>

          <div className="flex items-center space-x-reverse space-x-2.5 sm:space-x-4 shrink-0">
            <a
              href={`tel:${companyInfo.phone}`}
              className="flex items-center gap-1 hover:text-bronze-300 transition-colors font-bold"
            >
              <Phone className="w-3.5 h-3.5 text-bronze-400 shrink-0" />
              <LtrPhone value={companyInfo.phoneDisplay} />
            </a>
            <span className="text-olive-700 hidden sm:inline">|</span>
            <a
              href={companyInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 bg-emerald-600/25 text-emerald-300 hover:bg-emerald-600/40 px-2 py-0.5 rounded border border-emerald-500/30 transition-colors"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span className="text-[11px] font-bold">واتساب</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Architectural Navigation */}
      <nav
        className={`transition-all duration-300 border-b ${
          isScrolled
            ? 'bg-olive-950/95 backdrop-blur-md shadow-luxury border-bronze-500/25 py-2'
            : 'bg-olive-950/90 backdrop-blur-sm border-olive-800/80 py-2.5 sm:py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group shrink-0">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl overflow-hidden shadow-md border border-bronze-500/35 group-hover:scale-105 transition-transform bg-olive-900 shrink-0">
              <BrandLogo className="w-full h-full" />
            </div>
            <div>
              <div className="font-display text-base sm:text-xl font-black text-white tracking-tight leading-tight">
                لمسة <span className="text-bronze-300">إتقان</span>
              </div>
              <p className="text-[10px] sm:text-xs text-olive-300 font-medium">
                للمقاولات العامة والتشطيبات
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-reverse space-x-1">
            <Link
              href="/"
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                pathname === '/'
                  ? 'text-bronze-300 bg-olive-900 font-bold border border-bronze-500/20'
                  : 'text-olive-100 hover:text-bronze-300 hover:bg-olive-900/70'
              }`}
            >
              الرئيسية
            </Link>

            <Link
              href="/#project-carousel"
              className="px-3 py-2 rounded-lg text-sm font-semibold text-olive-100 hover:text-bronze-300 hover:bg-olive-900/70 transition-colors flex items-center gap-1.5"
            >
              <Images className="w-4 h-4 text-bronze-400" />
              <span>معرض المشاريع</span>
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesDropdown(true)}
              onMouseLeave={() => setServicesDropdown(false)}
            >
              <button
                type="button"
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  pathname.startsWith('/services')
                    ? 'text-bronze-300 bg-olive-900 font-bold border border-bronze-500/20'
                    : 'text-olive-100 hover:text-bronze-300 hover:bg-olive-900/70'
                }`}
              >
                <span>خدماتنا</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    servicesDropdown ? 'rotate-180 text-bronze-400' : ''
                  }`}
                />
              </button>

              {servicesDropdown && (
                <div className="absolute top-full right-0 w-[480px] pt-2 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="bg-olive-950 rounded-2xl shadow-luxury-hover border border-bronze-500/25 p-3 overflow-hidden">
                    <div className="px-3 py-2 border-b border-olive-800 flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-bronze-300">
                        خدمات مؤسسة لمسة إتقان
                      </span>
                      <Link
                        href="/services"
                        onClick={() => setServicesDropdown(false)}
                        className="text-[11px] font-bold text-olive-300 hover:text-bronze-300"
                      >
                        عرض جميع الخدمات ←
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {servicesData.map((service) => (
                        <Link
                          key={service.id}
                          href={`/services/${service.slug}`}
                          onClick={() => setServicesDropdown(false)}
                          className="flex items-center gap-2.5 p-2.5 rounded-xl hover:bg-olive-900/90 border border-transparent hover:border-bronze-500/20 transition-all group"
                        >
                          <div className="p-2 rounded-lg bg-olive-900 border border-olive-800 group-hover:border-bronze-500/30 shrink-0">
                            {serviceIcons[service.slug] || (
                              <ShieldCheck className="w-4 h-4 text-bronze-400" />
                            )}
                          </div>
                          <div className="min-w-0">
                            <h4 className="text-xs font-bold text-white group-hover:text-bronze-300 transition-colors">
                              {service.title}
                            </h4>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/#process"
              className="px-3 py-2 rounded-lg text-sm font-semibold text-olive-100 hover:text-bronze-300 hover:bg-olive-900/70 transition-colors"
            >
              منهجية العمل
            </Link>

            <Link
              href="/#about"
              className="px-3 py-2 rounded-lg text-sm font-semibold text-olive-100 hover:text-bronze-300 hover:bg-olive-900/70 transition-colors"
            >
              من نحن
            </Link>

            <Link
              href="/contact"
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                pathname === '/contact'
                  ? 'text-bronze-300 bg-olive-900 font-bold border border-bronze-500/20'
                  : 'text-olive-100 hover:text-bronze-300 hover:bg-olive-900/70'
              }`}
            >
              تواصل معنا
            </Link>
          </div>

          {/* Primary Action */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={companyInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bronze-gradient hover:brightness-105 text-olive-950 text-xs font-black px-5 py-2.5 rounded-xl shadow-bronze-glow transition-all hover:scale-[1.02]"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>طلب تسعيرة فورية</span>
            </a>
          </div>

          {/* Mobile Menu Trigger & Fast Call */}
          <div className="lg:hidden flex items-center gap-2">
            <a
              href={`tel:${companyInfo.phone}`}
              className="p-2.5 rounded-xl bg-olive-900 border border-bronze-500/30 text-bronze-300 hover:bg-olive-800 transition-colors"
              title="اتصال سريع"
              aria-label="اتصال سريع"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-olive-900 text-white border border-olive-800 hover:border-bronze-500/40 focus:outline-none transition-colors"
              aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Redesigned Luxury Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex flex-col bg-olive-950/98 backdrop-blur-xl animate-in fade-in duration-200">
          {/* Top Bar inside Menu */}
          <div className="p-4 border-b border-olive-800/80 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl overflow-hidden border border-bronze-500/35 bg-olive-900 shrink-0">
                <BrandLogo className="w-full h-full" />
              </div>
              <div>
                <span className="font-display text-base font-black text-white">
                  لمسة <span className="text-bronze-300">إتقان</span>
                </span>
                <p className="text-[10px] text-olive-300">للمقاولات العامة والتشطيبات</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl bg-olive-900 text-olive-200 hover:text-white border border-olive-800 hover:border-bronze-500/40 transition-colors"
              aria-label="إغلاق القائمة"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {/* Main Navigation Links */}
            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/"
                className="p-3 rounded-xl bg-olive-900/80 hover:bg-olive-800 text-white font-bold text-xs border border-olive-800/80 hover:border-bronze-500/30 transition-all flex items-center justify-between"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span>الرئيسية</span>
                <ChevronLeft className="w-3.5 h-3.5 text-bronze-400" />
              </Link>

              <Link
                href="/#project-carousel"
                className="p-3 rounded-xl bg-olive-900/80 hover:bg-olive-800 text-white font-bold text-xs border border-olive-800/80 hover:border-bronze-500/30 transition-all flex items-center justify-between"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span>معرض المشاريع</span>
                <ChevronLeft className="w-3.5 h-3.5 text-bronze-400" />
              </Link>

              <Link
                href="/#process"
                className="p-3 rounded-xl bg-olive-900/80 hover:bg-olive-800 text-white font-bold text-xs border border-olive-800/80 hover:border-bronze-500/30 transition-all flex items-center justify-between"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span>منهجية العمل</span>
                <ChevronLeft className="w-3.5 h-3.5 text-bronze-400" />
              </Link>

              <Link
                href="/#about"
                className="p-3 rounded-xl bg-olive-900/80 hover:bg-olive-800 text-white font-bold text-xs border border-olive-800/80 hover:border-bronze-500/30 transition-all flex items-center justify-between"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span>من نحن</span>
                <ChevronLeft className="w-3.5 h-3.5 text-bronze-400" />
              </Link>
            </div>

            {/* 6 Services Grid (Clean Cards) */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-bold text-bronze-400 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>خدماتنا المتخصصة</span>
                </span>
                <Link
                  href="/services"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-[11px] font-semibold text-olive-300 hover:text-white"
                >
                  عرض الكل ←
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {servicesData.map((service) => (
                  <Link
                    key={service.id}
                    href={`/services/${service.slug}`}
                    className="p-3 rounded-xl bg-olive-900/60 hover:bg-olive-900 border border-olive-800/70 hover:border-bronze-500/40 transition-all flex items-center gap-2.5 group"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <div className="p-1.5 rounded-lg bg-olive-800/80 group-hover:bg-olive-700/80 shrink-0">
                      {serviceIcons[service.slug] || (
                        <ShieldCheck className="w-4 h-4 text-bronze-400" />
                      )}
                    </div>
                    <span className="text-xs font-bold text-white group-hover:text-bronze-300 transition-colors">
                      {service.title}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Contact Page Link */}
            <div>
              <Link
                href="/contact"
                className="w-full p-3.5 rounded-xl bg-olive-900 hover:bg-olive-800 text-bronze-300 font-bold text-xs border border-bronze-500/30 flex items-center justify-between transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-bronze-400" />
                  <span>طلب تسعيرة أو حجز موعد معاينة</span>
                </div>
                <ArrowLeft className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Bottom Fast Action Buttons */}
          <div className="p-4 border-t border-olive-800/80 bg-olive-950 space-y-2.5">
            <a
              href={companyInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl text-xs transition-colors shadow-md"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>محادثة واتساب فورية:</span>
              <LtrPhone value={companyInfo.whatsappDisplay} />
            </a>

            <a
              href={`tel:${companyInfo.phone}`}
              className="w-full flex items-center justify-center gap-2 bronze-gradient text-olive-950 font-black py-3.5 rounded-xl text-xs transition-all shadow-md"
            >
              <Phone className="w-4 h-4" />
              <span>اتصال هاتفي مباشر:</span>
              <LtrPhone value={companyInfo.phoneDisplay} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
