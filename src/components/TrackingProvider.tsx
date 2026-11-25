'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import {
  TrackingConfig,
  defaultTrackingConfig,
  normalizeTrackingConfig,
  cleanConversionLabel,
} from '@/config/tracking';

declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
    fbq?: (...args: any[]) => void;
    ttq?: any;
    __ACTIVE_TRACKING_CONFIG__?: TrackingConfig;
  }
}

export const TRACKING_STORAGE_KEY = 'itqan_tracking_settings';
export const ATTRIBUTION_STORAGE_KEY = 'itqan_attribution';

const ATTRIBUTION_PARAMS = [
  'gclid',
  'gbraid',
  'wbraid',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
];

// In-memory cache for event deduplication
const eventDeduplicationCache: Record<string, number> = {};
const DEDUPLICATION_INTERVAL_MS = 2500;

function getStoredAttribution(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function getActiveTrackingConfig(): TrackingConfig {
  let config: Partial<TrackingConfig> =
    (typeof window !== 'undefined' && window.__ACTIVE_TRACKING_CONFIG__) ||
    defaultTrackingConfig;

  if (typeof window !== 'undefined') {
    const localSaved = localStorage.getItem(TRACKING_STORAGE_KEY);
    if (localSaved) {
      try {
        config = { ...config, ...JSON.parse(localSaved) };
      } catch {
        // Ignore JSON error
      }
    }
  }
  return normalizeTrackingConfig(config);
}

export interface ConversionTriggerResult {
  sent: boolean;
  targets: string[];
  reason?: string;
}

export function triggerConversionEvent(
  eventName: 'whatsapp_click' | 'phone_call' | 'form_submission',
  details?: Record<string, any>
): ConversionTriggerResult {
  if (typeof window === 'undefined') {
    return { sent: false, targets: [], reason: 'SSR environment' };
  }

  const isTestMode = Boolean(details?.test_mode);

  // Deduplication check: prevent duplicate triggers within 2.5 seconds
  const now = Date.now();
  const eventKey = `${eventName}_${JSON.stringify(details || {})}`;
  const lastFired = eventDeduplicationCache[eventKey] || 0;

  if (!isTestMode && now - lastFired < DEDUPLICATION_INTERVAL_MS) {
    return { sent: false, targets: [], reason: 'Deduplicated within 2.5s' };
  }
  eventDeduplicationCache[eventKey] = now;

  const config = getActiveTrackingConfig();
  if (!config.enabled) {
    return { sent: false, targets: [], reason: 'نظام التتبع متوقف حالياً' };
  }

  // Respect per-action tracking toggles (unless triggered from Admin test button)
  if (!isTestMode) {
    if (eventName === 'whatsapp_click' && !config.trackWhatsApp) {
      return { sent: false, targets: [], reason: 'تتبع الواتساب غير مفعل' };
    }
    if (eventName === 'phone_call' && !config.trackCalls) {
      return { sent: false, targets: [], reason: 'تتبع المكالمات غير مفعل' };
    }
    if (eventName === 'form_submission' && !config.trackForms) {
      return { sent: false, targets: [], reason: 'تتبع النماذج غير مفعل' };
    }
  }

  const attribution = getStoredAttribution();
  const payload = {
    ...attribution,
    ...details,
  };

  const targets: string[] = [];

  // 1. DataLayer for Google Tag Manager
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    conversion_type: eventName,
    event_timestamp: new Date().toISOString(),
    ...payload,
  });
  targets.push(config.gtmId ? `GTM (${config.gtmId})` : 'dataLayer');

  // 2. Google Analytics 4 & Google Ads via gtag
  if (typeof window.gtag === 'function') {
    if (config.ga4Id) {
      window.gtag('event', 'generate_lead', {
        event_category: 'conversions',
        event_label: eventName,
        value: 1,
        currency: 'SAR',
        transport_type: 'beacon',
        ...payload,
      });

      window.gtag('event', eventName, {
        transport_type: 'beacon',
        ...payload,
      });
      targets.push(`GA4 (${config.ga4Id})`);
    }

    // Resolve action-specific Google Ads conversion label, falling back to default label
    let rawLabel = config.googleAdsConversionLabel;
    if (eventName === 'whatsapp_click' && config.googleAdsWhatsAppLabel) {
      rawLabel = config.googleAdsWhatsAppLabel;
    } else if (eventName === 'phone_call' && config.googleAdsCallLabel) {
      rawLabel = config.googleAdsCallLabel;
    } else if (eventName === 'form_submission' && config.googleAdsFormLabel) {
      rawLabel = config.googleAdsFormLabel;
    }

    const actionLabel = cleanConversionLabel(rawLabel);

    if (config.googleAdsId && actionLabel) {
      const sendTo = `${config.googleAdsId}/${actionLabel}`;
      window.gtag('event', 'conversion', {
        send_to: sendTo,
        value: 1.0,
        currency: 'SAR',
        transport_type: 'beacon',
      });
      targets.push(`Google Ads (${sendTo})`);
    } else if (config.googleAdsId) {
      // Even without a conversion label, fire the remarketing/custom event to Google Ads
      window.gtag('event', eventName, {
        send_to: config.googleAdsId,
        ...payload,
      });
      targets.push(`Google Ads Remarketing (${config.googleAdsId})`);
    }
  }

  // 3. Meta Pixel (if configured)
  if (typeof window.fbq === 'function' && config.metaPixelId) {
    window.fbq('track', 'Lead', { content_name: eventName, ...payload });
    targets.push(`Meta Pixel (${config.metaPixelId})`);
  }

  // 4. TikTok Pixel (if configured)
  if (window.ttq && typeof window.ttq.track === 'function' && config.tiktokPixelId) {
    window.ttq.track('Contact', { content_name: eventName, ...payload });
    targets.push(`TikTok Pixel (${config.tiktokPixelId})`);
  }

  return { sent: true, targets };
}

export default function TrackingProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [activeConfig, setActiveConfig] = useState<TrackingConfig>(defaultTrackingConfig);
  const [configLoaded, setConfigLoaded] = useState(false);

  const injectedGtmId = useRef<string>('');
  const injectedGtagId = useRef<string>('');
  const configuredGa4Id = useRef<string>('');
  const configuredAdsId = useRef<string>('');
  const injectedGscToken = useRef<string>('');
  const injectedMetaId = useRef<string>('');
  const injectedTikTokId = useRef<string>('');
  const lastTrackedPath = useRef<string>('');

  // Capture GCLID / GBRAID / WBRAID / UTM attribution parameters on landing
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const searchParams = new URLSearchParams(window.location.search);
      const existing = getStoredAttribution();
      let changed = false;

      ATTRIBUTION_PARAMS.forEach((param) => {
        const val = searchParams.get(param);
        if (val) {
          existing[param] = val;
          changed = true;
        }
      });

      if (changed) {
        sessionStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(existing));
      }
    } catch {
      // ignore storage/URL errors
    }
  }, [pathname]);

  // Load config on mount and listen for live updates from /admin
  useEffect(() => {
    async function loadConfig() {
      let merged: Partial<TrackingConfig> = { ...defaultTrackingConfig };

      try {
        const res = await fetch(`/tracking-config.json?v=${Date.now()}`, { cache: 'no-store' });
        if (res.ok) {
          const json = await res.json();
          merged = { ...merged, ...json };
        }
      } catch {
        // Fallback to default
      }

      try {
        const local = localStorage.getItem(TRACKING_STORAGE_KEY);
        if (local) {
          merged = { ...merged, ...JSON.parse(local) };
        }
      } catch {
        // ignore JSON parse errors
      }

      const normalized = normalizeTrackingConfig(merged);
      window.__ACTIVE_TRACKING_CONFIG__ = normalized;
      setActiveConfig(normalized);
      setConfigLoaded(true);
    }

    loadConfig();

    const handleConfigUpdate = (e: Event) => {
      const custom = e as CustomEvent<TrackingConfig>;
      if (custom.detail) {
        const normalized = normalizeTrackingConfig(custom.detail);
        window.__ACTIVE_TRACKING_CONFIG__ = normalized;
        setActiveConfig(normalized);
      } else {
        loadConfig();
      }
    };

    window.addEventListener('itqan_tracking_updated', handleConfigUpdate);
    return () => {
      window.removeEventListener('itqan_tracking_updated', handleConfigUpdate);
    };
  }, []);

  // Inject Google Search Console meta tag & tracking scripts ONLY after config is loaded
  useEffect(() => {
    if (!configLoaded) return;

    // Google Search Console verification meta tag (always apply if set)
    if (
      activeConfig.googleSearchConsoleVerification &&
      injectedGscToken.current !== activeConfig.googleSearchConsoleVerification
    ) {
      let meta = document.querySelector<HTMLMetaElement>(
        'meta[name="google-site-verification"]'
      );
      if (!meta) {
        meta = document.createElement('meta');
        meta.name = 'google-site-verification';
        document.head.appendChild(meta);
      }
      meta.content = activeConfig.googleSearchConsoleVerification;
      injectedGscToken.current = activeConfig.googleSearchConsoleVerification;
    }

    if (!activeConfig.enabled) return;

    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== 'function') {
      // Standard gtag push using `arguments` object as required by Google's gtag.js
      window.gtag = function gtag() {
        // eslint-disable-next-line prefer-rest-params
        window.dataLayer.push(arguments);
      };
      window.gtag('js', new Date());
    }

    // 1. Google Tag Manager (GTM)
    if (activeConfig.gtmId && injectedGtmId.current !== activeConfig.gtmId) {
      const existing = document.getElementById('gtm-script');
      if (existing) existing.remove();

      const existingNoscript = document.getElementById('gtm-noscript');
      if (existingNoscript) existingNoscript.remove();

      // Official GTM order: push gtm.start to dataLayer BEFORE injecting script
      window.dataLayer.push({
        'gtm.start': new Date().getTime(),
        event: 'gtm.js',
      });

      const script = document.createElement('script');
      script.id = 'gtm-script';
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(
        activeConfig.gtmId
      )}`;
      document.head.appendChild(script);

      // Inject standard GTM noscript iframe at start of body
      const noscript = document.createElement('noscript');
      noscript.id = 'gtm-noscript';
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.googletagmanager.com/ns.html?id=${encodeURIComponent(
        activeConfig.gtmId
      )}`;
      iframe.height = '0';
      iframe.width = '0';
      iframe.style.display = 'none';
      iframe.style.visibility = 'hidden';
      noscript.appendChild(iframe);
      document.body.insertBefore(noscript, document.body.firstChild);

      injectedGtmId.current = activeConfig.gtmId;
    }

    // 2. Google Analytics 4 (GA4) & Google Ads gtag.js
    const primaryTagId = activeConfig.ga4Id || activeConfig.googleAdsId;
    if (primaryTagId && injectedGtagId.current !== primaryTagId) {
      const existingGtag = document.getElementById('gtag-script');
      if (existingGtag) existingGtag.remove();

      const script = document.createElement('script');
      script.id = 'gtag-script';
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(
        primaryTagId
      )}`;
      document.head.appendChild(script);
      injectedGtagId.current = primaryTagId;
    }

    if (activeConfig.ga4Id && configuredGa4Id.current !== activeConfig.ga4Id) {
      // Configure GA4 stream; page_view is dispatched centrally in the route effect below to prevent double counting
      window.gtag('config', activeConfig.ga4Id, {
        send_page_view: false,
      });
      configuredGa4Id.current = activeConfig.ga4Id;
      // Allow the route effect to fire page_view for the newly configured GA4 ID
      lastTrackedPath.current = '';
    }

    if (activeConfig.googleAdsId && configuredAdsId.current !== activeConfig.googleAdsId) {
      window.gtag('config', activeConfig.googleAdsId);
      configuredAdsId.current = activeConfig.googleAdsId;
    }

    // 3. Meta Pixel
    if (activeConfig.metaPixelId && injectedMetaId.current !== activeConfig.metaPixelId) {
      const existingMeta = document.getElementById('meta-pixel-script');
      if (existingMeta) existingMeta.remove();

      const cleanId = activeConfig.metaPixelId.replace(/[^0-9]/g, '');
      if (cleanId) {
        const script = document.createElement('script');
        script.id = 'meta-pixel-script';
        script.innerHTML = `
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '${cleanId}');
          fbq('track', 'PageView');
        `;
        document.head.appendChild(script);
        injectedMetaId.current = cleanId;
      }
    }

    // 4. TikTok Pixel
    if (activeConfig.tiktokPixelId && injectedTikTokId.current !== activeConfig.tiktokPixelId) {
      const existingTt = document.getElementById('tiktok-pixel-script');
      if (existingTt) existingTt.remove();

      const cleanTtId = activeConfig.tiktokPixelId.replace(/[^A-Za-z0-9_-]/g, '');
      if (cleanTtId) {
        const script = document.createElement('script');
        script.id = 'tiktok-pixel-script';
        script.innerHTML = `
          !function (w, d, t) {
            w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var i="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=i,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};var o=document.createElement("script");o.type="text/javascript",o.async=!0,o.src=i+"?sdkid="+e+"&lib="+t;var a=document.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};
            ttq.load('${cleanTtId}');
            ttq.page();
          }(window, document, 'ttq');
        `;
        document.head.appendChild(script);
        injectedTikTokId.current = cleanTtId;
      }
    }
  }, [configLoaded, activeConfig]);

  // Track Page Views (initial load + SPA route transitions) exactly once per navigation
  useEffect(() => {
    if (!configLoaded || !activeConfig.enabled) return;

    const currentRouteKey = `${pathname}_${activeConfig.ga4Id || 'no-ga4'}`;
    if (lastTrackedPath.current === currentRouteKey) return;
    lastTrackedPath.current = currentRouteKey;

    if (typeof window.gtag === 'function' && activeConfig.ga4Id) {
      window.gtag('event', 'page_view', {
        page_path: pathname,
        page_location: window.location.href,
        page_title: document.title,
        send_to: activeConfig.ga4Id,
      });
    }

    if (window.dataLayer) {
      window.dataLayer.push({
        event: 'page_view',
        page_path: pathname,
        page_location: window.location.href,
        page_title: document.title,
      });
    }
  }, [pathname, configLoaded, activeConfig.enabled, activeConfig.ga4Id]);

  // Global click listener for automated conversion tracking (excluding [data-no-track])
  useEffect(() => {
    const handleGlobalClicks = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest('a');
      if (!target) return;

      // Skip tracking for developer / non-conversion links
      if (target.hasAttribute('data-no-track') || target.closest('[data-no-track="true"]')) {
        return;
      }

      const href = target.getAttribute('href') || '';

      if (activeConfig.trackWhatsApp && (href.includes('wa.me') || href.includes('whatsapp.com'))) {
        triggerConversionEvent('whatsapp_click', {
          target_url: href,
          page: window.location.pathname,
        });
      }

      if (activeConfig.trackCalls && href.startsWith('tel:')) {
        triggerConversionEvent('phone_call', {
          phone_number: href.replace('tel:', ''),
          page: window.location.pathname,
        });
      }
    };

    document.addEventListener('click', handleGlobalClicks);
    return () => {
      document.removeEventListener('click', handleGlobalClicks);
    };
  }, [activeConfig]);

  return <>{children}</>;
}
