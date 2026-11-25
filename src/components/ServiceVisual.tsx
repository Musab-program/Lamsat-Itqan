'use client';

import React, { useState } from 'react';
import {
  Paintbrush,
  Droplets,
  Sparkles,
  Hammer,
  Home,
  Umbrella,
  ShieldCheck,
  Camera,
} from 'lucide-react';

interface ServiceVisualProps {
  slug: string;
  title: string;
  imageUrl?: string;
  altText?: string;
  className?: string;
  showBadge?: boolean;
}

export default function ServiceVisual({
  slug,
  title,
  imageUrl,
  altText,
  className = 'h-56 sm:h-64',
  showBadge = true,
}: ServiceVisualProps) {
  const [imageError, setImageError] = useState(false);

  const serviceGraphics: Record<
    string,
    {
      bgGradient: string;
      icon: React.ReactNode;
      subtitle: string;
      badge: string;
    }
  > = {
    'paints-coatings': {
      bgGradient: 'from-olive-950 via-olive-900 to-stone-900',
      icon: <Paintbrush className="w-16 h-16 text-bronze-400" />,
      subtitle: 'دهانات جوتن والجزيرة وبروفايل وجرافيت عالي المتانة',
      badge: 'دهانات',
    },
    'insulation-waterproofing': {
      bgGradient: 'from-olive-950 via-emerald-950 to-slate-900',
      icon: <Droplets className="w-16 h-16 text-bronze-400" />,
      subtitle: 'عزل فوم بولي يوريثان وعزل مائي معتمد للأسطح والخزانات',
      badge: 'عوازل',
    },
    'decorations-interiors': {
      bgGradient: 'from-stone-900 via-olive-950 to-olive-900',
      icon: <Sparkles className="w-16 h-16 text-bronze-400" />,
      subtitle: 'جبس بورد، بديل الخشب والرخام، فوم، وإنارة مخفية',
      badge: 'ديكورات',
    },
    'renovation-restoration': {
      bgGradient: 'from-olive-900 via-olive-950 to-stone-900',
      icon: <Hammer className="w-16 h-16 text-bronze-400" />,
      subtitle: 'ترميم شامل للفلل والمنازل ومعالجة التصدعات والواجهات',
      badge: 'ترميم',
    },
    'majlis-construction': {
      bgGradient: 'from-olive-950 via-stone-900 to-olive-900',
      icon: <Home className="w-16 h-16 text-bronze-400" />,
      subtitle: 'بناء مجالس خارجية وديوانيات تسليم مفتاح',
      badge: 'بناء مجالس',
    },
    'shades-screens': {
      bgGradient: 'from-stone-900 via-olive-950 to-emerald-950',
      icon: <Umbrella className="w-16 h-16 text-bronze-400" />,
      subtitle: 'سواتر ومظلات سيارات وحدائق بأقمشة ألمانية وكورية',
      badge: 'سواتر ومظلات',
    },
  };

  const current = serviceGraphics[slug] || {
    bgGradient: 'from-olive-900 to-olive-950',
    icon: <ShieldCheck className="w-16 h-16 text-bronze-400" />,
    subtitle: 'أعلى معايير الجودة والضمان في الرياض',
    badge: 'خدمة معتمدة',
  };

  const hasValidImage = Boolean(imageUrl && !imageError);

  if (hasValidImage && imageUrl) {
    return (
      <div
        className={`relative w-full ${className} rounded-2xl overflow-hidden group bg-olive-950 shadow-inner select-none flex items-center justify-center`}
      >
        {/* Ambient Blurred Backdrop for any aspect ratio */}
        <img
          src={imageUrl}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover object-center scale-110 blur-xl opacity-55 brightness-50 pointer-events-none"
        />

        {/* Crisp Full Uncropped Image */}
        <img
          src={imageUrl}
          alt={altText || `${title} - مؤسسة لمسة إتقان للمقاولات العامة`}
          onError={() => setImageError(true)}
          loading="lazy"
          className="absolute inset-0 z-[1] w-full h-full object-contain object-center group-hover:scale-[1.03] transition-transform duration-700 ease-out drop-shadow-lg"
        />

        <div className="absolute inset-0 z-[2] bg-gradient-to-t from-olive-950/70 via-transparent to-olive-950/20 pointer-events-none" />

        {showBadge && (
          <div className="absolute top-2.5 right-2.5 z-10">
            <span className="px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[10px] sm:text-[11px] font-bold bg-olive-950/85 backdrop-blur-md text-bronze-300 border border-bronze-500/40 shadow-md flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-bronze-400 animate-pulse" />
              <span>{current.badge}</span>
            </span>
          </div>
        )}

        <div className="hidden sm:flex absolute bottom-3 right-3 left-3 z-10 items-center justify-between text-white">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold bg-olive-950/75 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10">
            <Camera className="w-3.5 h-3.5 text-bronze-400" />
            <span>نماذج تنفيذ مؤسسة لمسة إتقان</span>
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full ${className} rounded-2xl overflow-hidden group bg-gradient-to-br ${current.bgGradient} flex items-center justify-center p-6 text-white shadow-inner`}
    >
      <div className="absolute inset-0 opacity-20 bg-arch-grid pointer-events-none" />
      <div className="absolute w-44 h-44 rounded-full bg-bronze-500/15 blur-2xl group-hover:bg-bronze-500/25 transition-all duration-500 pointer-events-none" />

      <div className="relative z-10 text-center flex flex-col items-center justify-center space-y-3 p-4">
        <div className="w-20 h-20 rounded-2xl bg-white/10 backdrop-blur-md border border-bronze-500/30 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-2 transition-transform duration-300">
          {current.icon}
        </div>
        <div>
          <h4 className="font-display text-xl font-bold tracking-tight text-white group-hover:text-bronze-300 transition-colors">
            {title}
          </h4>
          <p className="text-xs text-olive-200 mt-1 max-w-xs font-medium">
            {current.subtitle}
          </p>
        </div>
      </div>

      {showBadge && (
        <div className="absolute top-3 right-3 z-10">
          <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-olive-950/85 backdrop-blur-md text-bronze-300 border border-bronze-500/35 shadow-sm flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-bronze-400 animate-pulse" />
            <span>{current.badge}</span>
          </span>
        </div>
      )}
    </div>
  );
}
