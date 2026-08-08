"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Mail, Phone, MapPin, Clock, ArrowRight,
  MessageSquare, Send, Award, CheckCircle,
  Globe, Shield, Star, Zap,
  ArrowUp
} from "lucide-react";
import { CONTACT_INFO, SERVICES } from "@/lib/data";
import { useLanguage } from "./LanguageProvider";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { language, setLanguage, t, isRtl } = useLanguage();
  const [logoError, setLogoError] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setTimeout(() => { setEmail(""); setSubmitted(false); }, 4000);
  };

  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const navLinks = [
    { href: "/", label: t("nav_home") },
    { href: "/services", label: t("nav_services") },
    { href: "/about", label: t("nav_about") },
    { href: "/portfolio", label: t("nav_portfolio") },
    { href: "/pricing", label: t("nav_pricing") },
    { href: "/contact", label: t("nav_contact") },
  ];

  const legalLinks = [
    { href: "/privacy-policy", label: language === "ar" ? "سياسة الخصوصية" : "Privacy Policy" },
    { href: "/terms-of-service", label: language === "ar" ? "شروط الاستخدام" : "Terms of Service" },
  ];

  const stats = [
    { value: "150+", label: language === "ar" ? "مشروع ناجح" : "Projects Delivered" },
    { value: "98%", label: language === "ar" ? "رضا العملاء" : "Client Satisfaction" },
    { value: "3.8x", label: language === "ar" ? "متوسط عائد الإعلانات" : "Avg. ROAS" },
    { value: "5+", label: language === "ar" ? "سنوات خبرة" : "Years Experience" },
  ];

  return (
    <footer className="relative bg-bg overflow-hidden" dir={isRtl ? "rtl" : "ltr"}>
      {/* ── Luxurious Glowing Divider at the Top ── */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-accent/35 to-transparent" />
      <div className="absolute top-0 left-1/4 right-1/4 h-[12px] bg-accent/15 blur-md pointer-events-none rounded-full" />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(212,175,55,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(212,175,55,0.015)_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none opacity-60" />

      {/* ── Ambient background glows ── */}
      <div className="absolute bottom-0 left-1/4 w-[800px] h-[400px] bg-accent/5 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-accent/4 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-blue-900/8 rounded-full blur-[120px] pointer-events-none" />

      {/* ── TOP STATS BAR (Premium design with cards) ── */}
      <div className="border-b border-accent/8 bg-[#030712]/90 relative z-10 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {stats.map((s, i) => (
              <div
                key={i}
                className="relative group text-center py-5 px-3 rounded-2xl bg-gradient-to-b from-[#0C1525]/30 to-transparent border border-accent/0 hover:border-accent/12 hover:from-[#0C1525]/80 hover:to-[#0C1525]/30 transition-all duration-500 shadow-[inset_0_1px_2px_rgba(255,255,255,0.02)]"
              >
                <div className="text-3xl sm:text-4xl font-extrabold text-gold-gradient mb-2 drop-shadow-[0_2px_8px_rgba(212,175,55,0.15)] group-hover:scale-105 transition-transform duration-300">
                  {s.value}
                </div>
                <div className="text-slate-400 text-[10px] sm:text-xs uppercase tracking-widest font-bold transition-colors group-hover:text-slate-200">
                  {s.label}
                </div>
                {/* Micro glow on hover */}
                <div className="absolute inset-0 rounded-2xl bg-accent/[0.01] opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-500 pointer-events-none" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── MAIN FOOTER BODY ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 relative z-10">

        {/* ── ROW 1: Brand + Newsletter ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pb-14 border-b border-accent/8 mb-14">

          {/* Brand Column */}
          <div className="space-y-6 max-w-md">
            <Link href="/" className="inline-block group">
              {!logoError ? (
                <Image
                  src="/arkan.png"
                  alt="Arkan Digital"
                  width={220}
                  height={80}
                  className="h-20 w-auto object-contain drop-shadow-[0_0_15px_rgba(212,175,55,0.15)] group-hover:drop-shadow-[0_0_30px_rgba(212,175,55,0.4)] transition-all duration-300"
                  onError={() => setLogoError(true)}
                />
              ) : (
                <span className="text-2xl font-black tracking-wider uppercase text-white">
                  ARKAN <span className="text-accent">DIGITAL</span>
                </span>
              )}
            </Link>

            <p className={`text-slate-400 text-sm leading-relaxed ${isRtl ? "text-right" : "text-left"}`}>
              {language === "ar"
                ? "وكالة تسويق رقمي متكاملة من فلسطين نساعد المشاريع والعلامات التجارية على النمو من خلال إعلانات مدفوعة احترافية، مواقع استثنائية، وإدارة سوشيال ميديا فعّالة."
                : "A full-service digital marketing agency from Palestine helping businesses and brands grow through high-ROI ads, exceptional websites, and strategic social media management."}
            </p>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-2">
              {[
                { icon: Shield, label: "Google Partner" },
                { icon: Star, label: "Meta Business" },
                { icon: Zap, label: "HubSpot Agency" },
              ].map((badge, i) => {
                const Icon = badge.icon;
                return (
                  <div
                    key={i}
                    className="flex items-center gap-1.5 bg-[#0C1525]/80 border border-accent/12 hover:border-accent/40 hover:bg-[#0f1a2c] rounded-full px-3 py-1.5 transition-all duration-300 shadow-[0_0_8px_rgba(212,175,55,0.02)] hover:shadow-[0_0_12px_rgba(212,175,55,0.12)] group"
                  >
                    <Icon className="w-3.5 h-3.5 text-accent group-hover:scale-110 transition-transform duration-300" />
                    <span className="text-[10px] font-bold text-slate-300 group-hover:text-white transition-colors">
                      {badge.label}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Social Media */}
            <div className="flex items-center gap-3.5">
              <a
                href="https://www.facebook.com/profile.php?id=61591053370129"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full border border-accent/15 flex items-center justify-center text-slate-400 hover:text-blue-500 hover:border-blue-500/30 hover:bg-blue-500/5 transition-all duration-300 shadow-[0_0_10px_rgba(212,175,55,0.03)] hover:shadow-[0_0_18px_rgba(59,130,246,0.35)]"
              >
                <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/arkan.digital/"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full border border-accent/15 flex items-center justify-center text-slate-400 hover:text-pink-500 hover:border-pink-500/30 hover:bg-pink-500/5 transition-all duration-300 shadow-[0_0_10px_rgba(212,175,55,0.03)] hover:shadow-[0_0_18px_rgba(236,72,153,0.35)]"
              >
                <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/ARKANDIJITAL"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full border border-accent/15 flex items-center justify-center text-slate-400 hover:text-sky-500 hover:border-sky-500/30 hover:bg-sky-500/5 transition-all duration-300 shadow-[0_0_10px_rgba(212,175,55,0.03)] hover:shadow-[0_0_18px_rgba(14,165,233,0.35)]"
              >
                <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a
                href={`https://wa.me/${CONTACT_INFO.whatsappNumber.replace(/\D/g, "")}`}
                aria-label="WhatsApp"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-accent/15 flex items-center justify-center text-slate-400 hover:text-green-500 hover:border-green-500/30 hover:bg-green-500/5 transition-all duration-300 shadow-[0_0_10px_rgba(212,175,55,0.03)] hover:shadow-[0_0_18px_rgba(34,197,94,0.35)]"
              >
                <MessageSquare className="w-4.5 h-4.5" />
              </a>
            </div>
          </div>

          {/* Newsletter Column */}
          <div className={`space-y-4 lg:max-w-md w-full ${isRtl ? "lg:mr-auto" : "lg:ml-auto"}`}>
            <div>
              <span className="text-[10px] uppercase font-extrabold tracking-widest text-accent block mb-1">
                {language === "ar" ? "ابق على اطلاع" : "Stay Informed"}
              </span>
              <h4 className={`text-xl font-bold text-white ${isRtl ? "text-right" : "text-left"}`}>
                {language === "ar" ? "احصل على أحدث رؤى التسويق الرقمي" : "Get the latest digital marketing insights"}
              </h4>
              <p className={`text-slate-400 text-xs mt-2 ${isRtl ? "text-right" : "text-left"}`}>
                {language === "ar"
                  ? "نشرة شهرية مجانية. لا بريد عشوائي. يمكنك إلغاء الاشتراك في أي وقت."
                  : "Free monthly newsletter. No spam. Unsubscribe anytime."}
              </p>
            </div>

            {submitted ? (
              <div className="bg-accent/8 border border-accent/25 text-accent p-4 rounded-2xl text-sm flex items-center gap-2 shadow-[0_0_15px_rgba(212,175,55,0.1)]">
                <CheckCircle className="w-5 h-5 shrink-0 text-accent animate-pulse" />
                <span>{language === "ar" ? "شكراً! سيتم التواصل معك قريباً." : "Thank you! We'll be in touch soon."}</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2 max-w-md relative group/form" suppressHydrationWarning>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={language === "ar" ? "بريدك الإلكتروني..." : "Your email address..."}
                  className={`w-full bg-card border border-accent/15 focus:border-accent/40 focus:bg-[#0e192c] rounded-full py-3.5 text-fg text-sm focus:outline-none transition-all duration-300 shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)] ${isRtl ? "text-right pl-16 pr-6" : "text-left pr-16 pl-6"}`}
                  required
                  suppressHydrationWarning
                />
                <button
                  type="submit"
                  className={`absolute top-1.5 bottom-1.5 bg-gold-gradient hover:opacity-95 text-[#090D1A] px-5 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer shadow-[0_2px_10px_rgba(212,175,55,0.2)] hover:shadow-[0_2px_15px_rgba(212,175,55,0.45)] group-hover/form:scale-[1.02] ${isRtl ? "left-1.5" : "right-1.5"}`}
                >
                  <Send className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                </button>
              </form>
            )}

            {/* WhatsApp CTA */}
            <div className="bg-card bg-opacity-60 hover:bg-card border border-green-500/10 hover:border-green-500/25 rounded-2xl p-4.5 flex flex-col sm:flex-row items-start sm:items-center gap-3.5 transition-all duration-350 shadow-[0_4px_20px_rgba(0,0,0,0.15)] group/wa">
              <div className="w-11 h-11 rounded-xl bg-green-500/8 border border-green-500/12 flex items-center justify-center shrink-0 group-hover/wa:bg-green-500/12 transition-colors">
                <MessageSquare className="w-5 h-5 text-green-400 group-hover/wa:scale-110 transition-transform duration-300" />
              </div>
              <div className={`flex-1 ${isRtl ? "text-right" : "text-left"}`}>
                <p className="text-white text-xs font-extrabold tracking-wide group-hover/wa:text-green-300 transition-colors">{language === "ar" ? "تواصل معنا فوراً على واتساب" : "Chat instantly on WhatsApp"}</p>
                <p className="text-slate-400 text-[10px] mt-0.5">{CONTACT_INFO.whatsappNumber}</p>
              </div>
              <a
                href={CONTACT_INFO.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500/15 border border-green-500/25 hover:bg-green-500 hover:text-slate-950 text-green-400 text-[10px] font-extrabold px-4.5 py-2 rounded-full transition-all duration-300 shrink-0 cursor-pointer shadow-[0_2px_8px_rgba(34,197,94,0.15)] hover:shadow-[0_2px_15px_rgba(34,197,94,0.4)]"
              >
                {language === "ar" ? "ابدأ المحادثة" : "Start Chat"}
              </a>
            </div>
          </div>
        </div>

        {/* ── ROW 2: Links Grid ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 pb-14 border-b border-accent/8 mb-12">

          {/* Navigation */}
          <div className="space-y-5">
            <h5 className={`text-white font-bold text-[11px] uppercase tracking-widest relative pl-3 ${isRtl ? "border-r-2 border-l-0 pr-3 pl-0 text-right" : "border-l-2"} border-accent`}>
              {language === "ar" ? "روابط سريعة" : "Quick Links"}
            </h5>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-accent text-xs transition-all duration-300 flex items-center gap-1.5 group"
                  >
                    <ArrowRight
                      className={`w-2.5 h-2.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-accent ${isRtl ? "rotate-180 group-hover:translate-x-0 translate-x-1" : ""}`}
                    />
                    <span className={`transition-transform duration-300 group-hover:${isRtl ? "-translate-x-1" : "translate-x-1"}`}>
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-5">
            <h5 className={`text-white font-bold text-[11px] uppercase tracking-widest relative pl-3 ${isRtl ? "border-r-2 border-l-0 pr-3 pl-0 text-right" : "border-l-2"} border-accent`}>
              {language === "ar" ? "خدماتنا" : "Services"}
            </h5>
            <ul className="space-y-2.5">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/services/${s.id}`}
                    className="text-slate-400 hover:text-accent text-xs transition-all duration-300 flex items-center gap-1.5 group"
                  >
                    <ArrowRight
                      className={`w-2.5 h-2.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-accent ${isRtl ? "rotate-180 group-hover:translate-x-0 translate-x-1" : ""}`}
                    />
                    <span className={`transition-transform duration-300 group-hover:${isRtl ? "-translate-x-1" : "translate-x-1"}`}>
                      {language === "ar" ? s.arabicTitle : s.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-5">
            <h5 className={`text-white font-bold text-[11px] uppercase tracking-widest relative pl-3 ${isRtl ? "border-r-2 border-l-0 pr-3 pl-0 text-right" : "border-l-2"} border-accent`}>
              {language === "ar" ? "تواصل معنا" : "Contact"}
            </h5>
            <ul className="space-y-3.5">
              <li className="flex items-start gap-2.5">
                <Mail className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                <a href={`mailto:${CONTACT_INFO.email}`} className="text-slate-400 hover:text-accent text-xs transition-colors break-all">{CONTACT_INFO.email}</a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                <a href={`tel:${CONTACT_INFO.phone}`} className="text-slate-400 hover:text-accent text-xs transition-colors">{CONTACT_INFO.phone}</a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                <span className="text-slate-400 text-xs">{language === "ar" ? "فلسطين 🇵🇸" : "Palestine 🇵🇸"}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                <span className="text-slate-400 text-xs">{language === "ar" ? "السبت – الخميس: 9ص – 6م" : "Sat–Thu: 9AM – 6PM"}</span>
              </li>
            </ul>
          </div>

          {/* Accreditation */}
          <div className="space-y-5">
            <h5 className={`text-white font-bold text-[11px] uppercase tracking-widest relative pl-3 ${isRtl ? "border-r-2 border-l-0 pr-3 pl-0 text-right" : "border-l-2"} border-accent`}>
              {language === "ar" ? "شراكاتنا واعتمادنا" : "Certifications"}
            </h5>
            <div className="space-y-3">
              {[
                { name: "Google Partner", desc: language === "ar" ? "معتمد في إعلانات البحث" : "Certified Search & Ads" },
                { name: "Meta Business", desc: language === "ar" ? "مدير إعلانات معتمد" : "Authorized Ad Manager" },
                { name: "HubSpot Agency", desc: language === "ar" ? "إدارة CRM والأتمتة" : "CRM & Marketing Hub" },
              ].map((badge, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 bg-card bg-opacity-60 border border-accent/10 hover:border-accent/30 hover:bg-card rounded-xl p-3 transition-all duration-300 shadow-[inset_0_1px_2px_rgba(255,255,255,0.01)] hover:shadow-[0_4px_20px_rgba(0,0,0,0.4)] group"
                >
                  <div className="w-8 h-8 rounded-lg bg-accent/5 flex items-center justify-center shrink-0 group-hover:bg-accent/10 transition-colors">
                    <Award className="w-4.5 h-4.5 text-accent group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div className={isRtl ? "text-right" : "text-left"}>
                    <span className="text-[10px] uppercase font-extrabold text-slate-200 block tracking-wider group-hover:text-white transition-colors">{badge.name}</span>
                    <span className="text-[9px] text-slate-400 block mt-0.5 group-hover:text-slate-350 transition-colors">{badge.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── BOTTOM BAR: Copyright + Language + Legal ── */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-t border-accent/8 pt-8 relative">

          {/* Utility CSS classes are defined in globals.css */}
          <div className="flex items-center gap-4">
            <p className="text-slate-500 text-[11px]">
              {language === "ar"
                ? `© ${currentYear} أركان ديجيتال · جميع الحقوق محفوظة · فلسطين`
                : `© ${currentYear} Arkan Digital · All rights reserved · Palestine`}
            </p>
            <button
              onClick={scrollToTop}
              title={language === "ar" ? "العودة للأعلى" : "Back to top"}
              className="w-7 h-7 rounded-full border border-accent/15 hover:border-accent bg-card hover:bg-accent/10 text-slate-500 hover:text-accent flex items-center justify-center transition-all duration-300 cursor-pointer group shadow-[0_0_5px_rgba(212,175,55,0.02)] hover:shadow-[0_0_12px_rgba(212,175,55,0.25)]"
            >
              <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
            </button>
          </div>

          {/* ── PREMIUM LANGUAGE & THEME SWITCHERS ── */}
          <div className="flex items-center gap-4">
            {/* Language Switcher */}
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-accent/80" />
              <div className="flex items-center bg-card bg-opacity-90 border border-accent/18 rounded-full p-1 gap-1">
                {(["en", "ar"] as const).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-300 cursor-pointer ${language === lang
                        ? "bg-gold-gradient text-[#090D1A] shadow-[0_0_12px_rgba(212,175,55,0.3)]"
                        : "text-slate-400 hover:text-white"
                      }`}
                  >
                    {lang === "en" ? "English" : "العربية"}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Legal links */}
          <div className="flex items-center gap-4">
            {legalLinks.map((l) => (
              <Link key={l.href} href={l.href} className="text-slate-500 hover:text-accent text-[11px] transition-colors font-medium">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
