export interface TrackingConfig {
  enabled: boolean;
  googleSearchConsoleVerification: string;
  gtmId: string;
  ga4Id: string;
  googleAdsId: string;
  googleAdsConversionLabel: string;
  googleAdsWhatsAppLabel: string;
  googleAdsCallLabel: string;
  googleAdsFormLabel: string;
  metaPixelId: string;
  tiktokPixelId: string;
  trackWhatsApp: boolean;
  trackCalls: boolean;
  trackForms: boolean;
}

export const defaultTrackingConfig: TrackingConfig = {
  enabled: true,
  googleSearchConsoleVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION || '',
  gtmId: process.env.NEXT_PUBLIC_GTM_ID || '',
  ga4Id: process.env.NEXT_PUBLIC_GA4_ID || '',
  googleAdsId: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || '',
  googleAdsConversionLabel: process.env.NEXT_PUBLIC_GOOGLE_ADS_LABEL || '',
  googleAdsWhatsAppLabel: process.env.NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_LABEL || '',
  googleAdsCallLabel: process.env.NEXT_PUBLIC_GOOGLE_ADS_CALL_LABEL || '',
  googleAdsFormLabel: process.env.NEXT_PUBLIC_GOOGLE_ADS_FORM_LABEL || '',
  metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID || '',
  tiktokPixelId: process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID || '',
  trackWhatsApp: true,
  trackCalls: true,
  trackForms: true,
};

export interface ParsedGoogleSnippets {
  googleSearchConsoleVerification?: string;
  gtmId?: string;
  ga4Id?: string;
  googleAdsId?: string;
  googleAdsConversionLabel?: string;
  metaPixelId?: string;
}

/**
 * Extracts a clean Conversion Label even if the user pasted `AW-123456789/Label`
 * or a full `gtag('event', 'conversion', {'send_to': 'AW-123/Label'})` snippet.
 */
export function cleanConversionLabel(rawLabel: string): string {
  const text = (rawLabel || '').trim();
  if (!text) return '';

  const sendToMatch = text.match(/\bAW-\d{6,}\/([A-Za-z0-9_-]{4,})\b/i);
  if (sendToMatch?.[1]) {
    return sendToMatch[1].trim();
  }

  // Strip accidental leading slash or quotes
  return text.replace(/^['"/\s]+|['"\s]+$/g, '');
}

/**
 * Normalizes and sanitizes all fields of a TrackingConfig object so that
 * user typos, pasted HTML tags, or combined `AW-XXX/Label` strings never cause logical errors.
 */
export function normalizeTrackingConfig(raw?: Partial<TrackingConfig>): TrackingConfig {
  const merged: TrackingConfig = {
    ...defaultTrackingConfig,
    ...(raw || {}),
  };

  // 1. Google Search Console Token
  let gsc = (merged.googleSearchConsoleVerification || '').trim();
  if (gsc) {
    const metaMatch =
      gsc.match(/google-site-verification["']?\s+content\s*=\s*["']([^"']+)["']/i) ||
      gsc.match(/content\s*=\s*["']([^"']+)["'][^>]*google-site-verification/i) ||
      gsc.match(/google-site-verification=([A-Za-z0-9_-]+)/i);
    if (metaMatch?.[1]) {
      gsc = metaMatch[1].trim();
    } else {
      gsc = gsc.replace(/^["'<>\s]+|["'<>\s]+$/g, '');
    }
  }

  // 2. Google Tag Manager (GTM-XXXXXXX)
  let gtm = (merged.gtmId || '').trim();
  if (gtm) {
    const gtmMatch = gtm.match(/\b(GTM-[A-Z0-9]+)\b/i);
    gtm = gtmMatch?.[1] ? gtmMatch[1].toUpperCase() : gtm.toUpperCase();
    if (/^[A-Z0-9]{5,10}$/.test(gtm) && !gtm.startsWith('GTM-')) {
      gtm = `GTM-${gtm}`;
    }
  }

  // 3. Google Analytics 4 (G-XXXXXXXXXX)
  let ga4 = (merged.ga4Id || '').trim();
  if (ga4) {
    const ga4Match = ga4.match(/\b(G-[A-Z0-9]{6,})\b/i);
    ga4 = ga4Match?.[1] ? ga4Match[1].toUpperCase() : ga4.toUpperCase();
  }

  // 4. Google Ads ID (AW-XXXXXXXXXX) & Default Label
  let adsId = (merged.googleAdsId || '').trim();
  let defaultLabel = cleanConversionLabel(merged.googleAdsConversionLabel || '');

  if (adsId) {
    const combinedMatch = adsId.match(/\b(AW-\d{6,})\/([A-Za-z0-9_-]{4,})\b/i);
    if (combinedMatch) {
      adsId = combinedMatch[1].toUpperCase();
      if (!defaultLabel) {
        defaultLabel = combinedMatch[2];
      }
    } else {
      const awMatch = adsId.match(/\b(AW-\d{6,})\b/i);
      if (awMatch?.[1]) {
        adsId = awMatch[1].toUpperCase();
      } else if (/^\d{7,14}$/.test(adsId.replace(/-/g, ''))) {
        adsId = `AW-${adsId.replace(/-/g, '')}`;
      } else {
        adsId = adsId.toUpperCase();
      }
    }
  }

  return {
    ...merged,
    enabled: Boolean(merged.enabled),
    googleSearchConsoleVerification: gsc,
    gtmId: gtm,
    ga4Id: ga4,
    googleAdsId: adsId,
    googleAdsConversionLabel: defaultLabel,
    googleAdsWhatsAppLabel: cleanConversionLabel(merged.googleAdsWhatsAppLabel || ''),
    googleAdsCallLabel: cleanConversionLabel(merged.googleAdsCallLabel || ''),
    googleAdsFormLabel: cleanConversionLabel(merged.googleAdsFormLabel || ''),
    metaPixelId: (merged.metaPixelId || '').replace(/[^0-9]/g, ''),
    tiktokPixelId: (merged.tiktokPixelId || '').replace(/[^A-Za-z0-9_-]/g, ''),
    trackWhatsApp: merged.trackWhatsApp !== false,
    trackCalls: merged.trackCalls !== false,
    trackForms: merged.trackForms !== false,
  };
}

/**
 * Extracts Google IDs, conversion labels, and GSC verification tokens
 * whether the user pastes a raw ID or a full HTML/JS code snippet.
 */
export function parseGoogleTrackingSnippet(rawInput: string): ParsedGoogleSnippets {
  const result: ParsedGoogleSnippets = {};
  const text = (rawInput || '').trim();
  if (!text) return result;

  // 1. Google Search Console meta tag or google-site-verification=TOKEN
  const gscMetaMatch =
    text.match(/google-site-verification["']?\s+content\s*=\s*["']([^"']+)["']/i) ||
    text.match(/content\s*=\s*["']([^"']+)["'][^>]*google-site-verification/i) ||
    text.match(/google-site-verification=([A-Za-z0-9_-]{10,})/i);
  if (gscMetaMatch?.[1]) {
    result.googleSearchConsoleVerification = gscMetaMatch[1].trim();
  }

  // 2. Google Tag Manager ID (GTM-XXXXXXX)
  const gtmMatch = text.match(/\b(GTM-[A-Z0-9]{4,})\b/i);
  if (gtmMatch?.[1]) {
    result.gtmId = gtmMatch[1].toUpperCase();
  }

  // 3. Google Analytics 4 Measurement ID (G-XXXXXXXXXX)
  const ga4Match = text.match(/\b(G-[A-Z0-9]{6,})\b/i);
  if (ga4Match?.[1]) {
    result.ga4Id = ga4Match[1].toUpperCase();
  }

  // 4. Google Ads Conversion ID + optional Label (AW-XXXXXXXXXX/Label or AW-XXXXXXXXXX)
  const awSendToMatch = text.match(/\b(AW-\d{6,})\/([A-Za-z0-9_-]{4,})\b/i);
  if (awSendToMatch) {
    result.googleAdsId = awSendToMatch[1].toUpperCase();
    result.googleAdsConversionLabel = awSendToMatch[2];
  } else {
    const awMatch = text.match(/\b(AW-\d{6,})\b/i);
    if (awMatch?.[1]) {
      result.googleAdsId = awMatch[1].toUpperCase();
    }
  }

  // 5. Meta Pixel ID (fbq('init', '123456...'))
  const metaMatch = text.match(/fbq\(\s*['"]init['"]\s*,\s*['"](\d{8,20})['"]/i);
  if (metaMatch?.[1]) {
    result.metaPixelId = metaMatch[1];
  }

  return result;
}
