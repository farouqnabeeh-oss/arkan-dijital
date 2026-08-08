"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ChevronDown,
  Megaphone,
  TrendingUp,
  Search,
  Code,
  Layers,
  Briefcase,
  Users,
  DollarSign,
  FolderGit,
  ArrowRight,
  Globe,
} from "lucide-react";
import { SERVICES, CONTACT_INFO } from "@/lib/data";
import { useLanguage } from "./LanguageProvider";
import CTAButton from "./CTAButton";

const SERVICE_ICONS: Record<string, React.ComponentType<any>> = {
  Megaphone,
  TrendingUp,
  Search,
  Code,
  Layers,
  Briefcase,
};

export default function Navbar() {
  const { language, setLanguage, t, isRtl } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<"services" | "agency" | null>(null);

  const pathname = usePathname();
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const AGENCY_LINKS = [
    { href: "/about", label: t("nav_about"), desc: language === "ar" ? "قصتنا ورؤيتنا وقيمنا الأساسية" : "Our story, vision, and core principles", icon: Users },
    { href: "/pricing", label: t("nav_pricing"), desc: language === "ar" ? "باقات واضحة وأسعار شفافة" : "Transparent packages & pricing", icon: DollarSign },
    { href: "/portfolio", label: t("nav_portfolio"), desc: language === "ar" ? "نتائج نمو موثقة لشركائنا" : "Real audited growth results for clients", icon: FolderGit },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  const handleMouseEnter = (menu: "services" | "agency") => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    setActiveDropdown(menu);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => setActiveDropdown(null), 200);
  };

  return (
    <header className={`fixed top-4 left-4 right-4 z-40 transition-all duration-300 max-w-7xl mx-auto`}>
      <div
        className={`w-full rounded-2xl transition-all duration-300 border ${scrolled || activeDropdown
          ? "bg-[#090D1A]/92 backdrop-blur-xl py-2 px-5 shadow-[0_8px_32px_rgba(212,175,55,0.08)] border-accent/25"
          : "bg-[#090D1A]/60 backdrop-blur-md py-3 px-5 border-accent/12"
          }`}
      >
        <div className="flex justify-between items-center gap-4">

          {/* ── LOGO (Large & Prominent) ── */}
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            {!logoError ? (
              <Image
                src="/arkan.png"
                alt="Arkan Digital"
                width={200}
                height={70}
                priority
                className="h-16 sm:h-20 w-auto object-contain drop-shadow-[0_0_20px_rgba(212,175,55,0.25)] group-hover:drop-shadow-[0_0_35px_rgba(212,175,55,0.45)] transition-all duration-300"
                onError={() => setLogoError(true)}
              />
            ) : (
              <span className="text-xl sm:text-2xl font-black tracking-wider uppercase text-white">
                ARKAN <span className="text-accent">DIGITAL</span>
              </span>
            )}
          </Link>

          {/* ── DESKTOP NAV (Perfect Distribution) ── */}
          <nav className="hidden lg:flex items-center gap-1 flex-1 justify-center px-6">
            <Link
              href="/"
              className={`relative px-4 py-2 text-sm font-bold tracking-wide transition-all duration-300 rounded-xl group ${pathname === "/"
                ? "text-accent bg-accent/10 shadow-[0_0_15px_rgba(212,175,55,0.15)]"
                : "text-slate-300 hover:text-white hover:bg-white/5"
                }`}
            >
              {pathname === "/" && (
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-4 h-[2px] bg-accent rounded-full" />
              )}
              {t("nav_home")}
            </Link>

            {/* Services Dropdown */}
            <div className="relative py-2" onMouseEnter={() => handleMouseEnter("services")} onMouseLeave={handleMouseLeave}>
              <button className={`relative px-4 py-2 text-sm font-bold tracking-wide flex items-center gap-1.5 transition-all duration-300 rounded-xl cursor-pointer focus:outline-none group ${pathname.startsWith("/services")
                ? "text-accent bg-accent/10 shadow-[0_0_15px_rgba(212,175,55,0.15)]"
                : "text-slate-300 hover:text-white hover:bg-white/5"
                }`}>
                {pathname.startsWith("/services") && (
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-4 h-[2px] bg-accent rounded-full" />
                )}
                <span>{t("nav_services")}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${activeDropdown === "services" ? "rotate-180 text-accent" : "opacity-60"}`} />
              </button>

              <AnimatePresence>
                {activeDropdown === "services" && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.18 }}
                    className={`absolute top-full mt-2 w-[600px] bg-[#090D1A]/90 backdrop-blur-3xl border border-accent/30 rounded-3xl p-6 shadow-[0_20px_50px_rgba(0,0,0,0.8)] grid grid-cols-2 gap-3 ${isRtl ? "right-1/2 transform translate-x-1/2" : "left-1/2 transform -translate-x-1/2"
                      }`}
                  >
                    <div className="col-span-2 border-b border-accent/10 pb-3 mb-1 flex items-center justify-between">
                      <span className="text-[10px] uppercase font-extrabold text-accent tracking-widest">{t("nav_explore_expertise")}</span>
                      <Link href="/services" className="text-[10px] font-bold text-slate-400 hover:text-accent transition-colors flex items-center gap-1">
                        {t("nav_all_services")} <ArrowRight className={`w-3 h-3 ${isRtl ? "rotate-180" : ""}`} />
                      </Link>
                    </div>
                    {SERVICES.map((srv) => {
                      const imageSrc = srv.id === "paid-ads" ? "/images/social.png" :
                        srv.id === "seo" ? "/images/webdev.png" :
                          srv.id === "branding" ? "/images/abstract.png" : "/images/marketing.png";
                      return (
                        <Link
                          key={srv.id}
                          href={`/services/${srv.id}`}
                          className="flex items-start gap-3 p-3 rounded-2xl hover:bg-accent/5 transition-colors group border border-transparent hover:border-accent/15"
                        >
                          <div className="w-9 h-9 rounded-xl border border-accent/15 flex items-center justify-center shrink-0 overflow-hidden relative shadow-inner">
                            <Image src={imageSrc} alt={srv.title} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                          </div>
                          <div className={isRtl ? "text-right" : "text-left"}>
                            <span className="text-xs font-bold text-slate-100 block group-hover:text-accent transition-colors">
                              {language === "ar" ? srv.arabicTitle : srv.title}
                            </span>
                            <span className="text-[9px] text-slate-500 line-clamp-1 mt-0.5">{srv.shortDesc}</span>
                          </div>
                        </Link>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Agency Dropdown */}
            <div className="relative py-2" onMouseEnter={() => handleMouseEnter("agency")} onMouseLeave={handleMouseLeave}>
              <button className={`relative px-4 py-2 text-sm font-bold tracking-wide flex items-center gap-1.5 transition-all duration-300 rounded-xl cursor-pointer focus:outline-none ${["/about", "/pricing", "/portfolio"].includes(pathname)
                ? "text-accent bg-accent/10 shadow-[0_0_15px_rgba(212,175,55,0.15)]"
                : "text-slate-300 hover:text-white hover:bg-white/5"
                }`}>
                {["/about", "/pricing", "/portfolio"].includes(pathname) && (
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-4 h-[2px] bg-accent rounded-full" />
                )}
                <span>{t("nav_agency")}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${activeDropdown === "agency" ? "rotate-180 text-accent" : "opacity-60"}`} />
              </button>

              <AnimatePresence>
                {activeDropdown === "agency" && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.18 }}
                    className={`absolute top-full mt-2 w-[300px] bg-[#090D1A]/95 backdrop-blur-3xl border border-accent/30 rounded-3xl p-5 shadow-[0_20px_50px_rgba(0,0,0,0.8)] space-y-1.5 ${isRtl ? "right-1/2 transform translate-x-1/2" : "left-1/2 transform -translate-x-1/2"
                      }`}
                  >
                    {AGENCY_LINKS.map((link) => {
                      const Icon = link.icon;
                      return (
                        <Link
                          key={link.href}
                          href={link.href}
                          className="flex items-start gap-3 p-3 rounded-2xl hover:bg-accent/5 transition-colors group border border-transparent hover:border-accent/15"
                        >
                          <div className="w-8 h-8 rounded-lg bg-accent/5 border border-accent/15 flex items-center justify-center text-accent group-hover:bg-accent/15 transition-colors shrink-0">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className={isRtl ? "text-right" : "text-left"}>
                            <span className="text-xs font-bold text-slate-100 block group-hover:text-accent transition-colors">{link.label}</span>
                            <span className="text-[9px] text-slate-500 block mt-0.5">{link.desc}</span>
                          </div>
                        </Link>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/contact"
              className={`relative px-4 py-2 text-sm font-bold tracking-wide transition-all duration-300 rounded-xl ${pathname === "/contact"
                ? "text-accent bg-accent/10 shadow-[0_0_15px_rgba(212,175,55,0.15)]"
                : "text-slate-300 hover:text-white hover:bg-white/5"
                }`}
            >
              {pathname === "/contact" && (
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-4 h-[2px] bg-accent rounded-full" />
              )}
              {t("nav_contact")}
            </Link>
          </nav>

          {/* ── DESKTOP RIGHT: Language + Theme + CTA ── */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            {/* Language Toggle */}
            <div className="flex items-center bg-[#0C1525]/30 border border-accent/15 rounded-full p-0.5 gap-0.5">
              {(["ar", "en"] as const).map((lang) => (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition-all duration-300 cursor-pointer ${language === lang
                      ? "bg-gold-gradient text-[#090D1A] shadow-[0_0_10px_rgba(212,175,55,0.3)]"
                      : "text-slate-400 hover:text-white"
                    }`}
                >
                  {lang === "ar" ? "العربية" : "English"}
                </button>
              ))}
            </div>

            <CTAButton href="/contact" variant="primary" className="py-2.5 px-6 text-xs font-bold">
              {t("nav_start_project")}
            </CTAButton>
          </div>

          {/* ── MOBILE TOGGLE ── */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-300 hover:text-accent p-1.5 focus:outline-none transition-colors"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* ── MOBILE DRAWER ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#090D1A]/97 backdrop-blur-xl border border-accent/20 rounded-3xl mt-2 overflow-y-auto max-h-[75vh]"
          >
            <div className="px-4 pt-3 pb-8 space-y-1.5">
              <Link href="/" className={`block px-4 py-2.5 rounded-xl text-sm font-bold ${pathname === "/" ? "bg-accent/10 text-accent" : "text-slate-300 hover:bg-slate-800/40"}`}>
                {t("nav_home")}
              </Link>

              <div className="border-t border-accent/10 my-2 pt-2">
                <span className="block px-4 text-[10px] font-black uppercase text-accent tracking-widest mb-1.5">{t("nav_services")}</span>
                {SERVICES.map((srv) => (
                  <Link key={srv.id} href={`/services/${srv.id}`} className={`block px-6 py-2 rounded-xl text-xs font-semibold ${pathname === `/services/${srv.id}` ? "text-accent bg-accent/5" : "text-slate-400 hover:text-white"}`}>
                    — {language === "ar" ? srv.arabicTitle : srv.title}
                  </Link>
                ))}
              </div>

              <div className="border-t border-accent/10 my-2 pt-2">
                <span className="block px-4 text-[10px] font-black uppercase text-accent tracking-widest mb-1.5">{t("nav_agency")}</span>
                {AGENCY_LINKS.map((link) => (
                  <Link key={link.href} href={link.href} className={`block px-6 py-2 rounded-xl text-xs font-semibold ${pathname === link.href ? "text-accent bg-accent/5" : "text-slate-400 hover:text-white"}`}>
                    — {link.label}
                  </Link>
                ))}
              </div>

              <Link href="/contact" className={`block px-4 py-2.5 rounded-xl text-sm font-bold border-t border-accent/10 ${pathname === "/contact" ? "bg-accent/10 text-accent" : "text-slate-300 hover:bg-slate-800/40"}`}>
                {t("nav_contact")}
              </Link>

              {/* Language Toggle in Mobile */}
              <div className="border-t border-accent/10 my-2 pt-4 px-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-accent" />
                  <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">
                    {language === "ar" ? "اللغة" : "Language"}
                  </span>
                </div>
                <div className="flex items-center bg-[#0C1525]/30 border border-accent/15 rounded-full p-0.5 gap-0.5">
                  {(["ar", "en"] as const).map((lang) => (
                    <button
                      key={lang}
                      onClick={() => { setLanguage(lang); setIsOpen(false); }}
                      className={`px-4 py-1.5 rounded-full text-[11px] font-bold transition-all duration-300 cursor-pointer ${language === lang
                          ? "bg-gold-gradient text-[#090D1A]"
                          : "text-slate-400 hover:text-white"
                        }`}
                    >
                      {lang === "ar" ? "العربية" : "English"}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-3 px-4">
                <CTAButton href="/contact" variant="primary" className="w-full justify-center">
                  {t("nav_start_project")}
                </CTAButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
