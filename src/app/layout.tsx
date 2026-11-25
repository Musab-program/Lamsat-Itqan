import fs from "fs";
import path from "path";
import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import TrackingProvider from "@/components/TrackingProvider";
import { companyInfo } from "@/data/companyInfo";

export const viewport: Viewport = {
  themeColor: "#0D1611",
  width: "device-width",
  initialScale: 1,
};

function getBuildTimeGscVerification(): string | undefined {
  if (process.env.NEXT_PUBLIC_GSC_VERIFICATION) {
    return process.env.NEXT_PUBLIC_GSC_VERIFICATION;
  }
  try {
    const configPath = path.join(process.cwd(), "public", "tracking-config.json");
    if (fs.existsSync(configPath)) {
      const raw = fs.readFileSync(configPath, "utf8");
      const parsed = JSON.parse(raw);
      if (parsed?.googleSearchConsoleVerification) {
        return String(parsed.googleSearchConsoleVerification);
      }
    }
  } catch {
    // Ignore read/parse errors during build
  }
  return undefined;
}

export const metadata: Metadata = {
  metadataBase: new URL(companyInfo.domain),
  title: {
    default: "مؤسسة لمسة إتقان للمقاولات العامة | دهانات، عوازل، ديكورات، ترميم، بناء مجالس، سواتر ومظلات",
    template: "%s | مؤسسة لمسة إتقان للمقاولات العامة",
  },
  description:
    "مؤسسة لمسة إتقان للمقاولات العامة بالرياض. تنفيذ احترافي لأعمال الدهانات، العوازل، الديكورات، الترميم، بناء المجالس، والسواتر والمظلات في كافة أحياء الرياض بضمان معتمد.",
  keywords: [
    "مؤسسة لمسة إتقان للمقاولات",
    "لمسة إتقان للمقاولات العامة الرياض",
    "مقاولات عامة الرياض",
    "دهانات الرياض",
    "عوازل اسطح وخزانات الرياض",
    "عزل فوم بولي يوريثان الرياض",
    "ديكورات جبس بورد بديل خشب ورخام الرياض",
    "ترميم وصيانة مباني وفلل الرياض",
    "بناء مجالس الرياض",
    "سواتر ومظلات الرياض",
    "مقاول تشطيب وترميم الرياض",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico?v=2", sizes: "any" },
      { url: "/icon.png?v=2", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico?v=2",
    apple: [
      { url: "/icon.png?v=2", type: "image/png" },
    ],
  },
  authors: [{ name: companyInfo.fullName }],
  creator: companyInfo.developer.name,
  publisher: companyInfo.fullName,
  applicationName: companyInfo.fullName,
  category: "construction",
  alternates: {
    canonical: "/",
  },
  manifest: "/manifest.json",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "مؤسسة لمسة إتقان للمقاولات العامة والتشطيبات بالرياض",
    description: "تنفيذ أعمال الدهانات، العوازل، الديكورات، الترميم، بناء المجالس، والسواتر والمظلات في كافة أحياء الرياض.",
    url: companyInfo.domain,
    siteName: companyInfo.fullName,
    locale: "ar_SA",
    type: "website",
    images: [
      {
        url: "/icon.png",
        width: 512,
        height: 512,
        alt: companyInfo.fullName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "مؤسسة لمسة إتقان للمقاولات العامة والتشطيبات بالرياض",
    description: "تنفيذ أعمال الدهانات، العوازل، الديكورات، الترميم، بناء المجالس، والسواتر والمظلات في كافة أحياء الرياض.",
    images: ["/icon.png"],
  },
  verification: {
    google: getBuildTimeGscVerification(),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: companyInfo.fullName,
    alternateName: [companyInfo.name, "Lamsat Itqan General Contracting Est."],
    description: companyInfo.description,
    url: companyInfo.domain,
    image: `${companyInfo.domain}/icon.png`,
    logo: `${companyInfo.domain}/icon.png`,
    telephone: companyInfo.phone,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      addressCountry: "SA",
      addressRegion: "Riyadh",
      addressLocality: "Riyadh",
      streetAddress: "الرياض، المملكة العربية السعودية",
    },
    areaServed: {
      "@type": "City",
      name: "Riyadh",
    },
    openingHours: "Sa-Th 07:00-22:00",
    sameAs: [companyInfo.whatsappUrl],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "خدمات المقاولات العامة والتشطيبات",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "دهانات" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "عوازل" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "ديكورات" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "ترميم" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "بناء مجالس" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "سواتر ومظلات" } },
      ],
    },
  };

  return (
    <html lang="ar" dir="rtl">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased min-h-screen flex flex-col bg-stonebg-50 text-olive-950 selection:bg-olive-900 selection:text-white">
        <TrackingProvider>
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
          <FloatingActions />
        </TrackingProvider>
      </body>
    </html>
  );
}
