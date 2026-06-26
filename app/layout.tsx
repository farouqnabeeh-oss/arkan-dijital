import type { Metadata } from "next";
import { Cairo, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
import { LanguageProvider } from "@/components/LanguageProvider";
import PremiumEffectsProvider from "@/components/PremiumEffectsProvider";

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
    images: [{ url: "/arkan.png", width: 512, height: 512, alt: "Arkan Digital" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arkan Digital | Premium Digital Marketing & Tech Solutions",
    description: "Scale your brand with high-converting ads, custom Next.js development, and robust SEO consulting.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${poppins.variable} ${cairo.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-accent/30 selection:text-accent">
        <LanguageProvider>
          <Navbar />
          <main className="flex-grow pt-24">
            <PremiumEffectsProvider>
              {children}
            </PremiumEffectsProvider>
          </main>
          <Footer />
          <Chatbot />
        </LanguageProvider>
      </body>
    </html>
  );
}
