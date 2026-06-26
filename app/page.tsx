"use client";

import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, AnimatePresence, useInView } from "framer-motion";
import Image from "next/image";
import {
  ArrowRight,
  ChevronRight,
  Play,
  Star,
  Activity,
  TrendingUp,
  MessageSquare,
  Globe,
  Layers,
  Cpu,
  BarChart3,
  Target,
  ChevronDown,
  Quote
} from "lucide-react";
import { SERVICES, CASE_STUDIES, CONTACT_INFO } from "@/lib/data";
import { useLanguage } from "@/components/LanguageProvider";
import CTAButton from "@/components/CTAButton";
import Seo from "@/components/Seo";

const SERVICE_IMAGES: Record<string, string> = {
  "digital-marketing": "/images/marketing.png",
  "paid-ads": "/images/social.png",
  "seo": "/images/webdev.png",
  "web-development": "/images/webdev.png",
  "branding": "/images/abstract.png",
  "consulting": "/images/marketing.png"
};

const CLIENT_LOGOS = [
  "Microsoft", "Google", "Amazon", "Meta", "Netflix", "Apple", "Tesla"
];

const TESTIMONIALS = [
  { name: "أحمد العتيبي", role: "الرئيس التنفيذي - متجر عطور", enRole: "CEO - Fragrance Store", text: "أركان ليست وكالة عادية، إنهم شركاء نمو. ضاعفوا مبيعاتنا خلال 3 أشهر بتكلفة أقل بنسبة 40%.", enText: "Arkan is not just an agency, they are growth partners. They doubled our sales in 3 months at 40% lower CAC." },
  { name: "سارة محمد", role: "مؤسسة منصة تقنية", enRole: "Founder - Tech SaaS", text: "استراتيجية السيو التي قدموها نقلت منتجنا لمستوى آخر تماماً من حيث عدد الزيارات العضوية وجودة العملاء.", enText: "The SEO strategy they implemented took our product to a completely new level in terms of organic traffic and lead quality." },
  { name: "خالد الراجحي", role: "مدير مبيعات عقارية", enRole: "Director - Real Estate", text: "الحملات الإعلانية كانت موجهة بدقة شديدة، جودة العملاء المحتملين كانت ممتازة والمبيعات تجاوزت التوقعات.", enText: "The ad campaigns were highly targeted, lead quality was excellent, and sales exceeded our highest expectations." }
];

const FAQS = [
  { q: "كم من الوقت نحتاج لرؤية النتائج؟", enQ: "How long until we see results?", a: "عادة ما تظهر النتائج الأولية خلال 14-30 يوماً من إطلاق الحملات المحسنة، ولكن النتائج المستدامة تبدأ بالوضوح بعد 3 أشهر.", enA: "Initial results typically appear within 14-30 days of launching optimized campaigns, but sustainable growth is visible after 3 months." },
  { q: "كيف يتم تحديد ميزانية الإعلانات؟", enQ: "How is the ad budget determined?", a: "بناءً على أهدافك وعائد الاستثمار المطلوب، نقوم بدراسة السوق وتحديد الميزانية المثالية للبدء ثم زيادتها تدريجياً مع زيادة الأرباح.", enA: "Based on your goals and target ROI, we study the market to determine the optimal starting budget, then scale it gradually as profits increase." },
  { q: "هل تقدمون تقارير دورية للشفافية؟", enQ: "Do you provide regular transparent reports?", a: "بالتأكيد، نوفر لوحات تحكم (Dashboards) حية يمكنك الدخول إليها بأي وقت لمعرفة أين يتم صرف الميزانية بدقة والعائد المحقق.", enA: "Absolutely, we provide live dashboards accessible anytime so you know exactly where your budget is spent and the ROI achieved." },
  { q: "هل تتكفلون بالتصاميم والبرمجة أم فقط الإعلانات؟", enQ: "Do you handle design and coding or just ads?", a: "نحن وكالة متكاملة (End-to-End). نتكفل بالتصاميم الفاخرة، والبرمجة فائقة السرعة بـ Next.js، وإدارة الإعلانات لضمان أعلى معدل تحويل.", enA: "We are an End-to-End agency. We handle premium design, ultra-fast Next.js development, and ad management for maximum conversion rates." }
];

/* ─── Animated Counter Component ─── */
function Counter({ value, suffix, duration = 2.5, isFloat = false }: { value: number; suffix: string; duration?: number; isFloat?: boolean }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let startTimestamp: number | null = null;
      const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
        setCount(progress * value);
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [isInView, value, duration]);

  const displayValue = isFloat ? count.toFixed(1) : Math.floor(count);

  return (
    <span ref={ref} className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight">
      {displayValue}<span className="text-accent">{suffix}</span>
    </span>
  );
}

/* ─── Shimmer Text Component ─── */
function ShimmerText({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-block">
      <span className="text-gold-gradient">{children}</span>
      <motion.span
        className="absolute inset-0 overflow-hidden"
        style={{
          background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.2) 50%, transparent 100%)",
          backgroundSize: "200% 100%",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
        animate={{ backgroundPosition: ["200% 0%", "-200% 0%"] }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear", repeatDelay: 2 }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/* ─── ROI Calculator Component ─── */
function ROICalculator({ isRtl, language }: { isRtl: boolean, language: string }) {
  const [adSpend, setAdSpend] = useState(2500);
  const [industry, setIndustry] = useState("ecom");

  const multipliers: Record<string, number> = {
    ecom: 4.8,
    realestate: 5.5,
    saas: 4.2,
    services: 3.8
  };

  const selectedMultiplier = multipliers[industry] || 4.0;
  const projectedRevenue = Math.round(adSpend * selectedMultiplier);

  // Projected growth share over 6 months
  const monthlyFactors = [0.45, 0.7, 1.0, 1.35, 1.7, 2.15];
  const monthsAr = ["الشهر 1", "الشهر 2", "الشهر 3", "الشهر 4", "الشهر 5", "الشهر 6"];
  const monthsEn = ["Month 1", "Month 2", "Month 3", "Month 4", "Month 5", "Month 6"];

  const maxVal = projectedRevenue * monthlyFactors[5];

  return (
    <div className="bg-[#090D1A] rounded-3xl p-8 lg:p-12 border border-accent/20 shadow-2xl relative overflow-hidden group hover:border-accent/50 transition-colors duration-500">
      {/* Glow backgrounds */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-[80px] pointer-events-none group-hover:bg-accent/10 transition-colors"></div>

      <div className="text-center mb-10">
        <h3 className="text-3xl sm:text-4xl font-black text-white mb-2">
          {language === "ar" ? "حاسبة العائد على الاستثمار" : "ROI Calculator"}
        </h3>
        <p className="text-slate-400 text-sm font-light">
          {language === "ar"
            ? "اكتشف حجم المبيعات المتوقع لمشروعك بناءً على إحصائياتنا الحية."
            : "Discover your projected sales volume based on our performance metrics."}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 relative z-10">
        {/* Left Column: Inputs & Total */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
          <div className="space-y-6">
            <div>
              <div className="flex justify-between items-end mb-4">
                <label className="block text-slate-300 font-bold uppercase tracking-widest text-[10px] sm:text-xs">
                  {language === "ar" ? "ميزانية الإعلانات الشهرية" : "Monthly Ad Spend"}
                </label>
                <div className="text-2xl font-black text-accent">${adSpend.toLocaleString("en-US")}</div>
              </div>
              <input
                type="range"
                min={1000}
                max={50000}
                step={500}
                value={adSpend}
                onChange={(e) => setAdSpend(Number(e.target.value))}
                className="w-full mb-2 accent-accent cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-bold">
                <span>$1,000</span>
                <span>$50,000</span>
              </div>
            </div>

            <div>
              <label className="block text-slate-300 font-bold uppercase tracking-widest text-[10px] sm:text-xs mb-4">
                {language === "ar" ? "الصناعة / المجال" : "Industry"}
              </label>
              <select
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="w-full bg-[#040814]/80 border border-accent/20 focus:border-accent outline-none rounded-xl p-4 text-white font-bold transition-colors cursor-pointer text-sm"
              >
                <option value="ecom">{language === "ar" ? "التجارة الإلكترونية (E-commerce)" : "E-commerce"}</option>
                <option value="realestate">{language === "ar" ? "العقارات (Real Estate)" : "Real Estate"}</option>
                <option value="saas">{language === "ar" ? "البرمجيات (SaaS)" : "Software (SaaS)"}</option>
                <option value="services">{language === "ar" ? "الخدمات المهنية (Services)" : "Professional Services"}</option>
              </select>
            </div>
          </div>

          <div className="bg-gradient-to-br from-accent/10 to-transparent rounded-2xl p-6 border border-accent/30 text-center">
            <p className="text-slate-300 mb-1.5 uppercase tracking-widest text-[10px] font-bold">
              {language === "ar" ? "الإيرادات المستهدفة (الشهر 3)" : "Target Monthly Revenue (Month 3)"}
            </p>
            <div className="text-4xl sm:text-5xl font-black text-gold-gradient drop-shadow-lg">
              ${projectedRevenue.toLocaleString("en-US")}
            </div>
            <p className="text-slate-500 text-[9px] mt-3 leading-relaxed max-w-xs mx-auto">
              {language === "ar"
                ? "*التقديرات مبنية على متوسط أداء مشاريع أركان السابقة وعائد الإنفاق الإعلاني."
                : "*Estimates are based on average performance of previous Arkan campaigns and ROAS."}
            </p>
          </div>
        </div>

        {/* Right Column: Interactive 6-Month Projected Growth Chart */}
        <div className="lg:col-span-6 bg-[#040814]/85 border border-white/5 rounded-2xl p-6 flex flex-col justify-between">
          <div className="flex justify-between items-center mb-6">
            <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
              {language === "ar" ? "منحنى نمو الإيرادات المتوقع (6 أشهر)" : "6-Month Projected Revenue Growth"}
            </span>
            <span className="text-[10px] font-black text-accent bg-accent/10 px-2 py-0.5 rounded border border-accent/20">
              {language === "ar" ? "تراكمي" : "Cumulative"}
            </span>
          </div>

          {/* Dynamic visual bar chart */}
          <div className="flex items-end justify-between gap-2.5 h-44 px-2">
            {monthlyFactors.map((factor, idx) => {
              const monthRevenue = Math.round(projectedRevenue * factor);
              const barHeightPercent = (monthRevenue / maxVal) * 100;
              const label = language === "ar" ? monthsAr[idx] : monthsEn[idx];

              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                  {/* Tooltip on hover */}
                  <div className="relative w-full flex justify-center">
                    <div className="absolute bottom-1 bg-accent border border-accent-hover text-[#090D1A] font-black text-[9px] px-1.5 py-0.5 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap z-30">
                      ${monthRevenue.toLocaleString("en-US")}
                    </div>
                  </div>

                  {/* Vertical bar */}
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${barHeightPercent}%` }}
                    transition={{ type: "spring", stiffness: 100, damping: 15, delay: idx * 0.05 }}
                    className="w-full bg-gold-gradient rounded-t-lg relative overflow-hidden shadow-[0_0_12px_rgba(212,175,55,0.15)] group-hover:shadow-[0_0_20px_rgba(212,175,55,0.35)] group-hover:scale-x-105 transition-all duration-300"
                  >
                    {/* Shiny gradient overlay inside the bar */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-white/20" />
                  </motion.div>

                  {/* Label */}
                  <span className="text-[8px] font-bold text-slate-500 group-hover:text-slate-300 transition-colors uppercase whitespace-nowrap">
                    {label}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="border-t border-white/5 pt-4 mt-4 flex items-center justify-between text-[10px] text-slate-500">
            <span>{language === "ar" ? "نقطة البداية (م1)" : "Starting point (M1)"}</span>
            <span>{language === "ar" ? "أقصى كفاءة (م6)" : "Maximum efficiency (M6)"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── FAQ Component ─── */
function FAQItem({ item, language, isRtl }: { item: any, language: string, isRtl: boolean }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-white/5 rounded-2xl mb-4 bg-white/[0.01] overflow-hidden transition-colors hover:border-accent/30">
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="w-full flex items-center justify-between p-6 focus:outline-none"
      >
        <h4 className={`text-lg font-bold text-slate-200 ${isRtl ? "text-right" : "text-left"}`}>
          {language === "ar" ? item.q : item.enQ}
        </h4>
        <ChevronDown className={`w-5 h-5 text-accent transition-transform duration-300 shrink-0 ${isOpen ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className={`px-6 pb-6 text-slate-400 text-sm leading-relaxed font-light ${isRtl ? "text-right" : "text-left"}`}>
              {language === "ar" ? item.a : item.enA}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function HomePage() {
  const { t, language, isRtl } = useLanguage();
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, 300]);

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const statsData = [
    { value: 450, suffix: "M+", label: language === "ar" ? "ظهور إعلاني مُدار" : "Ad Impressions", isFloat: false },
    { value: 150, suffix: "+", label: language === "ar" ? "مشروع ناجح" : "Successful Projects", isFloat: false },
    { value: 3.8, suffix: "x", label: language === "ar" ? "متوسط العائد (ROAS)" : "Average ROAS", isFloat: true },
    { value: 98, suffix: "%", label: language === "ar" ? "احتفاظ بالعملاء" : "Client Retention", isFloat: false }
  ];

  return (
    <div className="relative w-full overflow-hidden bg-[#020509]" dir={isRtl ? "rtl" : "ltr"}>

      {/* ── 1. CINEMATIC SPLIT HERO SECTION ── */}
      {/* Adjusted padding to reduce the gap at the top. Removed min-h-[100vh] strict centering if it pushed content too low */}
      <section className="relative min-h-[90vh] flex items-center pt-36 lg:pt-40 pb-24 overflow-hidden">
        {/* Animated Cinematic Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(212,175,55,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(212,175,55,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
          <motion.div
            className="absolute w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(212,175,55,0.06)_0%,transparent_60%)] rounded-full blur-[100px] pointer-events-none"
            animate={{ x: mousePosition.x - 300, y: mousePosition.y - 300 }}
            transition={{ type: "tween", ease: "easeOut", duration: 2 }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-8">
            
            {/* Left Column: Text & CTA */}
            <div className={`flex-1 space-y-8 text-center ${isRtl ? "lg:text-right" : "lg:text-left"}`}>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-[11px] sm:text-xs font-black tracking-widest text-accent bg-accent/5 border border-accent/20 uppercase shadow-[0_0_20px_rgba(212,175,55,0.15)] backdrop-blur-md"
              >
                <Star className="w-3.5 h-3.5" fill="currentColor" />
                {language === "ar" ? "وكالة التقنية والتسويق الرقمي النخبوية" : t("hero_badge")}
              </motion.div>

              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.3 }}
                className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.1] text-white drop-shadow-2xl"
              >
                {language === "ar" ? (
                  <>نبني علامات <ShimmerText>لا تُنسى</ShimmerText><br />ونصنع نمواً <span className="text-gold-gradient">استثنائياً</span></>
                ) : (
                  <>We Build <ShimmerText>Legendary</ShimmerText><br />Brands & Drive <span className="text-gold-gradient">Growth</span></>
                )}
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="text-slate-400 text-base sm:text-lg lg:text-xl max-w-xl mx-auto lg:mx-0 leading-relaxed font-light drop-shadow-md"
              >
                {language === "ar"
                  ? "أركان ديجيتال هي محرك نموك الاستراتيجي. ندمج البرمجيات المتقدمة مع إعلانات قائمة على لغة الأرقام لمضاعفة أرباحك."
                  : "Arkan Digital is your strategic growth engine. We fuse advanced engineering with data-driven ads to multiply your revenue."}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.8 }}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4"
              >
                <Link
                  href="/contact"
                  className="relative overflow-hidden group bg-gold-gradient text-[#090D1A] font-black text-sm tracking-widest uppercase py-4 px-8 rounded-full flex items-center justify-center gap-3 transition-all duration-300 shadow-[0_0_30px_rgba(212,175,55,0.4)] hover:shadow-[0_0_50px_rgba(212,175,55,0.6)] hover:scale-105"
                >
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></div>
                  <span className="relative z-10">{t("hero_cta_project")}</span>
                  <ArrowRight className={`w-5 h-5 relative z-10 transition-transform group-hover:${isRtl ? "-translate-x-1" : "translate-x-1"} ${isRtl ? "rotate-180" : ""}`} />
                </Link>

                <Link
                  href="/portfolio"
                  className="group bg-[#090D1A]/50 backdrop-blur-md border border-accent/30 text-white font-bold text-sm py-4 px-8 rounded-full flex items-center justify-center gap-3 transition-all duration-300 hover:bg-accent/10 hover:border-accent"
                >
                  <Play className="w-4 h-4 text-accent" fill="currentColor" />
                  <span>{language === "ar" ? "شاهد أعمالنا" : "View Our Work"}</span>
                </Link>
              </motion.div>
            </div>

            {/* Right Column: Premium Glowing Dashboard Simulator */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, x: isRtl ? -40 : 40 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
              className="flex-1 w-full max-w-lg relative perspective-[1000px]"
            >
              {/* Outer Glow */}
              <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(212,175,55,0.15)_0%,transparent_70%)] rounded-full blur-[70px] animate-pulse pointer-events-none" />

              <div className="relative w-full aspect-[4/3] bg-[#090D1A]/70 backdrop-blur-xl border border-accent/30 rounded-3xl p-6 shadow-[0_30px_60px_rgba(0,0,0,0.6)] overflow-hidden group hover:border-accent/60 transition-colors duration-700">
                {/* Internal Decor */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-[40px]" />
                
                {/* Header */}
                <div className="flex justify-between items-center mb-6 border-b border-white/5 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
                    <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">{language === "ar" ? "لوحة تحكم أركان (بث حي)" : "ARKAN ENGINE LIVE"}</span>
                  </div>
                  <Activity className="w-4 h-4 text-accent" />
                </div>

                {/* Dashboard Grid */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4 group-hover:bg-accent/[0.02] transition-colors">
                    <span className="text-[10px] text-slate-400 block mb-1 uppercase tracking-widest">{language === "ar" ? "معدل العائد ROAS" : "Campaign ROAS"}</span>
                    <span className="text-3xl font-black text-white drop-shadow-md">5.4<span className="text-accent text-xl">x</span></span>
                  </div>
                  <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4 group-hover:bg-accent/[0.02] transition-colors">
                    <span className="text-[10px] text-slate-400 block mb-1 uppercase tracking-widest">{language === "ar" ? "زيادة المبيعات" : "Revenue Growth"}</span>
                    <span className="text-3xl font-black text-emerald-400 drop-shadow-md">+310<span className="text-xl">%</span></span>
                  </div>
                </div>

                {/* Animated Chart SVG */}
                <div className="relative h-20 w-full mt-auto bg-gradient-to-t from-accent/5 to-transparent rounded-lg border-b border-accent/20 flex items-end overflow-hidden">
                  <svg className="absolute w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                    <motion.path 
                      d="M 0,100 L 0,80 Q 25,70 50,40 T 100,10 L 100,100 Z" 
                      fill="url(#goldGradient)"
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 1.5, delay: 0.8 }}
                    />
                    <motion.path 
                      d="M 0,80 Q 25,70 50,40 T 100,10" 
                      fill="none" 
                      stroke="rgba(212,175,55,1)" 
                      strokeWidth="2"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 2, delay: 1, ease: "easeInOut" }}
                    />
                    <defs>
                      <linearGradient id="goldGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="rgba(212,175,55,0.3)" />
                        <stop offset="100%" stopColor="rgba(212,175,55,0)" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              </div>

              {/* Floating Orbital Badges */}
              <motion.div 
                className={`absolute top-10 w-14 h-14 rounded-2xl bg-[#090D1A]/90 border border-accent/40 flex items-center justify-center text-accent shadow-[0_0_20px_rgba(212,175,55,0.2)] backdrop-blur-md z-20 ${isRtl ? "-left-6" : "-right-6"}`}
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <Cpu className="w-6 h-6" />
              </motion.div>
              <motion.div 
                className={`absolute bottom-10 w-14 h-14 rounded-2xl bg-[#090D1A]/90 border border-accent/40 flex items-center justify-center text-accent shadow-[0_0_20px_rgba(212,175,55,0.2)] backdrop-blur-md z-20 ${isRtl ? "-right-6" : "-left-6"}`}
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              >
                <BarChart3 className="w-6 h-6" />
              </motion.div>
            </motion.div>

          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-50 z-10">
          <span className="text-[9px] uppercase tracking-widest text-accent font-bold">Scroll</span>
          <div className="w-[1px] h-8 bg-gradient-to-b from-accent to-transparent"></div>
        </div>
      </section>

      {/* ── 1.5. CLIENT LOGOS MARQUEE ── */}
      <section className="py-10 border-y border-white/5 bg-[#090D1A] overflow-hidden relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#090D1A] to-transparent z-10"></div>
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#090D1A] to-transparent z-10"></div>
        <div className="flex w-[200%] md:w-[150%] lg:w-[120%] animate-[marquee_25s_linear_infinite] hover:[animation-play-state:paused]">
           <div className="flex w-1/2 justify-around items-center opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
             {CLIENT_LOGOS.map((logo, idx) => (
                <span key={`logo1-${idx}`} className="text-xl sm:text-2xl font-black text-slate-500 uppercase tracking-widest px-8">
                  {logo}
                </span>
             ))}
           </div>
           <div className="flex w-1/2 justify-around items-center opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
             {CLIENT_LOGOS.map((logo, idx) => (
                <span key={`logo2-${idx}`} className="text-xl sm:text-2xl font-black text-slate-500 uppercase tracking-widest px-8">
                  {logo}
                </span>
             ))}
           </div>
        </div>
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes marquee {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
        `}} />
      </section>

      {/* ── 2. DYNAMIC LIVE STATS ── */}
      <section className="py-20 relative z-20 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4 divide-accent/10 ${isRtl ? "divide-x-reverse divide-x" : "divide-x"}`}>
            {statsData.map((stat, idx) => (
              <div
                key={idx}
                className={`text-center px-4 py-6 group hover:bg-white/[0.02] rounded-3xl transition-colors duration-500 ${idx === 0 ? "border-l-0" : ""}`}
              >
                <div className="mb-2">
                  <Counter value={stat.value} suffix={stat.suffix} isFloat={stat.isFloat} />
                </div>
                <div className="text-slate-400 group-hover:text-white transition-colors text-xs sm:text-sm uppercase tracking-widest font-bold">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. WHO WE ARE (STACKED CARDS) ── */}
      <section className="py-32 relative overflow-hidden bg-[#040814]/40 border-t border-accent/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Left: Holographic Card Stack */}
            <div className="relative h-[450px] w-full flex items-center justify-center lg:justify-start">
              <div className="absolute inset-0 bg-accent/5 blur-[120px] rounded-full pointer-events-none" />
              
              {/* Card 1 */}
              <motion.div
                initial={{ opacity: 0, rotate: -10, x: -50 }}
                whileInView={{ opacity: 1, rotate: -5, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="absolute z-10 w-[280px] h-[340px] bg-gradient-to-br from-[#0A101E] to-[#040814] border border-accent/20 rounded-[2rem] p-8 shadow-2xl flex flex-col justify-end group hover:z-40 hover:rotate-0 hover:scale-105 transition-all duration-500"
              >
                <div className="absolute top-6 right-6 w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center text-accent"><Target className="w-6 h-6" /></div>
                <h3 className="text-2xl font-black text-white mb-2">{language === "ar" ? "توجيه دقيق" : "Precision Targeting"}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{language === "ar" ? "نصل إلى العميل المناسب في الوقت المثالي بتكلفة استحواذ أقل." : "We reach the ideal buyer at the perfect moment with lower CAC."}</p>
              </motion.div>

              {/* Card 2 */}
              <motion.div
                initial={{ opacity: 0, rotate: 5, x: 50 }}
                whileInView={{ opacity: 1, rotate: 10, x: 40 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="absolute z-20 w-[280px] h-[340px] bg-gold-gradient border border-accent/40 rounded-[2rem] p-8 shadow-[0_20px_50px_rgba(212,175,55,0.2)] flex flex-col justify-end group hover:z-40 hover:rotate-0 hover:scale-105 transition-all duration-500"
              >
                <div className="absolute top-6 right-6 w-12 h-12 bg-[#090D1A]/10 rounded-full flex items-center justify-center text-[#090D1A]"><Layers className="w-6 h-6" /></div>
                <h3 className="text-2xl font-black text-[#090D1A] mb-2">{language === "ar" ? "بنية تحتية نخبوية" : "Elite Stack"}</h3>
                <p className="text-xs text-[#090D1A]/80 font-bold leading-relaxed">{language === "ar" ? "تطوير مواقع عالية الأداء باستخدام Next.js وتجارب مستخدم فائقة." : "High-performance web development utilizing Next.js & modern UI."}</p>
              </motion.div>
            </div>

            {/* Right: Text Content */}
            <motion.div
              initial={{ opacity: 0, x: isRtl ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className={`space-y-8 ${isRtl ? "text-right" : "text-left"}`}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest text-accent bg-accent/5 border border-accent/20 uppercase">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
                {language === "ar" ? "من نحن" : "Who We Are"}
              </div>
              
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
                {language === "ar" ? (
                  <>نحن لسنا مجرد وكالة.<br />نحن <ShimmerText>شريك نموك.</ShimmerText></>
                ) : (
                  <>We aren't just an agency.<br />We're your <ShimmerText>growth partner.</ShimmerText></>
                )}
              </h2>
              
              <p className="text-slate-400 text-lg leading-relaxed font-light">
                {language === "ar"
                  ? "تأسست أركان ديجيتال برؤية واضحة: تغيير مفهوم التسويق التقليدي وتحويله إلى استثمار يحقق عوائد ضخمة. نجمع بين التصميم الفاخر، البرمجة المتقدمة بـ Next.js، واستراتيجيات الإعلانات الأكثر تعقيداً."
                  : "Arkan Digital was founded with a clear vision: to change traditional marketing into a high-yield investment. We combine luxury design, advanced Next.js development, and complex ad strategies."}
              </p>

              <div className="pt-6 border-t border-accent/15">
                <blockquote className={`text-xl sm:text-2xl font-bold text-white italic leading-relaxed border-accent ${isRtl ? "border-r-4 pr-6 mr-2" : "border-l-4 pl-6 ml-2"}`}>
                  "{language === "ar" ? "التصميم العظيم لا يجذب الانتباه فقط، بل يصنع الثقة. والتسويق الذكي يحول تلك الثقة إلى مبيعات." : "Great design doesn't just grab attention, it builds trust. Smart marketing turns that trust into sales."}"
                </blockquote>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── 4. PREMIUM SERVICES SHOWCASE ── */}
      <section className="py-32 relative bg-[#020509] border-y border-accent/10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.03),transparent_70%)] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-20">
            <div className={`space-y-4 max-w-2xl ${isRtl ? "text-right" : "text-left"}`}>
              <span className="text-xs uppercase tracking-widest text-accent font-bold">{t("services_tag")}</span>
              <h2 className="text-4xl sm:text-6xl font-black tracking-tight">
                {language === "ar" ? "حلول رقمية متكاملة" : "End-to-End Solutions"}
              </h2>
            </div>
            <Link
              href="/services"
              className="hidden md:inline-flex items-center gap-2 text-sm font-bold text-accent hover:text-white transition-colors group"
            >
              <span className="uppercase tracking-widest border-b border-accent pb-1">{t("services_cta_view_all")}</span>
              <ArrowRight className={`w-4 h-4 transition-transform group-hover:${isRtl ? "-translate-x-2" : "translate-x-2"} ${isRtl ? "rotate-180" : ""}`} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, idx) => {
              const imageSrc = SERVICE_IMAGES[service.id] || "/images/marketing.png";
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="bg-white/[0.015] p-8 rounded-[2rem] relative overflow-hidden group hover:-translate-y-2 transition-all duration-500 border border-accent/10 hover:border-accent/50 hover:shadow-[0_15px_40px_rgba(212,175,55,0.2)] flex flex-col"
                >
                  <div className="absolute top-0 right-0 w-40 h-40 bg-accent/5 rounded-full blur-[50px] group-hover:bg-accent/20 transition-colors duration-500 z-0"></div>

                  <div className={`relative z-10 w-full h-44 mb-8 rounded-2xl overflow-hidden border border-accent/20 shadow-inner`}>
                    <Image src={imageSrc} alt={service.title} fill className="object-cover group-hover:scale-110 transition-transform duration-700 brightness-[0.8] group-hover:brightness-100" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090D1A] via-transparent to-transparent"></div>
                  </div>

                  <div className="relative z-10 flex flex-col h-full">
                    <h3 className={`text-2xl font-black mb-4 text-white group-hover:text-accent transition-colors ${isRtl ? "text-right" : "text-left"}`}>
                      {language === "ar" ? service.arabicTitle : service.title}
                    </h3>
                    <p className={`text-slate-400 text-sm leading-relaxed mb-10 flex-grow font-light ${isRtl ? "text-right" : "text-left"}`}>
                      {service.shortDesc}
                    </p>
                    <Link
                      href={`/services/${service.id}`}
                      className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-slate-300 group-hover:text-white transition-colors self-start"
                    >
                      <span className="border-b border-accent/40 group-hover:border-accent pb-0.5">{language === "ar" ? "اكتشف المزيد" : "Discover"}</span>
                      <ChevronRight className={`w-4 h-4 text-accent transition-transform group-hover:${isRtl ? "-translate-x-1" : "translate-x-1"} ${isRtl ? "rotate-180 mr-1" : "ml-1"}`} />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-12 md:hidden text-center">
            <CTAButton href="/services" variant="secondary">{t("services_cta_view_all")}</CTAButton>
          </div>
        </div>
      </section>

      {/* ── 5. INTERACTIVE ROI CALCULATOR ── */}
      <section className="py-32 relative bg-[#040814]/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ROICalculator isRtl={isRtl} language={language} />
        </div>
      </section>

      {/* ── 5.5. CLIENT TESTIMONIALS ── */}
      <section className="py-32 relative bg-[#020509] border-t border-accent/10">
        <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
           <div className="text-center mb-20 space-y-4">
            <span className="text-xs uppercase tracking-widest text-accent font-bold">{language === "ar" ? "قالوا عنا" : "Testimonials"}</span>
            <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-white">
              {language === "ar" ? "ثقة شركائنا" : "Trusted by Partners"}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((test, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="bg-white/[0.02] border border-white/5 rounded-[2rem] p-8 hover:border-accent/40 transition-colors duration-500 relative group"
              >
                <Quote className="w-10 h-10 text-accent/20 absolute top-8 right-8 group-hover:text-accent/40 transition-colors" />
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-accent/20 to-transparent border border-accent/30 flex items-center justify-center text-accent font-black text-xl">
                     {language === "ar" ? test.name.charAt(0) : test.name.charAt(0)}
                  </div>
                  <div className={isRtl ? "text-right" : "text-left"}>
                    <h4 className="text-white font-bold text-lg">{test.name}</h4>
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">{language === "ar" ? test.role : test.enRole}</p>
                  </div>
                </div>
                <p className={`text-slate-300 leading-relaxed font-light ${isRtl ? "text-right" : "text-left"}`}>
                  "{language === "ar" ? test.text : test.enText}"
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. INTERACTIVE PROCESS TIMELINE ── */}
      <section className="py-32 relative bg-[#040814]/50 border-t border-accent/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24 space-y-4">
            <span className="text-xs uppercase tracking-widest text-accent font-bold">{language === "ar" ? "مسار العمل" : "The Arkan Pathway"}</span>
            <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-white">
              {language === "ar" ? "كيف نصنع النجاح؟" : "How We Engineer Success"}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Glowing Dotted Line */}
            <div className="hidden md:block absolute top-12 left-10 right-10 h-[2px] bg-gradient-to-r from-transparent via-accent/40 to-transparent z-0"></div>

            {[
              { num: "01", icon: <Globe className="w-6 h-6" />, title: language === "ar" ? "الاستكشاف والتحليل" : "Discovery & Auditing", desc: language === "ar" ? "ندرس السوق والمنافسين ونحلل أصولك الرقمية." : "We study the market, competitors, and analyze your current assets." },
              { num: "02", icon: <Target className="w-6 h-6" />, title: language === "ar" ? "بناء الاستراتيجية" : "Strategy Building", desc: language === "ar" ? "نضع خطة محكمة للنمو تشمل القنوات والتصميم والرسائل." : "We architect a watertight growth plan covering channels and design." },
              { num: "03", icon: <Cpu className="w-6 h-6" />, title: language === "ar" ? "التنفيذ الفاخر" : "Premium Execution", desc: language === "ar" ? "برمجة مواقع حديثة وإطلاق حملات إعلانية عالية التحويل." : "Developing custom stacks and launching high-converting campaigns." },
              { num: "04", icon: <TrendingUp className="w-6 h-6" />, title: language === "ar" ? "التحسين والنمو" : "Scale & Optimize", desc: language === "ar" ? "تحليل البيانات، اختبارات A/B، ومضاعفة الميزانية للمربح." : "Data analysis, A/B testing, and scaling budgets for winning strategies." },
            ].map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className={`relative z-10 flex flex-col items-center text-center group`}
              >
                <div className="w-24 h-24 bg-[#090D1A] border-2 border-accent/20 rounded-full flex items-center justify-center text-accent mb-8 shadow-inner group-hover:border-accent group-hover:scale-110 group-hover:shadow-[0_0_25px_rgba(212,175,55,0.4)] transition-all duration-500 relative">
                  {step.icon}
                  <div className="absolute -bottom-3 text-[10px] font-black bg-accent text-[#090D1A] px-2 py-0.5 rounded-full">{step.num}</div>
                </div>
                <h4 className="text-xl font-bold text-white mb-3 group-hover:text-accent transition-colors">{step.title}</h4>
                <p className="text-slate-400 text-sm leading-relaxed font-light">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. PORTFOLIO SHOWCASE ── */}
      <section className="py-32 bg-[#020509] border-t border-accent/10 relative overflow-hidden">
        <div className="absolute right-0 top-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[150px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20 space-y-4">
            <span className="text-xs uppercase tracking-widest text-accent font-bold">{t("portfolio_tag")}</span>
            <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-white">
              {t("portfolio_title")}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {CASE_STUDIES.map((study, idx) => (
              <motion.div
                key={study.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white/[0.02] rounded-3xl overflow-hidden group border border-accent/15 hover:border-accent/40 transition-all duration-500 hover:shadow-[0_20px_50px_rgba(212,175,55,0.15)] flex flex-col"
              >
                {/* Visual Header */}
                <div className="h-40 bg-gradient-to-br from-[#090D1A] to-[#040814] relative p-6 flex flex-col justify-between border-b border-white/5">
                  <span className="inline-block px-3 py-1 bg-accent/10 border border-accent/20 text-accent text-[10px] font-bold uppercase tracking-wider rounded-full self-start">
                    {language === "ar" && study.category.includes("Ads") ? "إعلانات & CRO" :
                      language === "ar" && study.category.includes("SEO") ? "سيو & تسويق" : study.category}
                  </span>
                  <div className={`mt-auto relative z-10 ${isRtl ? "text-right" : "text-left"}`}>
                    <p className="text-slate-500 text-[10px] mb-1 uppercase tracking-widest">{language === "ar" ? "العميل" : "Client"}</p>
                    <p className="text-xl font-black text-white truncate">{study.client}</p>
                  </div>
                </div>

                {/* Body Content */}
                <div className={`p-8 flex-grow flex flex-col ${isRtl ? "text-right" : "text-left"}`}>
                  <h3 className="text-lg font-bold mb-6 text-slate-200 leading-snug group-hover:text-white transition-colors">
                    {language === "ar" && study.id === "case-ecom" ? "كيف زدنا مبيعات علامة تجارية بنسبة 310% خلال 4 أشهر" :
                      language === "ar" && study.id === "case-realestate" ? "توليد مبيعات عقارية بقيمة 15 مليون دولار في دبي" :
                        language === "ar" && study.id === "case-saas" ? "استراتيجية سيو رفعت زوار منصة تقنية إلى 100 ألف شهرياً" : study.title}
                  </h3>

                  {/* Highlight Metrics */}
                  <div className="grid grid-cols-3 gap-2 mb-8 mt-auto">
                    {study.results.map((result, rIdx) => (
                      <div key={rIdx} className="bg-[#090D1A] border border-white/5 rounded-xl p-3 text-center">
                        <div className="text-sm font-black text-gold-gradient">{result.value}</div>
                        <div className="text-[8px] font-bold text-slate-500 uppercase mt-1">
                          {language === "ar" && result.label === "Sales Increase" ? "زيادة مبيعات" :
                            language === "ar" && result.label === "Qualified Leads" ? "عملاء محتملون" :
                              language === "ar" && result.label === "Organic Visitors" ? "زوار أورجانيك" : result.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <Link
                    href={`/portfolio#${study.id}`}
                    className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-accent group-hover:text-white transition-colors self-start"
                  >
                    <span>{language === "ar" ? "دراسة الحالة كاملة" : "Read Full Story"}</span>
                    <ArrowRight className={`w-4 h-4 transition-transform group-hover:${isRtl ? "-translate-x-1" : "translate-x-1"} ${isRtl ? "rotate-180 mr-1" : "ml-1"}`} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-16">
            <CTAButton href="/portfolio" variant="secondary" className="px-10 py-4 font-bold tracking-widest uppercase">
              {t("portfolio_cta_view_all")}
            </CTAButton>
          </div>
        </div>
      </section>

      {/* ── 7.5. FAQ SECTION ── */}
      <section className="py-32 relative bg-[#040814]/80 border-y border-accent/10">
         <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16 space-y-4">
              <span className="text-xs uppercase tracking-widest text-accent font-bold">{language === "ar" ? "أسئلة وإجابات" : "FAQ"}</span>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
                {language === "ar" ? "الأسئلة الشائعة" : "Frequently Asked Questions"}
              </h2>
            </div>
            
            <div className="space-y-2">
              {FAQS.map((faq, idx) => (
                <FAQItem key={idx} item={faq} language={language} isRtl={isRtl} />
              ))}
            </div>
         </div>
      </section>

      {/* ── 8. EPIC MEGA CTA ── */}
      <section className="py-32 relative bg-gradient-to-b from-[#020509] to-[#040814] overflow-hidden">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[radial-gradient(circle,rgba(212,175,55,0.08)_0%,transparent_60%)] rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-10 bg-white/[0.015] p-12 sm:p-20 rounded-[3rem] border border-white/[0.05] shadow-2xl backdrop-blur-md">
          <span className="text-xs uppercase tracking-[0.2em] text-accent font-bold block mb-4">
            {language === "ar" ? "فرصتك للريادة" : "Scale Without Limits"}
          </span>
          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-tight text-white">
            {language === "ar" ? (
              <>مستعد للسيطرة على <ShimmerText>سوقك؟</ShimmerText></>
            ) : (
              <>Ready to Dominate <ShimmerText>Your Market?</ShimmerText></>
            )}
          </h2>
          <p className="text-slate-400 text-base sm:text-xl max-w-2xl mx-auto leading-relaxed font-light">
            {t("final_cta_desc")}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-6">
            <Link
              href="/contact"
              className="relative overflow-hidden group bg-gold-gradient text-[#090D1A] font-black text-sm tracking-widest uppercase py-5 px-10 rounded-full flex items-center justify-center gap-3 transition-all duration-300 shadow-[0_0_30px_rgba(212,175,55,0.4)] hover:shadow-[0_0_50px_rgba(212,175,55,0.6)] hover:scale-105"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></div>
              <span className="relative z-10">{t("final_cta_consult")}</span>
              <ArrowRight className={`w-5 h-5 relative z-10 transition-transform group-hover:translate-x-1 ${isRtl ? "rotate-180 group-hover:-translate-x-1" : ""}`} />
            </Link>

            <Link
              href={CONTACT_INFO.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-[#128C7E]/10 border border-[#128C7E]/30 text-[#25D366] font-bold text-sm tracking-widest uppercase py-5 px-10 rounded-full flex items-center justify-center gap-3 transition-all duration-300 hover:bg-[#128C7E]/20 hover:border-[#128C7E]/50"
            >
              <MessageSquare className="w-5 h-5" fill="currentColor" />
              <span>{t("final_cta_whatsapp")}</span>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
