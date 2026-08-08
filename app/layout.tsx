import type { Metadata } from "next";
import Script from "next/script";
import { Cairo, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { LanguageProvider } from "@/components/LanguageProvider";
import PremiumEffectsProvider from "@/components/PremiumEffectsProvider";

/* ─── Analytics IDs ───────────────────────────────────────────────
 * Replace these placeholders with your real IDs before going live.
 * GA4:   https://analytics.google.com  → Admin → Data Streams → Measurement ID (G-XXXXXXXXXX)
 * Meta:  https://business.facebook.com/events_manager → Pixel ID (numeric)
 * Leave empty ("") to disable a given script entirely.
 * ────────────────────────────────────────────────────────────── */
const GA_MEASUREMENT_ID = ""; // e.g. "G-XXXXXXXXXX"
const META_PIXEL_ID = ""; // e.g. "1234567890123456"

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Arkan Digital | Building Brands. Driving Growth.",
  description: "Arkan Digital is a premium digital marketing and technology agency in Palestine. We deliver high-ROI paid ads, web development, SEO, branding, and strategies.",
  keywords: ["Arkan Digital", "digital marketing agency", "Palestine marketing", "paid advertising", "Next.js web development", "SEO Palestine"],
  authors: [{ name: "Arkan Digital" }],
  icons: {
    icon: "/arkan.png",
    shortcut: "/arkan.png",
    apple: "/arkan.png",
  },
  openGraph: {
    title: "Arkan Digital | Premium Digital Marketing & Tech Solutions Agency",
    description: "Building Brands. Driving Growth. High-ROI paid marketing, custom web solutions, branding, and consulting.",
    url: "https://arkandigital.com",
    siteName: "Arkan Digital",
    locale: "en_US",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Arkan Digital — Digital Marketing, Web Development & Branding" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arkan Digital | Premium Digital Marketing & Tech Solutions",
    description: "Scale your brand with high-converting ads, custom Next.js development, and robust SEO consulting.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Arkan Digital",
    description: "Premium digital marketing and technology agency offering paid ads, web development, SEO, and branding services.",
    url: "https://arkandigital.com",
    logo: "https://arkandigital.com/arkan.png",
    image: "https://arkandigital.com/og-image.png",
    telephone: "+972599299812",
    email: "arkan.dijital26@gmail.com",
    areaServed: ["PS", "SA", "AE", "QA", "KW"],
    priceRange: "$$",
    sameAs: [] as string[],
  };

  return (
    <html
      lang="en"
      className={`dark ${poppins.variable} ${cairo.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-accent/30 selection:text-accent">
        {GA_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_MEASUREMENT_ID}');
              `}
            </Script>
          </>
        )}
        {META_PIXEL_ID && (
          <Script id="meta-pixel-init" strategy="afterInteractive">
            {`
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '${META_PIXEL_ID}');
              fbq('track', 'PageView');
            `}
          </Script>
        )}
        <LanguageProvider>
          <Navbar />
          <main className="flex-grow pt-24">
            <PremiumEffectsProvider>
              {children}
            </PremiumEffectsProvider>
          </main>
          <Footer />
          <Chatbot />
          <FloatingWhatsApp />
        </LanguageProvider>
      </body>
    </html>
  );
}
