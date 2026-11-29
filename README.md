# مؤسسة لمسة إتقان للمقاولات العامة | Lamsat Itqan General Contracting Est.

موقع تعريفي وتسويقي متكامل لـ **مؤسسة لمسة إتقان للمقاولات العامة** في مدينة **الرياض**، مبني باستخدام `Next.js 14` (`App Router` + `Static HTML Export`) و `TypeScript` و `Tailwind CSS`، ومجهز بالكامل لحملات `Google Ads` وتحليلات `Google Analytics 4` وأرشفة `Google Search Console`.

---

## 📸 لقطات شاشة من الموقع (`Screenshots`)

> ملاحظة: مجلد `docs/screenshots/` مخصص للتوثيق على `GitHub` فقط ولا يدخل نهائياً ضمن ملفات الإنتاج النهائية في مجلد `out/` عند البناء (`npm run build`).

<table>
  <tr>
    <td align="center">
      <img src="docs/screenshots/01-home-hero.jpg" width="210" alt="الواجهة الرئيسية - مؤسسة لمسة إتقان" />
      <br />
      <sub><b>الواجهة الرئيسية والهيرو</b></sub>
    </td>
    <td align="center">
      <img src="docs/screenshots/02-mobile-menu.jpg" width="210" alt="القائمة الجانبية للجوال" />
      <br />
      <sub><b>القائمة الجانبية للجوال</b></sub>
    </td>
    <td align="center">
      <img src="docs/screenshots/03-services-cards.jpg" width="210" alt="بطاقات الخدمات المتخصصة" />
      <br />
      <sub><b>بطاقات الخدمات الست</b></sub>
    </td>
    <td align="center">
      <img src="docs/screenshots/04-quote-contact.jpg" width="210" alt="نموذج طلب التسعيرة والواتساب" />
      <br />
      <sub><b>نموذج التسعيرة والواتساب</b></sub>
    </td>
  </tr>
</table>

---

## 🌟 نظرة عامة ومميزات الموقع

- **الهوية البصرية الفاخرة (`Dark Luxury Olive & Brushed Bronze`):**
  - الزيتوني الملكي الداكن (`#0D1611`، `#17261E`)، البرونزي الذهبي (`#CCA156`، `#DAB97A`)، وخلفية الحجر الفاتح (`#FAF9F6`).
  - خطوط عربية احترافية: `Tajawal` للعناوين و `IBM Plex Sans Arabic` للنصوص.
- **نطاق التنفيذ والتواصل المباشر:**
  - تغطية مخصصة لمدينة **الرياض** وضواحيها (شمال، شرق، وسط، غرب، جنوب الرياض، والدرعية).
  - رقم الجوال والواتساب الرسمي: `055 954 0170` (`+966559540170`) مع مكون `<LtrPhone />` لتثبيت عرض الأرقام من اليسار لليمين (`dir-ltr`) دون تشويه ثنائي الاتجاه.
- **الخدمات الست المتخصصة:**
  1. `دهانات` (`/services/paints-coatings/`)
  2. `عوازل` (`/services/insulation-waterproofing/`)
  3. `ديكورات` (`/services/decorations-interiors/`)
  4. `ترميم` (`/services/renovation-restoration/`)
  5. `بناء مجالس` (`/services/majlis-construction/`)
  6. `سواتر ومظلات` (`/services/shades-screens/`)
- **تصميم متجاوب بالكامل (`Responsive UI`):**
  - بطاقات خدمات أفقية متساوية الارتفاع (`ServiceCard`) على الجوال والتابلت والكمبيوتر.
  - عرض الصور بتقنية **الإطار المزدوج بدون قص** (`object-contain` + خلفية ضبابية محيطية `blur-xl`/`blur-2xl`) للحفاظ على كافة تفاصيل الصور الطولية والعرضية والمربعة بدقة كاملة.
  - معرض مشاريع تفاعلي بعرض الصفحة الكامل (`ProjectCarousel`) يضم `49` صورة مصنفة مع تشغيل تلقائي، شريط مصغرات، ونافذة تكبير (`Lightbox`).
  - شريط علوي ذكي (`sticky`) وقائمة جانبية أنيقة للهواتف، وتبويبات منظمة في صفحات الخدمات (`2x2 Grid` على الجوال).
  - نموذج طلب تسعيرة مباشر (`QuoteForm`) يجهّز بيانات العميل ويرسلها إلى الواتساب مع زر متابعة احتياطي للهواتف.

---

## 📊 منظومة إعلانات جوجل والتحليلات (`/admin`)

يضم الموقع لوحة تحكم متكاملة على المسار `/admin` (مستبعدة من محركات البحث عبر `robots: noindex` و `robots.txt`):

- **أدوات جوجل المدعومة:**
  - `Google Search Console` (`GSC`): حقن رمز التحقق تلقائياً في `<meta name="google-site-verification" />` وبناءً وخادمياً.
  - `Google Analytics 4` (`GA4`): تتبع زيارات الصفحات (`page_view`) بدون تكرار أثناء التنقل.
  - `Google Ads Conversions`: تتبع التحويلات (`generate_lead` و `conversion`) مع دعم ملصق افتراضي أو ملصقات مخصصة لكل من نقرات الواتساب، المكالمات الهاتفية، وإرسال نموذج التسعيرة.
  - `Google Tag Manager` (`GTM`): دعم حاوية `GTM` مع الترتيب الرسمي لدفع `gtm.start` ووسم `noscript` (اختياري).
  - دعم اختياري لـ `Meta Pixel` و `TikTok Pixel`.
- **مزايا ذكية وأمنية:**
  - مستخرج ذكي للأكواد (`parseGoogleTrackingSnippet`) وتنظيف تلقائي للمدخلات (`normalizeTrackingConfig`).
  - التقاط وحفظ معاملات التتبع الإعلانية (`GCLID`، `GBRAID`، `WBRAID`، `UTM`) طوال الجلسة.
  - منع تكرار احتساب التحويل خلال `2.5` ثانية (`Event Deduplication`).
  - حماية لوحة المشرف بتشفير `PBKDF2` (`SHA-256`)، قفل مؤقت عند فشل المحاولات المتكررة، جلسة مرتبطة بالمتصفح (`sessionStorage`)، ومهلة خمول `15` دقيقة.
  - **الحفظ المباشر على استضافة `Hostinger` (`PHP`):** عبر ملف `public/save-tracking.php` الذي يحفظ التعديلات مباشرة في `tracking-config.json` ويحقن رمز التحقق في `index.html` على السيرفر ليصل لجميع الزوار فوراً.

---

## 🔍 تحسين محركات البحث والبيانات الوصفية (`SEO & Metadata`)

- بيانات `Metadata` و `OpenGraph` و `Twitter Cards` و `Canonical URLs` مخصصة للصفحة الرئيسية ولكل صفحة خدمة بالرياض مع صورها المعتمدة.
- بيانات مهيكلة (`JSON-LD`) من نوع `HomeAndConstructionBusiness` مرتبطة بنطاق مدينة الرياض (`Riyadh`) والخدمات الست.
- ملف تطبيق الويب `public/manifest.json`، وملف `public/sitemap.xml`، وملف `public/robots.txt`.
- أيقونات متكاملة محدثة (`public/favicon.ico`، `public/icon.png`، `public/images/icon.png`).

---

## 📁 هيكل المشروع (`Project Structure`)

```text
├── docs/
│   └── screenshots/                  # لقطات شاشة التوثيق (للعرض في GitHub فقط ولا تدخل في out/)
├── public/
│   ├── images/
│   │   ├── icon.png                  # شعار المؤسسة (512x512)
│   │   └── services/                 # مجلدات صور الخدمات الست (49 صورة)
│   ├── favicon.ico                   # أيقونة التبويب متعددة المقاسات
│   ├── icon.png                      # أيقونة الموقع والـ OpenGraph
│   ├── manifest.json                 # إعدادات PWA / Web Manifest
│   ├── robots.txt                    # قواعد فهرسة محركات البحث
│   ├── save-tracking.php             # سكربت حفظ إعدادات التتبع على Hostinger
│   ├── sitemap.xml                   # خريطة الموقع لمحركات البحث
│   └── tracking-config.json          # الإعدادات الافتراضية للتتبع
├── src/
│   ├── app/
│   │   ├── admin/                    # لوحة تحكم المشرف وإعدادات التتبع
│   │   ├── contact/                  # صفحة التواصل وتغطية أحياء الرياض والأسئلة الشائعة
│   │   ├── services/                 # صفحة كافة الخدمات + 6 مسارات تفصيلية للخدمات
│   │   ├── globals.css               # الأنماط العامة والاتجاه RTL والحركات
│   │   ├── layout.tsx                # التخطيط الرئيسي، Metadata، Viewport، و JSON-LD
│   │   ├── not-found.tsx             # صفحة 404 مخصصة
│   │   └── page.tsx                  # الصفحة الرئيسية
│   ├── components/
│   │   ├── BrandLogo.tsx             # مكوّن الشعار
│   │   ├── FloatingActions.tsx       # أزرار الاتصال والواتساب والعودة للأعلى العائمة
│   │   ├── Footer.tsx                # التذييل وبيانات التواصل وحقوق المطور
│   │   ├── Header.tsx                # الهيدر الثابت وقائمة التنقل والهواتف
│   │   ├── LtrPhone.tsx              # تنسيق أرقام الهواتف باتجاه LTR
│   │   ├── ProjectCarousel.tsx       # كارسول المعرض الكامل مع Lightbox
│   │   ├── QuoteForm.tsx             # نموذج طلب التسعيرة المرتبط بالواتساب
│   │   ├── ServiceCard.tsx           # بطاقة الخدمة الأفقية الموحدة الارتفاع
│   │   ├── ServicePageContent.tsx    # قالب تفاصيل الخدمة والمعرض والتبويبات
│   │   ├── ServiceVisual.tsx         # عرض الصور المزدوج بدون قص
│   │   ├── TrackingProvider.tsx      # محرك حقن وسوم التتبع وإرسال التحويلات
│   │   └── WhatsAppIcon.tsx          # أيقونة الواتساب
│   ├── config/
│   │   └── tracking.ts               # أنواع ودوال تنظيف واستخراج معرفات التتبع
│   └── data/
│       ├── companyInfo.ts            # بيانات المؤسسة والمطور المعتمدة
│       └── servicesData.ts           # بيانات ومواصفات وصور الخدمات الست
├── next.config.mjs                   # إعداد التصدير الثابت (output: 'export')
├── package.json
└── tailwind.config.ts
```

---

## 💻 التشغيل المحلي والبناء (`Development & Build`)

```bash
# 1. تثبيت الحزم
npm install

# 2. تشغيل خادم التطوير المحلي
npm run dev

# 3. بناء النسخة الثابتة النهائية للإنتاج (تُصدّر في مجلد out/)
npm run build
```

افتح المتصفح محلياً على:
```text
http://localhost:3000
```

---

## 📦 الرفع والتحديث على استضافة `Hostinger`

المشروع مهيأ للتصدير الثابت الكامل (`output: 'export'`) ولا يتطلب تشغيل `Node.js` على الاستضافة:

1. نفّذ أمر البناء `npm run build` لإنتاج مجلد `out/`.
2. اضغط **المحتويات الداخلية** لمجلد `out/` في ملف `ZIP` واحد.
3. من لوحة `Hostinger hPanel` > `File Manager` > `public_html`:
   - عند التحديث، احتفظ بـ `.htaccess` وملفي `tracking-config.json` و `.htadmin_hash` إن كنت قد ضبطت إعداداتك في `/admin` مسبقاً، واحذف بقية الملفات القديمة لتجنب تعارض ملفات `_next/` أو الصور القديمة.
   - ارفع ملف الـ `ZIP` وفك ضغطه مباشرة داخل `public_html` ثم احذف ملف الـ `ZIP`.
4. نفّذ `Purge Cache` من `hPanel` إذا كان الكاش مفعلاً.

---

## 📞 بيانات التواصل والتطوير

- **الجهة المالكة:** مؤسسة لمسة إتقان للمقاولات العامة (`Lamsat Itqan General Contracting Est.`)
- **النطاق الجغرافي:** مدينة الرياض، المملكة العربية السعودية
- **الهاتف والواتساب:** `055 954 0170` (`+966559540170`)
- **التصميم والتطوير:** `Designed & Developed by` [`MULTI CREATIVES`](https://multi-creative.vercel.app/) | `+967 779 628 873`
