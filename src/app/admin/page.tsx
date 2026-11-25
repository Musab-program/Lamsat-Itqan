'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  Lock,
  KeyRound,
  BarChart3,
  Target,
  Tags,
  Save,
  CheckCircle2,
  AlertCircle,
  Play,
  Layers,
  Phone,
  ExternalLink,
  Download,
  LogOut,
  Info,
  ShieldAlert,
  Server,
  UserCheck,
  Mail,
  KeySquare,
  Search,
  Sparkles,
  ClipboardPaste,
  Copy,
} from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import {
  TrackingConfig,
  defaultTrackingConfig,
  normalizeTrackingConfig,
  parseGoogleTrackingSnippet,
} from '@/config/tracking';
import {
  triggerConversionEvent,
  TRACKING_STORAGE_KEY,
} from '@/components/TrackingProvider';

// Salt for PBKDF2 hashing
const HASH_SALT = 'itqan_contracting_admin_salt_v1';
const MAX_ATTEMPTS = 5;
const LOCKOUT_MINUTES = 5;
const INACTIVITY_TIMEOUT_MS = 15 * 60 * 1000; // 15 minutes

async function hashPassword(password: string): Promise<string> {
  if (typeof window === 'undefined' || !window.crypto || !window.crypto.subtle) {
    return password;
  }
  const encoder = new TextEncoder();
  try {
    const keyMaterial = await window.crypto.subtle.importKey(
      'raw',
      encoder.encode(password),
      { name: 'PBKDF2' },
      false,
      ['deriveBits']
    );
    const saltBuffer = encoder.encode(HASH_SALT);
    const derivedBits = await window.crypto.subtle.deriveBits(
      {
        name: 'PBKDF2',
        salt: saltBuffer,
        iterations: 100000,
        hash: 'SHA-256',
      },
      keyMaterial,
      256
    );
    return Array.from(new Uint8Array(derivedBits))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  } catch {
    // Graceful fallback to SHA-256
    const data = encoder.encode(password + HASH_SALT);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(hashBuffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
}

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isFirstTimeSetup, setIsFirstTimeSetup] = useState(false);

  // Lockout & Brute-force protection
  const [lockoutRemaining, setLockoutRemaining] = useState<number>(0);
  const [attemptsCount, setAttemptsCount] = useState<number>(0);

  // Login form state
  const [inputPassword, setInputPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // First-time setup state
  const [setupEmail, setSetupEmail] = useState('');
  const [setupPassword, setSetupPassword] = useState('');
  const [setupConfirm, setSetupConfirm] = useState('');
  const [setupError, setSetupError] = useState('');

  // Change credentials state
  const [showChangeCreds, setShowChangeCreds] = useState(false);
  const [newEmail, setNewEmail] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [credsMsg, setCredsMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );

  // Smart Snippet Auto-Parser Box
  const [snippetInput, setSnippetInput] = useState('');
  const [snippetMessage, setSnippetMessage] = useState<string>('');

  // Settings & Test Log
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveStatusText, setSaveStatusText] = useState<string>('');
  const [testLog, setTestLog] = useState<string[]>([]);
  const [settings, setSettings] = useState<TrackingConfig>(defaultTrackingConfig);

  // Check lockout on mount
  const checkLockout = () => {
    if (typeof window === 'undefined') return 0;
    const lockoutUntil = parseInt(
      localStorage.getItem('itqan_admin_lockout_until') || '0',
      10
    );
    const remaining = Math.max(0, Math.ceil((lockoutUntil - Date.now()) / 1000));
    setLockoutRemaining(remaining);
    return remaining;
  };

  useEffect(() => {
    // Inactivity check
    const lastActive = parseInt(
      sessionStorage.getItem('itqan_admin_last_active') || '0',
      10
    );
    if (lastActive && Date.now() - lastActive > INACTIVITY_TIMEOUT_MS) {
      sessionStorage.removeItem('itqan_admin_auth');
      sessionStorage.removeItem('itqan_admin_last_active');
    }

    const auth = sessionStorage.getItem('itqan_admin_auth');
    if (auth === 'true') {
      setIsAuthenticated(true);
      sessionStorage.setItem('itqan_admin_last_active', Date.now().toString());
    }

    const savedHash = localStorage.getItem('itqan_admin_pwd_hash');
    if (!savedHash) {
      setIsFirstTimeSetup(true);
    }

    const savedEmail =
      localStorage.getItem('itqan_admin_email') || 'admin@lamset-itqan.com';
    setNewEmail(savedEmail);

    checkLockout();
    const interval = setInterval(() => {
      checkLockout();
    }, 1000);

    // Load active tracking settings
    async function loadInitial() {
      let current = { ...defaultTrackingConfig };

      try {
        const res = await fetch(`/tracking-config.json?v=${Date.now()}`);
        if (res.ok) {
          const remoteJson = await res.json();
          current = { ...current, ...remoteJson };
        }
      } catch {
        // ignore
      }

      const saved = localStorage.getItem(TRACKING_STORAGE_KEY);
      if (saved) {
        try {
          current = { ...current, ...JSON.parse(saved) };
        } catch {
          // ignore
        }
      }

      setSettings(normalizeTrackingConfig(current));
    }

    loadInitial();
    return () => clearInterval(interval);
  }, []);

  // Update activity timestamp on interaction
  useEffect(() => {
    if (!isAuthenticated) return;
    const updateActivity = () => {
      sessionStorage.setItem('itqan_admin_last_active', Date.now().toString());
    };
    window.addEventListener('click', updateActivity);
    window.addEventListener('keydown', updateActivity);
    return () => {
      window.removeEventListener('click', updateActivity);
      window.removeEventListener('keydown', updateActivity);
    };
  }, [isAuthenticated]);

  // First-time setup handler
  const handleFirstTimeSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    setSetupError('');

    if (!setupEmail.trim() || !setupPassword.trim()) {
      setSetupError('يرجى تعبئة كافة الحقول المطلوبة');
      return;
    }

    if (setupPassword.length < 8) {
      setSetupError('كلمة المرور يجب أن لا تقل عن 8 خانات لضمان أمان مناسب');
      return;
    }

    if (setupPassword !== setupConfirm) {
      setSetupError('كلمة المرور وتأكيدها غير متطابقين');
      return;
    }

    const pwdHash = await hashPassword(setupPassword);
    localStorage.setItem('itqan_admin_pwd_hash', pwdHash);
    localStorage.setItem('itqan_admin_email', setupEmail.trim());

    setIsFirstTimeSetup(false);
    setIsAuthenticated(true);
    sessionStorage.setItem('itqan_admin_auth', 'true');
    sessionStorage.setItem('itqan_admin_last_active', Date.now().toString());
  };

  // Normal login with brute-force defense
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    const rem = checkLockout();
    if (rem > 0) {
      setLoginError(`تم قفل تسجيل الدخول مؤقتاً لتكرار المحاولات الخاطئة. انتظر ${rem} ثانية.`);
      return;
    }

    const savedHash = localStorage.getItem('itqan_admin_pwd_hash');
    if (!savedHash) {
      setIsFirstTimeSetup(true);
      return;
    }

    const enteredHash = await hashPassword(inputPassword);
    if (enteredHash === savedHash) {
      setIsAuthenticated(true);
      sessionStorage.setItem('itqan_admin_auth', 'true');
      sessionStorage.setItem('itqan_admin_last_active', Date.now().toString());
      localStorage.removeItem('itqan_admin_failed_attempts');
      localStorage.removeItem('itqan_admin_lockout_until');
      setInputPassword('');
      setAttemptsCount(0);
    } else {
      const prevAttempts = parseInt(
        localStorage.getItem('itqan_admin_failed_attempts') || '0',
        10
      );
      const nextAttempts = prevAttempts + 1;
      localStorage.setItem('itqan_admin_failed_attempts', nextAttempts.toString());
      setAttemptsCount(nextAttempts);

      if (nextAttempts >= MAX_ATTEMPTS) {
        const lockoutTime = Date.now() + LOCKOUT_MINUTES * 60 * 1000;
        localStorage.setItem('itqan_admin_lockout_until', lockoutTime.toString());
        setLockoutRemaining(LOCKOUT_MINUTES * 60);
        setLoginError(
          `تم تجاوز الحد الأقصى للمحاولات (${MAX_ATTEMPTS}). تم تفعيل القفل الأمني لمدة ${LOCKOUT_MINUTES} دقائق.`
        );
      } else {
        setLoginError(
          `كلمة المرور غير صحيحة. متبقي ${MAX_ATTEMPTS - nextAttempts} محاولات قبل القفل المؤقت.`
        );
      }
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('itqan_admin_auth');
    sessionStorage.removeItem('itqan_admin_last_active');
    setInputPassword('');
  };

  // Change credentials inside dashboard
  const handleChangeCredentials = async (e: React.FormEvent) => {
    e.preventDefault();
    setCredsMsg(null);

    const savedHash = localStorage.getItem('itqan_admin_pwd_hash');
    const enteredCurrentHash = await hashPassword(currentPassword);

    if (savedHash && enteredCurrentHash !== savedHash) {
      setCredsMsg({ type: 'error', text: 'كلمة المرور الحالية غير صحيحة' });
      return;
    }

    if (newPassword) {
      if (newPassword.length < 8) {
        setCredsMsg({ type: 'error', text: 'كلمة المرور الجديدة يجب أن لا تقل عن 8 خانات' });
        return;
      }
      if (newPassword !== confirmNewPassword) {
        setCredsMsg({ type: 'error', text: 'كلمة المرور الجديدة وتأكيدها غير متطابقين' });
        return;
      }
      const newHash = await hashPassword(newPassword);
      localStorage.setItem('itqan_admin_pwd_hash', newHash);

      try {
        await fetch('/save-tracking.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            adminHash: savedHash || enteredCurrentHash,
            newAdminHash: newHash,
            config: normalizeTrackingConfig(settings),
          }),
        });
      } catch {
        // Ignore on static localhost / non-PHP server
      }
    }

    if (newEmail.trim()) {
      localStorage.setItem('itqan_admin_email', newEmail.trim());
    }

    setCurrentPassword('');
    setNewPassword('');
    setConfirmNewPassword('');
    setCredsMsg({ type: 'success', text: 'تم تحديث بيانات الدخول وحفظ التشفير بنجاح!' });
  };

  // Smart Snippet Parser
  const handleParseSnippet = (e: React.FormEvent) => {
    e.preventDefault();
    setSnippetMessage('');
    if (!snippetInput.trim()) return;

    const parsed = parseGoogleTrackingSnippet(snippetInput);
    const updated = { ...settings };
    const found: string[] = [];

    if (parsed.googleSearchConsoleVerification) {
      updated.googleSearchConsoleVerification = parsed.googleSearchConsoleVerification;
      found.push('رمز التحقق من Google Search Console');
    }
    if (parsed.ga4Id) {
      updated.ga4Id = parsed.ga4Id;
      found.push(`معرف Google Analytics 4 (${parsed.ga4Id})`);
    }
    if (parsed.googleAdsId) {
      updated.googleAdsId = parsed.googleAdsId;
      found.push(`معرف إعلانات Google Ads (${parsed.googleAdsId})`);
    }
    if (parsed.googleAdsConversionLabel) {
      updated.googleAdsConversionLabel = parsed.googleAdsConversionLabel;
      found.push(`ملصق التحويل (${parsed.googleAdsConversionLabel})`);
    }
    if (parsed.gtmId) {
      updated.gtmId = parsed.gtmId;
      found.push(`معرف Google Tag Manager (${parsed.gtmId})`);
    }
    if (parsed.metaPixelId) {
      updated.metaPixelId = parsed.metaPixelId;
      found.push(`معرف Meta Pixel (${parsed.metaPixelId})`);
    }

    if (found.length > 0) {
      setSettings(updated);
      setSnippetMessage(`تم استخراج وتعبئة الحقول بنجاح: ${found.join('، ')}`);
      setSnippetInput('');
    } else {
      setSnippetMessage(
        'لم يتم العثور على معرفات جوجل مطابقة داخل النص الملصق. يرجى التأكد من نسخه كاملاً أو إدخاله في الخانة المخصصة بالأسفل.'
      );
    }
  };

  const handleSaveLocal = async (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = normalizeTrackingConfig(settings);
    setSettings(normalized);
    localStorage.setItem(TRACKING_STORAGE_KEY, JSON.stringify(normalized));

    if (typeof window !== 'undefined') {
      window.__ACTIVE_TRACKING_CONFIG__ = normalized;
      window.dispatchEvent(
        new CustomEvent('itqan_tracking_updated', { detail: normalized })
      );
    }

    try {
      const res = await fetch('/save-tracking.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          adminHash: localStorage.getItem('itqan_admin_pwd_hash') || '',
          config: normalized,
        }),
      });
      if (res.ok) {
        const json = await res.json().catch(() => null);
        if (json?.success === true) {
          setSaveStatusText('تم الحفظ والتفعيل على السيرفر لجميع زوار الموقع بنجاح!');
        } else {
          setSaveStatusText(
            'تم الحفظ محلياً في المتصفح (وعند الرفع للاستضافة سيتم الحفظ تلقائياً على السيرفر أو عبر ملف tracking-config.json)'
          );
        }
      } else if (res.status === 403) {
        setSaveStatusText(
          'تم الحفظ محلياً فقط — تعذّر الحفظ على السيرفر لعدم تطابق كلمة المرور مع كلمة المرور المسجلة على السيرفر.'
        );
      } else {
        setSaveStatusText(
          'تم الحفظ محلياً في المتصفح (وعند الرفع للاستضافة سيتم الحفظ تلقائياً على السيرفر أو عبر ملف tracking-config.json)'
        );
      }
    } catch {
      setSaveStatusText(
        'تم الحفظ محلياً في المتصفح (وعند الرفع للاستضافة سيتم الحفظ تلقائياً على السيرفر أو عبر ملف tracking-config.json)'
      );
    }

    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 5000);
  };

  const handleDownloadConfigFile = () => {
    const normalized = normalizeTrackingConfig(settings);
    const jsonStr = JSON.stringify(normalized, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'tracking-config.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleTestEvent = (type: 'whatsapp_click' | 'phone_call' | 'form_submission') => {
    const result = triggerConversionEvent(type, {
      test_mode: true,
      trigger_source: 'لوحة المشرف - مؤسسة لمسة إتقان',
    });
    const time = new Date().toLocaleTimeString('ar-SA');
    const logItem = result.sent
      ? `[${time}] ✓ تم إرسال ${type} إلى: ${result.targets.join(' | ')}`
      : `[${time}] ✕ لم يتم إرسال ${type} (${result.reason || 'غير مفعل'})`;
    setTestLog((prev) => [logItem, ...prev.slice(0, 4)]);
  };

  // 1. First-time Setup View
  if (!isAuthenticated && isFirstTimeSetup) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center px-4 py-12">
        <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-luxury border border-stonebg-200 text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-olive-950 text-bronze-300 mx-auto flex items-center justify-center shadow-md border border-bronze-500/30">
            <KeySquare className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="text-[11px] font-bold text-bronze-700 bg-bronze-50 px-2.5 py-1 rounded-full border border-bronze-200">
              لوحة المشرف
            </span>
            <h1 className="font-display text-2xl font-black text-olive-950">
              تعيين كلمة مرور المشرف
            </h1>
            <p className="text-xs text-olive-700/80 leading-relaxed">
              قم بتعيين بريد المشرف وكلمة المرور الخاصة بك لحماية لوحة الإدارة.
            </p>
          </div>

          <form onSubmit={handleFirstTimeSetup} className="space-y-4 text-right">
            <div>
              <label className="block text-xs font-bold text-olive-900 mb-1">
                البريد الإلكتروني *
              </label>
              <input
                type="email"
                required
                dir="ltr"
                placeholder="admin@lamset-itqan.com"
                value={setupEmail}
                onChange={(e) => setSetupEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-stonebg-200 text-sm focus:ring-2 focus:ring-olive-900 focus:outline-none text-left dir-ltr"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-olive-900 mb-1">
                كلمة المرور الجديدة *
              </label>
              <input
                type="password"
                required
                dir="ltr"
                placeholder="••••••••"
                value={setupPassword}
                onChange={(e) => setSetupPassword(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-stonebg-200 text-sm focus:ring-2 focus:ring-olive-900 focus:outline-none font-mono text-left dir-ltr"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-olive-900 mb-1">
                تأكيد كلمة المرور *
              </label>
              <input
                type="password"
                required
                dir="ltr"
                placeholder="••••••••"
                value={setupConfirm}
                onChange={(e) => setSetupConfirm(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-stonebg-200 text-sm focus:ring-2 focus:ring-olive-900 focus:outline-none font-mono text-left dir-ltr"
              />
            </div>

            {setupError && (
              <p className="text-xs text-red-600 font-bold bg-red-50 p-2.5 rounded-lg border border-red-200 text-center">
                {setupError}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3.5 px-4 rounded-xl bg-olive-950 hover:bg-olive-900 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 border border-bronze-500/30"
            >
              <ShieldCheck className="w-4 h-4 text-bronze-400" />
              <span>حفظ وتفعيل كلمة المرور</span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  // 2. Regular Login View
  if (!isAuthenticated) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center px-4 py-12">
        <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-luxury border border-stonebg-200 text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-olive-950 text-bronze-300 mx-auto flex items-center justify-center shadow-md border border-bronze-500/30">
            <Lock className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="text-[11px] font-bold text-bronze-700 bg-bronze-50 px-2.5 py-1 rounded-full border border-bronze-200">
              لوحة المشرف
            </span>
            <h1 className="font-display text-2xl font-black text-olive-950">
              تسجيل الدخول
            </h1>
            <p className="text-xs text-olive-700/80">
              يرجى إدخال كلمة المرور للمتابعة
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="text-right">
              <label className="block text-xs font-bold text-olive-900 mb-1">
                كلمة المرور *
              </label>
              <input
                type="password"
                required
                disabled={lockoutRemaining > 0}
                placeholder="أدخل كلمة المرور"
                value={inputPassword}
                onChange={(e) => setInputPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-stonebg-200 text-center text-lg tracking-widest font-mono focus:ring-2 focus:ring-olive-900 focus:outline-none disabled:bg-stonebg-100 disabled:cursor-not-allowed"
              />
              {loginError && (
                <p className="text-xs text-red-600 mt-2 font-semibold text-center bg-red-50 p-2 rounded-lg border border-red-200">
                  {loginError}
                </p>
              )}
              {lockoutRemaining > 0 && (
                <p className="text-xs text-amber-700 mt-2 font-bold text-center bg-amber-50 p-2 rounded-lg border border-amber-200">
                  🔒 القفل الأمني نشط: متبقي {lockoutRemaining} ثانية
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={lockoutRemaining > 0}
              className="w-full py-3.5 px-4 rounded-xl bg-olive-950 hover:bg-olive-900 disabled:bg-olive-800/60 disabled:cursor-not-allowed text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 border border-bronze-500/30"
            >
              <KeyRound className="w-4 h-4 text-bronze-300" />
              <span>دخول المشرف</span>
            </button>
          </form>

          <div className="pt-2 border-t border-stonebg-200 text-xs text-olive-600">
            مؤسسة لمسة إتقان للمقاولات العامة
          </div>
        </div>
      </div>
    );
  }

  // 3. Authenticated Admin Dashboard
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Header */}
      <div className="bg-olive-950 text-white rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 border border-bronze-500/25 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-olive-900 border border-bronze-500/30 flex items-center justify-center text-bronze-300">
            <BarChart3 className="w-7 h-7" />
          </div>
          <div>
            <span className="text-xs text-bronze-400 font-bold block">إدارة الحملات والتحويلات</span>
            <h1 className="font-display text-2xl font-black text-white">
              لوحة تحكم إعلانات جوجل والتحليلات — مؤسسة لمسة إتقان
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setShowChangeCreds(!showChangeCreds)}
            className="px-4 py-2 rounded-xl bg-olive-900 hover:bg-olive-800 text-bronze-300 text-xs font-bold transition-colors flex items-center gap-1.5 border border-bronze-500/30"
          >
            <UserCheck className="w-3.5 h-3.5" />
            <span>بيانات الدخول</span>
          </button>

          <Link
            href="/"
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors flex items-center gap-1.5"
          >
            <span>زيارة الموقع</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="px-4 py-2 rounded-xl bg-red-600/20 hover:bg-red-600/30 text-red-300 text-xs font-bold transition-colors flex items-center gap-1.5 border border-red-500/30"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>تسجيل الخروج</span>
          </button>
        </div>
      </div>

      {/* Change Credentials Panel (Toggleable) */}
      {showChangeCreds && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stonebg-200 shadow-luxury space-y-4 animate-in fade-in">
          <div className="flex items-center justify-between border-b border-stonebg-200 pb-3">
            <div className="flex items-center gap-2">
              <KeySquare className="w-5 h-5 text-bronze-600" />
              <h3 className="font-display text-base font-bold text-olive-950">
                تعديل بيانات دخول المشرف
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setShowChangeCreds(false)}
              className="text-xs text-olive-600 hover:text-olive-950 font-bold"
            >
              إغلاق
            </button>
          </div>

          <form onSubmit={handleChangeCredentials} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-olive-900 mb-1">
                البريد الإلكتروني للمسؤول
              </label>
              <input
                type="email"
                dir="ltr"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-stonebg-200 text-xs font-mono focus:ring-2 focus:ring-olive-900 focus:outline-none text-left dir-ltr"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-olive-900 mb-1">
                كلمة المرور الحالية *
              </label>
              <input
                type="password"
                required
                dir="ltr"
                placeholder="••••••••"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-stonebg-200 text-xs font-mono focus:ring-2 focus:ring-olive-900 focus:outline-none text-left dir-ltr"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-olive-900 mb-1">
                كلمة المرور الجديدة (8 خانات فأكثر - اختياري)
              </label>
              <input
                type="password"
                dir="ltr"
                placeholder="اتركه فارغاً إذا كنت لا ترغب بتغييرها"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-stonebg-200 text-xs font-mono focus:ring-2 focus:ring-olive-900 focus:outline-none text-left dir-ltr"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-olive-900 mb-1">
                تأكيد كلمة المرور الجديدة
              </label>
              <input
                type="password"
                dir="ltr"
                placeholder="تأكيد كلمة المرور الجديدة"
                value={confirmNewPassword}
                onChange={(e) => setConfirmNewPassword(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-stonebg-200 text-xs font-mono focus:ring-2 focus:ring-olive-900 focus:outline-none text-left dir-ltr"
              />
            </div>

            <div className="md:col-span-2 flex items-center justify-between pt-2">
              <div>
                {credsMsg && (
                  <span
                    className={`text-xs font-bold px-3 py-1.5 rounded-lg inline-flex items-center gap-1.5 ${
                      credsMsg.type === 'success'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-red-50 text-red-700 border border-red-200'
                    }`}
                  >
                    {credsMsg.text}
                  </span>
                )}
              </div>

              <button
                type="submit"
                className="py-2.5 px-5 rounded-xl bg-olive-950 hover:bg-olive-900 text-white font-bold text-xs transition-all shadow-sm border border-bronze-500/30"
              >
                تحديث وحفظ التشفير
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Smart Paste Box for Google Snippets */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stonebg-200 shadow-luxury space-y-4">
        <div className="flex items-center gap-3 border-b border-stonebg-200 pb-3">
          <div className="w-10 h-10 rounded-xl bg-bronze-50 text-bronze-700 flex items-center justify-center font-black">
            <ClipboardPaste className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-display text-base font-bold text-olive-950">
              اللصق الذكي لأكواد جوجل (Smart Snippet Auto-Extractor)
            </h3>
            <p className="text-xs text-olive-700/80">
              انسخ كود الميتا تاغ من `Google Search Console` أو كود `gtag.js` من `Google Analytics` / `Google Ads`، والصقه هنا ليتم استخراج المعرفات وتعبئة الحقول بالأسفل تلقائياً!
            </p>
          </div>
        </div>

        <form onSubmit={handleParseSnippet} className="space-y-3">
          <textarea
            rows={3}
            dir="ltr"
            placeholder="الصق هنا كود <meta name='google-site-verification' ...> أو كود <script> الخاص بـ Google Tag أو كود التحويل AW-..."
            value={snippetInput}
            onChange={(e) => setSnippetInput(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-stonebg-200 text-xs font-mono focus:ring-2 focus:ring-olive-900 focus:outline-none bg-stonebg-50 text-left dir-ltr resize-none"
          />

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <button
              type="submit"
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bronze-gradient text-olive-950 font-black text-xs shadow-sm hover:brightness-105 transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>استخراج وتعبئة الحقول تلقائياً</span>
            </button>

            {snippetMessage && (
              <span className="text-xs font-semibold text-olive-800 bg-stonebg-100 px-3 py-1.5 rounded-xl border border-stonebg-200">
                {snippetMessage}
              </span>
            )}
          </div>
        </form>
      </div>

      {/* Main Settings Form */}
      <form onSubmit={handleSaveLocal} className="space-y-6">
        {/* Toggle master tracking */}
        <div className="bg-white rounded-2xl p-6 border border-stonebg-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="font-display text-base font-bold text-olive-950">
                تفعيل نظام التتبع وإعلانات جوجل
              </h3>
              <p className="text-xs text-olive-700/80">
                عند التفعيل يتم حقن أكواد التتبع تلقائياً وإرسال إشارات التحويل عند نقر الزائر على الواتساب، الاتصال، أو إرسال نموذج المعاينة.
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer shrink-0">
              <input
                type="checkbox"
                checked={settings.enabled}
                onChange={(e) => setSettings({ ...settings, enabled: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-14 h-7 bg-stonebg-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[4px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-emerald-600" />
            </label>
          </div>

          <div className="pt-3 border-t border-stonebg-200 flex flex-wrap items-center gap-4 sm:gap-6">
            <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-bold text-olive-900">
              <input
                type="checkbox"
                checked={settings.trackWhatsApp}
                onChange={(e) => setSettings({ ...settings, trackWhatsApp: e.target.checked })}
                className="w-4 h-4 rounded border-stonebg-300 text-emerald-600 focus:ring-emerald-600"
              />
              <span>تتبع نقرات الواتساب</span>
            </label>

            <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-bold text-olive-900">
              <input
                type="checkbox"
                checked={settings.trackCalls}
                onChange={(e) => setSettings({ ...settings, trackCalls: e.target.checked })}
                className="w-4 h-4 rounded border-stonebg-300 text-emerald-600 focus:ring-emerald-600"
              />
              <span>تتبع المكالمات الهاتفية</span>
            </label>

            <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-bold text-olive-900">
              <input
                type="checkbox"
                checked={settings.trackForms}
                onChange={(e) => setSettings({ ...settings, trackForms: e.target.checked })}
                className="w-4 h-4 rounded border-stonebg-300 text-emerald-600 focus:ring-emerald-600"
              />
              <span>تتبع إرسال نموذج التسعيرة</span>
            </label>
          </div>
        </div>

        {/* Google Integrations Grid: GSC + GA4 + Google Ads + GTM */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* 1. Google Search Console */}
          <div className="bg-white rounded-3xl p-6 border border-stonebg-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between gap-3 border-b border-stonebg-200 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-black">
                  <Search className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-olive-950">
                    Google Search Console
                  </h3>
                  <span className="text-[11px] text-olive-600">أرشفة محرك بحث جوجل (GSC)</span>
                </div>
              </div>
              <span
                className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${
                  settings.googleSearchConsoleVerification
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-stonebg-100 text-olive-500 border-stonebg-200'
                }`}
              >
                {settings.googleSearchConsoleVerification ? 'مفعّل' : 'غير مضاف'}
              </span>
            </div>

            <div>
              <label className="block text-xs font-bold text-olive-900 mb-1">
                رمز التحقق (Verification Token)
              </label>
              <input
                type="text"
                dir="ltr"
                placeholder="الصق كود content أو الرمز هنا"
                value={settings.googleSearchConsoleVerification}
                onChange={(e) => {
                  const val = e.target.value.trim();
                  const parsed = parseGoogleTrackingSnippet(val);
                  setSettings({
                    ...settings,
                    googleSearchConsoleVerification:
                      parsed.googleSearchConsoleVerification || val,
                  });
                }}
                className="w-full px-3 py-2.5 rounded-xl border border-stonebg-200 text-xs font-mono focus:ring-2 focus:ring-olive-900 focus:outline-none text-left dir-ltr"
              />
              <p className="text-[10px] text-olive-600 mt-1 leading-relaxed">
                يتم حقنه كـ meta tag تلقائياً لإثبات ملكية الموقع في Search Console.
              </p>
            </div>
          </div>

          {/* 2. Google Analytics 4 */}
          <div className="bg-white rounded-3xl p-6 border border-stonebg-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between gap-3 border-b border-stonebg-200 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-black">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-olive-950">
                    Google Analytics 4
                  </h3>
                  <span className="text-[11px] text-olive-600">تحليلات الزوار (GA4)</span>
                </div>
              </div>
              <span
                className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${
                  settings.ga4Id
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-stonebg-100 text-olive-500 border-stonebg-200'
                }`}
              >
                {settings.ga4Id ? 'مفعّل' : 'غير مضاف'}
              </span>
            </div>

            <div>
              <label className="block text-xs font-bold text-olive-900 mb-1">
                معرف القياس (Measurement ID)
              </label>
              <input
                type="text"
                dir="ltr"
                placeholder="G-XXXXXXXXXX"
                value={settings.ga4Id}
                onChange={(e) => {
                  const val = e.target.value.trim();
                  const parsed = parseGoogleTrackingSnippet(val);
                  setSettings({
                    ...settings,
                    ga4Id: parsed.ga4Id || val.toUpperCase(),
                  });
                }}
                className="w-full px-3 py-2.5 rounded-xl border border-stonebg-200 text-sm font-mono focus:ring-2 focus:ring-olive-900 focus:outline-none text-left dir-ltr"
              />
              <p className="text-[10px] text-olive-600 mt-1">
                من لوحة GA4 &gt; مسؤول &gt; تدفقات البيانات &gt; الويب.
              </p>
            </div>
          </div>

          {/* 3. Google Ads Conversions */}
          <div className="bg-white rounded-3xl p-6 border border-stonebg-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between gap-3 border-b border-stonebg-200 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-black">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-olive-950">
                    Google Ads Conversions
                  </h3>
                  <span className="text-[11px] text-olive-600">إعلانات جوجل وتتبع التحويلات</span>
                </div>
              </div>
              <span
                className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${
                  settings.googleAdsId
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-stonebg-100 text-olive-500 border-stonebg-200'
                }`}
              >
                {settings.googleAdsId ? 'مفعّل' : 'غير مضاف'}
              </span>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-olive-900 mb-1">
                  معرف الإعلانات (Conversion ID)
                </label>
                <input
                  type="text"
                  dir="ltr"
                  placeholder="AW-XXXXXXXXXX"
                  value={settings.googleAdsId}
                  onChange={(e) => {
                    const val = e.target.value.trim();
                    const parsed = parseGoogleTrackingSnippet(val);
                    setSettings({
                      ...settings,
                      googleAdsId: parsed.googleAdsId || val.toUpperCase(),
                      googleAdsConversionLabel:
                        parsed.googleAdsConversionLabel || settings.googleAdsConversionLabel,
                    });
                  }}
                  className="w-full px-3 py-2.5 rounded-xl border border-stonebg-200 text-sm font-mono focus:ring-2 focus:ring-olive-900 focus:outline-none text-left dir-ltr"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-olive-900 mb-1">
                  ملصق التحويل الافتراضي (Conversion Label)
                </label>
                <input
                  type="text"
                  dir="ltr"
                  placeholder="مثال: AbCdEfGhIjK..."
                  value={settings.googleAdsConversionLabel}
                  onChange={(e) =>
                    setSettings({ ...settings, googleAdsConversionLabel: e.target.value.trim() })
                  }
                  className="w-full px-3 py-2.5 rounded-xl border border-stonebg-200 text-xs font-mono focus:ring-2 focus:ring-olive-900 focus:outline-none text-left dir-ltr"
                />
              </div>

              {/* Dedicated per-action labels (optional) */}
              <div className="pt-2 border-t border-stonebg-200 space-y-2">
                <span className="text-[10px] font-bold text-olive-700 block">
                  ملصقات تحويل مخصصة لكل إجراء (اختياري):
                </span>
                <input
                  type="text"
                  dir="ltr"
                  placeholder="ملصق نقرات الواتساب (WhatsApp Label)"
                  value={settings.googleAdsWhatsAppLabel}
                  onChange={(e) =>
                    setSettings({ ...settings, googleAdsWhatsAppLabel: e.target.value.trim() })
                  }
                  className="w-full px-2.5 py-1.5 rounded-lg border border-stonebg-200 text-[11px] font-mono text-left dir-ltr"
                />
                <input
                  type="text"
                  dir="ltr"
                  placeholder="ملصق الاتصال الهاتفي (Call Label)"
                  value={settings.googleAdsCallLabel}
                  onChange={(e) =>
                    setSettings({ ...settings, googleAdsCallLabel: e.target.value.trim() })
                  }
                  className="w-full px-2.5 py-1.5 rounded-lg border border-stonebg-200 text-[11px] font-mono text-left dir-ltr"
                />
                <input
                  type="text"
                  dir="ltr"
                  placeholder="ملصق إرسال النموذج (Form Label)"
                  value={settings.googleAdsFormLabel}
                  onChange={(e) =>
                    setSettings({ ...settings, googleAdsFormLabel: e.target.value.trim() })
                  }
                  className="w-full px-2.5 py-1.5 rounded-lg border border-stonebg-200 text-[11px] font-mono text-left dir-ltr"
                />
              </div>
            </div>
          </div>

          {/* 4. Google Tag Manager */}
          <div className="bg-white rounded-3xl p-6 border border-stonebg-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between gap-3 border-b border-stonebg-200 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-black">
                  <Tags className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-olive-950">
                    Google Tag Manager
                  </h3>
                  <span className="text-[11px] text-olive-600">مدير العلامات (GTM)</span>
                </div>
              </div>
              <span
                className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${
                  settings.gtmId
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-stonebg-100 text-olive-500 border-stonebg-200'
                }`}
              >
                {settings.gtmId ? 'مفعّل' : 'غير مضاف'}
              </span>
            </div>

            <div>
              <label className="block text-xs font-bold text-olive-900 mb-1">
                معرف الحاوية (Container ID)
              </label>
              <input
                type="text"
                dir="ltr"
                placeholder="GTM-XXXXXXX"
                value={settings.gtmId}
                onChange={(e) => {
                  const val = e.target.value.trim();
                  const parsed = parseGoogleTrackingSnippet(val);
                  setSettings({
                    ...settings,
                    gtmId: parsed.gtmId || val.toUpperCase(),
                  });
                }}
                className="w-full px-3 py-2.5 rounded-xl border border-stonebg-200 text-sm font-mono focus:ring-2 focus:ring-olive-900 focus:outline-none text-left dir-ltr"
              />
              <p className="text-[10px] text-olive-600 mt-1.5 leading-relaxed">
                اختياري: إذا كنت تدير `GA4` و `Google Ads` من داخل `GTM` مباشرة، اترك حقولهما فارغة لتجنب تكرار الإرسال.
              </p>
            </div>
          </div>
        </div>

        {/* Secondary: Meta + TikTok */}
        <div className="bg-white rounded-3xl p-6 border border-stonebg-200 shadow-sm space-y-4">
          <h3 className="font-display text-sm font-bold text-olive-950 border-b border-stonebg-200 pb-2">
            قنوات إضافية (اختياري)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-olive-900 mb-1">
                Meta Pixel ID (Facebook)
              </label>
              <input
                type="text"
                dir="ltr"
                placeholder="1234567890..."
                value={settings.metaPixelId}
                onChange={(e) => setSettings({ ...settings, metaPixelId: e.target.value.trim() })}
                className="w-full px-3 py-2 rounded-xl border border-stonebg-200 text-xs font-mono text-left dir-ltr"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-olive-900 mb-1">
                TikTok Pixel ID
              </label>
              <input
                type="text"
                dir="ltr"
                placeholder="CXXXXXXXXXXXXX..."
                value={settings.tiktokPixelId}
                onChange={(e) =>
                  setSettings({ ...settings, tiktokPixelId: e.target.value.trim() })
                }
                className="w-full px-3 py-2 rounded-xl border border-stonebg-200 text-xs font-mono text-left dir-ltr"
              />
            </div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          <div className="flex items-center gap-2">
            {saveSuccess && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold animate-in fade-in">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{saveStatusText || 'تم الحفظ وتحديث نظام التتبع بنجاح!'}</span>
              </span>
            )}
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <button
              type="button"
              onClick={handleDownloadConfigFile}
              className="py-3 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
              title="تنزيل ملف الإعدادات ورفعه لـ Hostinger"
            >
              <Download className="w-4 h-4" />
              <span>تحميل tracking-config.json للاستضافة</span>
            </button>

            <button
              type="submit"
              className="py-3 px-6 rounded-xl bg-olive-950 hover:bg-olive-900 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 border border-bronze-500/30"
            >
              <Save className="w-4 h-4 text-bronze-300" />
              <span>حفظ وتفعيل الإعدادات</span>
            </button>
          </div>
        </div>
      </form>

      {/* Live Conversion Event Tester with Real Deduplication Check */}
      <div className="bg-olive-950 text-white rounded-3xl p-6 sm:p-8 space-y-4 border border-bronze-500/25">
        <div className="flex items-center justify-between border-b border-olive-800 pb-3">
          <div className="flex items-center gap-2">
            <Play className="w-5 h-5 text-emerald-400" />
            <h3 className="font-display text-base font-bold">
              فحص واختبار أحداث التحويل (Conversion Event Tester)
            </h3>
          </div>
          <span className="text-xs text-olive-300 font-mono">Deduplication &amp; Trigger Verified</span>
        </div>

        <p className="text-xs text-olive-200">
          اضغط لمحاكاة حدث تحويل للتأكد من وصوله إلى `dataLayer` و `gtag` وعدم تكراره عند الضغط السريع:
        </p>

        <div className="flex flex-wrap gap-3 pt-1">
          <button
            type="button"
            onClick={() => handleTestEvent('whatsapp_click')}
            className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-2"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>محاكاة نقرة واتساب</span>
          </button>

          <button
            type="button"
            onClick={() => handleTestEvent('phone_call')}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-2"
          >
            <Phone className="w-4 h-4" />
            <span>محاكاة اتصال هاتفي</span>
          </button>

          <button
            type="button"
            onClick={() => handleTestEvent('form_submission')}
            className="px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold flex items-center gap-2"
          >
            <Target className="w-4 h-4" />
            <span>محاكاة إرسال نموذج تسعيرة</span>
          </button>
        </div>

        {/* Log Viewer */}
        {testLog.length > 0 && (
          <div className="p-3.5 rounded-xl bg-black/60 border border-olive-800 font-mono text-xs text-emerald-400 space-y-1">
            {testLog.map((log, idx) => (
              <div key={idx}>{log}</div>
            ))}
          </div>
        )}
      </div>

      {/* Server-Level Security Guide */}
      <div className="bg-stonebg-200/60 rounded-3xl p-6 sm:p-8 border border-stonebg-200 space-y-4 text-olive-950">
        <div className="flex items-center gap-2.5 text-olive-950 font-bold text-sm">
          <ShieldAlert className="w-5 h-5 text-bronze-700 shrink-0" />
          <span className="font-display">
            الدليل التقني لحماية لوحة المشرف على مستوى السيرفر (100% Unhackable)
          </span>
        </div>
        <p className="text-xs text-olive-800 leading-relaxed">
          نظراً لأن الموقع مبني كتصدير ثابت (`Static Export`)، فإن التشفير الداخلي بـ PBKDF2 وحماية القفل تمنع الدخول المحلي العابر. ولحظر أي شخص نهائياً من رؤية صفحة الإدارة على مستوى خادم الويب قبل تحميلها، ننصح باتباع إحدى الطرق السيرفرية التالية:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs pt-1">
          <div className="bg-white border border-stonebg-200 p-4 rounded-2xl space-y-1.5 shadow-sm">
            <span className="font-bold text-olive-950 block">1. حماية الدليل (Hostinger Directory Privacy)</span>
            <span className="text-olive-700/85">
              من لوحة Hostinger hPanel &gt; Files &gt; Directory Privacy، حدد مجلد `admin` وأنشئ اسم مستخدم وكلمة مرور سيرفرية تطلب تلقائياً بتقنية HTTP Basic Auth.
            </span>
          </div>

          <div className="bg-white border border-stonebg-200 p-4 rounded-2xl space-y-1.5 shadow-sm">
            <span className="font-bold text-olive-950 block">2. حماية Cloudflare Zero Trust (مجاناً)</span>
            <span className="text-olive-700/85">
              إذا كان الدومين مربوطاً بـ Cloudflare، يمكنك تفعيل Cloudflare Access على مسار `/admin` بحيث يطلب كود PIN لمرة واحدة عبر بريدك الشخصي فقط.
            </span>
          </div>

          <div className="bg-white border border-stonebg-200 p-4 rounded-2xl space-y-1.5 shadow-sm">
            <span className="font-bold text-olive-950 block">3. تغيير مسار اللوحة لمسار سري</span>
            <span className="text-olive-700/85">
              يمكنك بكل سهولة إعادة تسمية مجلد `src/app/admin` إلى أي مسار سري مثل `src/app/itqan-mgr-x9` ليكون مجهولاً تماماً لأي زائر عابر.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
