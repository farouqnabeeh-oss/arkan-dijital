"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  Check, ChevronDown, Briefcase, Megaphone, TrendingUp,
  Search, Code, Layers, MessageSquare, ArrowUpRight,
  ArrowLeft, ArrowRight, CheckCircle, Zap, Shield, Clock,
  Star, Award, Users, BarChart3, Globe
} from "lucide-react";
import { CONTACT_INFO } from "@/lib/data";
import { useLanguage } from "@/components/LanguageProvider";

/* ─────────────────────────────────────────────────────── */
/* Icon Map                                                */
/* ─────────────────────────────────────────────────────── */
const SERVICE_ICONS: Record<string, React.ComponentType<any>> = {
  Megaphone, TrendingUp, Search, Code, Layers, Briefcase,
};

/* ─────────────────────────────────────────────────────── */
/* Per-service color themes                               */
/* ─────────────────────────────────────────────────────── */
const COLOR_THEMES = [
  {
    gradient: "from-[#D4AF37]/25 via-[#90722A]/10 to-transparent",
    border: "border-[#D4AF37]/30",
    glow: "rgba(212,175,55,0.25)",
    tag: "from-[#D4AF37]/20 to-[#90722A]/10",
    badge: "text-[#D4AF37] bg-[#D4AF37]/10 border-[#D4AF37]/25",
    ring: "#D4AF37",
    kpiBg: "from-[#D4AF37]/8",
  },
  {
    gradient: "from-blue-500/20 via-blue-900/10 to-transparent",
    border: "border-blue-500/30",
    glow: "rgba(59,130,246,0.2)",
    tag: "from-blue-500/20 to-blue-900/10",
    badge: "text-blue-400 bg-blue-500/10 border-blue-500/25",
    ring: "#3b82f6",
    kpiBg: "from-blue-500/8",
  },
  {
    gradient: "from-emerald-500/20 via-emerald-900/10 to-transparent",
    border: "border-emerald-500/30",
    glow: "rgba(16,185,129,0.2)",
    tag: "from-emerald-500/20 to-emerald-900/10",
    badge: "text-emerald-400 bg-emerald-500/10 border-emerald-500/25",
    ring: "#10b981",
    kpiBg: "from-emerald-500/8",
  },
  {
    gradient: "from-violet-500/20 via-violet-900/10 to-transparent",
    border: "border-violet-500/30",
    glow: "rgba(139,92,246,0.2)",
    tag: "from-violet-500/20 to-violet-900/10",
    badge: "text-violet-400 bg-violet-500/10 border-violet-500/25",
    ring: "#8b5cf6",
    kpiBg: "from-violet-500/8",
  },
  {
    gradient: "from-rose-500/20 via-rose-900/10 to-transparent",
    border: "border-rose-500/30",
    glow: "rgba(244,63,94,0.2)",
    tag: "from-rose-500/20 to-rose-900/10",
    badge: "text-rose-400 bg-rose-500/10 border-rose-500/25",
    ring: "#f43f5e",
    kpiBg: "from-rose-500/8",
  },
  {
    gradient: "from-cyan-500/20 via-cyan-900/10 to-transparent",
    border: "border-cyan-500/30",
    glow: "rgba(6,182,212,0.2)",
    tag: "from-cyan-500/20 to-cyan-900/10",
    badge: "text-cyan-400 bg-cyan-500/10 border-cyan-500/25",
    ring: "#06b6d4",
    kpiBg: "from-cyan-500/8",
  },
];

/* ─────────────────────────────────────────────────────── */
/* Animated Number Counter                                */
/* ─────────────────────────────────────────────────────── */
function AnimatedCounter({ value }: { value: string }) {
  return <span>{value}</span>;
}

/* ─────────────────────────────────────────────────────── */
/* FAQ Item                                               */
/* ─────────────────────────────────────────────────────── */
function FAQItem({ q, a, color }: { q: string; a: string; color: typeof COLOR_THEMES[0] }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      layout
      className={`border ${open ? color.border : "border-white/5 hover:border-white/15"} rounded-2xl overflow-hidden transition-all duration-400 bg-[#090D1A]/60 backdrop-blur-sm`}
      style={open ? { boxShadow: `0 0 25px ${color.glow}` } : {}}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-5 text-right group cursor-pointer"
      >
        <span className="text-white font-bold text-sm sm:text-base pr-6 group-hover:text-accent transition-colors duration-300 text-right flex-1">
          {q}
        </span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
            open ? `${color.badge}` : "border-white/10 text-slate-400"
          }`}
        >
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 border-t border-white/5">
              <p className="text-slate-400 text-sm leading-relaxed pt-4 text-right">{a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────── */
/* Floating Particle                                      */
/* ─────────────────────────────────────────────────────── */
function FloatingParticle({ color, delay, x, y, size }: {
  color: string; delay: number; x: string; y: string; size: number;
}) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{ left: x, top: y, width: size, height: size, background: color, opacity: 0.4 }}
      animate={{ y: [-10, 10, -10], opacity: [0.2, 0.5, 0.2] }}
      transition={{ duration: 4 + delay, repeat: Infinity, delay, ease: "easeInOut" }}
    />
  );
}

/* ─────────────────────────────────────────────────────── */
/* Service Interface                                      */
/* ─────────────────────────────────────────────────────── */
interface Service {
  id: string;
  title: string;
  arabicTitle: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  kpis: { value: string; label: string }[];
  methodology: { step: string; title: string; desc: string }[];
  benefits: string[];
  faqs: { q: string; a: string }[];
}

/* ─────────────────────────────────────────────────────── */
/* Methodology Step labels (bilingual)                   */
/* ─────────────────────────────────────────────────────── */
const METHODOLOGY_AR: Record<string, { title: string; desc: string }[]> = {
  "digital-marketing": [
    { title: "مراجعة السوق", desc: "نحلل منافسيك وجمهورك المستهدف ونكشف ثغرات القمع الحالي." },
    { title: "بناء القمع", desc: "ننشئ الصفحات المقصودة وتكاملات البيكسل وسلاسل البريد الإلكتروني." },
    { title: "إطلاق الحملة", desc: "نُطلق هياكل إعلانية محسّنة تستهدف العملاء المحتملين عالي النية." },
    { title: "توسيع البيانات", desc: "نُعيد توزيع الميزانيات نحو الشرائح الديموغرافية الأعلى أداءً." },
  ],
  "paid-ads": [
    { title: "تدقيق الحسابات", desc: "نُراجع هياكل الإعلانات السابقة وتكاملات البيكسل لتحديد الإنفاق الضائع." },
    { title: "إعداد الإعلانات", desc: "ننتج أصول إعلانية مرئية عالية التحويل مصممة لجمهور MENA." },
    { title: "استهداف الجمهور", desc: "نُعدّ قوائم إعادة الاستهداف وجماهير lookalike عالية النية." },
    { title: "التوسع والتكرار", desc: "نُوسّع الإعلانات الناجحة أفقياً مع الحفاظ على كفاءة الميزانية." },
  ],
  "seo": [
    { title: "خريطة الكلمات المفتاحية", desc: "نجد استعلامات البحث عالية الحجم/منخفضة الصعوبة التي يستخدمها عملاؤك." },
    { title: "الإصلاحات التقنية", desc: "نُحسّن سرعة الموقع واستجابة الجوال ونظيف نماذج XML." },
    { title: "محرك المحتوى", desc: "نُنشر مدونات ومحتوى خدمات محسّناً يستهدف كلمات مفتاحية محددة." },
    { title: "سلطة النطاق", desc: "نكتسب روابط خلفية عالية الجودة لبناء ثقة التصنيف." },
  ],
  "web-development": [
    { title: "النماذج الأولية UX", desc: "نُخطط هياكل التنقل وتدفقات المستخدم مع التركيز على التحويلات." },
    { title: "التصميم المرئي", desc: "نُطوّر تصاميم غرافيك فاخرة بالوضع الداكن مع ألوان ذهبية." },
    { title: "برمجة React", desc: "نُبرمج هياكل React متجاوبة باستخدام Next.js وTypeScript وTailwind." },
    { title: "النشر السحابي", desc: "ننشر على Vercel/AWS مع عقد CDN محسّنة لأفضل أداء عالمي." },
  ],
  "branding": [
    { title: "بحث الهوية", desc: "نُحلل هوية المنافسين وعلم نفس الألوان لصناعتك." },
    { title: "تصاميم الشعار", desc: "ننشئ شعارات مؤسسية متعددة تركّز على الرمزية والطباعة." },
    { title: "دليل العلامة التجارية", desc: "نُجمّع الطباعة والشبكة وأيقونات الألوان في كتاب علامة تجارية." },
    { title: "تصميم المطبوعات", desc: "ننتج أصولاً مرئية للوثائق المؤسسية والتعبئة وشبكات التواصل." },
  ],
  "consulting": [
    { title: "تدقيق الأعمال", desc: "نفحص أرقام المبيعات الحالية وتكاليف اكتساب العملاء والتقنيات." },
    { title: "استخبارات المنافسين", desc: "نُحلل مصادر زيارات منافسيك وهياكل الأسعار." },
    { title: "تخطيط القمع", desc: "نُخطط خطوط تأهيل العملاء وتكاملات CRM للاحتفاظ بهم." },
    { title: "خارطة التنفيذ", desc: "نُسلّم خارطة طريق أسبوعية منظمة تنفّذها فرقك أو نحن." },
  ],
};

/* ─────────────────────────────────────────────────────── */
/* Main Component                                        */
/* ─────────────────────────────────────────────────────── */
export default function ServiceDetailClient({
  service,
  services,
}: {
  service: Service;
  services: Service[];
}) {
  const { language, isRtl } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isAr = language === "ar";

  const Icon = SERVICE_ICONS[service.iconName] || Briefcase;
  const srvIdx = services.findIndex((s) => s.id === service.id);
  const color = COLOR_THEMES[srvIdx % COLOR_THEMES.length] || COLOR_THEMES[0];

  if (!mounted) {
    return <div className="relative w-full bg-[#020509] min-h-screen overflow-hidden pb-32" />;
  }

  const waMsg = encodeURIComponent(
    isAr
      ? `مرحباً فريق أركان ديجيتال 👋\nأنا مهتم بخدمة "${service.arabicTitle}"\nأريد معرفة التفاصيل والباقات المتاحة.\nأرجو التواصل معي في أقرب وقت.`
      : `Hello Arkan Digital team 👋\nI'm interested in "${service.title}"\nI'd like to know more details and available packages.\nPlease get back to me soon.`
  );
  const waLink = `${CONTACT_INFO.whatsapp}?text=${waMsg}`;

  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  // Bilingual methodology
  const arMethodology = METHODOLOGY_AR[service.id];
  const methodology = service.methodology.map((step, i) =>
    isAr && arMethodology?.[i]
      ? { ...step, title: arMethodology[i].title, desc: arMethodology[i].desc }
      : step
  );

  // Bilingual texts
  const t = {
    home: isAr ? "الرئيسية" : "Home",
    services: isAr ? "الخدمات" : "Services",
    back: isAr ? "العودة" : "Back",
    specializedService: isAr ? "خدمة متخصصة" : "Specialized Service",
    orderNow: isAr ? "اطلب هذه الخدمة الآن" : "Order This Service Now",
    freeConsult: isAr ? "استشارة مجانية" : "Free Consultation",
    fastResults: isAr ? "نتائج سريعة" : "Fast Results",
    fullTransparency: isAr ? "شفافية كاملة" : "Full Transparency",
    support247: isAr ? "دعم 24/7" : "24/7 Support",
    methodology: isAr ? "منهجية العمل" : "Our Methodology",
    methodologyTitle: isAr ? "إطار التنفيذ الاحترافي" : "Professional Execution Framework",
    methodologyDesc: isAr
      ? "نتبع منهجية 4 خطوات دقيقة لضمان الدقة والسرعة والنتائج القابلة للقياس."
      : "We follow a precise 4-step methodology to guarantee accuracy, speed, and measurable results.",
    deliverables: isAr ? "ما الذي تحصل عليه" : "What You Get",
    deliverablesTitle: isAr ? "مخرجات احترافية بمعايير عالمية" : "Premium Deliverables, World-Class Standards",
    deliverablesDesc: isAr
      ? "أركان ديجيتال لا تستخدم قوالب جاهزة. كل استراتيجية مصممة خصيصاً لعلامتك التجارية."
      : "Arkan Digital never uses generic templates. Every strategy is crafted specifically for your brand.",
    startNow: isAr ? "ابدأ الآن" : "Start Now",
    faq: isAr ? "أسئلة شائعة" : "FAQ",
    faqTitle: isAr ? "كل ما تريد معرفته" : "Everything You Need to Know",
    ctaTitle: isAr ? "جاهز لتحقيق نتائج حقيقية؟" : "Ready to Achieve Real Results?",
    ctaDesc: isAr
      ? "تواصل مع فريق أركان ديجيتال واحجز استشارتك المجانية. سنبني لك خطة مخصصة لتعظيم عائد استثمارك."
      : "Connect with the Arkan Digital team and book your free consultation. We'll build a custom plan to maximize your ROI.",
    startWhatsApp: isAr ? "ابدأ الآن عبر واتساب" : "Start Now via WhatsApp",
    contactForm: isAr ? "تواصل عبر النموذج" : "Contact via Form",
    otherServices: isAr ? "خدمات أخرى" : "Other Services",
  };

  return (
    <div
      className="relative w-full bg-[#020509] min-h-screen overflow-hidden pb-32"
      dir={isRtl ? "rtl" : "ltr"}
    >
      {/* ── AMBIENT BACKGROUND ── */}
      <div
        className="absolute top-0 right-0 w-[900px] h-[900px] pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at center, ${color.glow} 0%, transparent 60%)`,
        }}
      />
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] rounded-full bg-blue-900/5 blur-[150px] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.012)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] pointer-events-none [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />

      {/* Floating particles */}
      {[...Array(8)].map((_, i) => (
        <FloatingParticle
          key={i}
          color={color.ring}
          delay={i * 0.5}
          x={`${10 + i * 12}%`}
          y={`${5 + (i % 3) * 20}%`}
          size={3 + (i % 3) * 2}
        />
      ))}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-40 lg:pt-52">

        {/* ── BREADCRUMB ── */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 text-xs text-slate-500 mb-12 flex-wrap"
        >
          <Link href="/" className="hover:text-accent transition-colors">{t.home}</Link>
          <span className="opacity-40">/</span>
          <Link href="/services" className="hover:text-accent transition-colors">{t.services}</Link>
          <span className="opacity-40">/</span>
          <span className="text-slate-300 font-semibold">{isAr ? service.arabicTitle : service.title}</span>
          <Link
            href="/services"
            className={`${isRtl ? "mr-auto" : "ml-auto"} flex items-center gap-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full px-3 py-1.5 text-slate-400 hover:text-white transition-all duration-200`}
          >
            <ArrowLeft className="w-3 h-3" />
            {t.back}
          </Link>
        </motion.div>

        {/* ── HERO SPLIT ── */}
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-28 ${isRtl ? "" : ""}`}>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: isRtl ? 40 : -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65 }}
            className={`space-y-8 ${isRtl ? "text-right" : "text-left"}`}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-black tracking-[0.12em] uppercase border ${color.badge}`}
            >
              <Star className="w-3 h-3" />
              {t.specializedService} — أركان ديجيتال
            </motion.div>

            {/* Title */}
            <div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.05]">
                {isAr ? service.arabicTitle : service.title}
              </h1>
              <span className="block text-sm font-bold text-slate-500 tracking-widest uppercase mt-4">
                {isAr ? service.title : service.arabicTitle}
              </span>
            </div>

            {/* Description */}
            <p className="text-slate-400 text-lg leading-relaxed font-light max-w-lg">
              {service.fullDesc}
            </p>

            {/* CTA Buttons */}
            <div className={`flex flex-wrap items-center gap-4 ${isRtl ? "justify-end" : "justify-start"}`}>
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 bg-[#25D366] hover:bg-[#20bc5a] text-white px-8 py-4 rounded-2xl font-black text-sm shadow-[0_0_25px_rgba(37,211,102,0.35)] hover:shadow-[0_0_45px_rgba(37,211,102,0.55)] hover:scale-[1.04] transition-all duration-300 cursor-pointer"
              >
                <MessageSquare className="w-5 h-5" />
                <span>{t.orderNow}</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
              <Link
                href="/contact"
                className={`flex items-center gap-2 bg-white/5 hover:bg-white/10 border ${color.border} hover:border-opacity-60 text-white px-8 py-4 rounded-2xl font-bold text-sm transition-all duration-300`}
              >
                {t.freeConsult}
              </Link>
            </div>

            {/* Trust badges */}
            <div className={`flex items-center gap-5 text-xs text-slate-500 flex-wrap ${isRtl ? "justify-end" : "justify-start"}`}>
              {[
                { icon: Zap, label: t.fastResults },
                { icon: Shield, label: t.fullTransparency },
                { icon: Clock, label: t.support247 },
              ].map(({ icon: Ic, label }) => (
                <span key={label} className="flex items-center gap-1.5">
                  <Ic className="w-3.5 h-3.5 text-accent" />{label}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Icon Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.82 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.12 }}
            className={`flex justify-center items-center relative ${isRtl ? "lg:order-first" : ""}`}
          >
            <div className="relative">
              {/* Outer pulsing ring */}
              <motion.div
                animate={{ scale: [1, 1.06, 1], opacity: [0.4, 0.7, 0.4] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className={`absolute inset-0 rounded-full border-2 ${color.border} blur-[2px]`}
                style={{ boxShadow: `0 0 80px ${color.glow}` }}
              />
              {/* Second ring */}
              <motion.div
                animate={{ scale: [1.1, 1.18, 1.1], opacity: [0.15, 0.3, 0.15] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className={`absolute -inset-6 rounded-full border ${color.border}`}
              />

              {/* Main circle */}
              <div
                className={`w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-br ${color.gradient} border ${color.border} flex items-center justify-center relative overflow-hidden`}
                style={{ boxShadow: `0 0 100px ${color.glow}` }}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.04),transparent_60%)]" />
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Icon className="w-32 h-32 sm:w-44 sm:h-44 text-accent drop-shadow-[0_0_40px_rgba(212,175,55,0.7)]" />
                </motion.div>
              </div>

              {/* KPI floating chips */}
              {service.kpis.slice(0, 2).map((kpi, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + i * 0.18 }}
                  className={`absolute ${i === 0 ? "-top-5 -right-5" : "-bottom-5 -left-5"} bg-[#040814]/90 border ${color.border} rounded-2xl px-4 py-3 backdrop-blur-xl`}
                  style={{ boxShadow: `0 0 25px ${color.glow}` }}
                >
                  <div className="text-2xl font-black text-accent">{kpi.value}</div>
                  <div className="text-[10px] text-slate-400 font-medium mt-0.5">{kpi.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ── KPI METRICS BAR ── */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.6 }}
          className={`relative rounded-[2.5rem] overflow-hidden mb-28 bg-[#090D1A]/70 backdrop-blur-xl border ${color.border}`}
          style={{ boxShadow: `0 0 70px ${color.glow}` }}
        >
          <div className={`absolute inset-0 bg-gradient-to-r ${color.gradient} opacity-40`} />
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/5">
            {service.kpis.map((kpi, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ delay: idx * 0.08 }}
                className="py-12 px-10 text-center group"
              >
                <div className="text-4xl sm:text-5xl font-black text-gold-gradient drop-shadow-[0_0_20px_rgba(212,175,55,0.5)] mb-3 group-hover:scale-110 transition-transform duration-300">
                  {kpi.value}
                </div>
                <div className="text-slate-400 text-xs uppercase tracking-widest font-semibold group-hover:text-slate-200 transition-colors">{kpi.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── METHODOLOGY STEPS ── */}
        <section className="mb-28">
          <div className="text-center mb-16 space-y-4">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-xs uppercase tracking-widest text-accent font-black block"
            >
              {t.methodology}
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-5xl font-black text-white"
            >
              {t.methodologyTitle}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-slate-400 max-w-lg mx-auto text-sm leading-relaxed"
            >
              {t.methodologyDesc}
            </motion.p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative">
            {/* Connector line */}
            <div className="hidden lg:block absolute top-1/3 left-[12.5%] right-[12.5%] h-[1px] bg-gradient-to-r from-transparent via-accent/20 to-transparent pointer-events-none" />

            {methodology.map((step, idx) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`relative group bg-[#090D1A]/60 backdrop-blur-xl border border-white/5 hover:${color.border} rounded-[2rem] p-7 ${isRtl ? "text-right" : "text-left"} overflow-hidden transition-all duration-500`}
                style={{ transition: "border-color 0.4s, box-shadow 0.4s" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 0 35px ${color.glow}`;
                  (e.currentTarget as HTMLElement).style.borderColor = color.ring + "50";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = "";
                  (e.currentTarget as HTMLElement).style.borderColor = "";
                }}
              >
                {/* Background glow */}
                <div
                  className="absolute top-0 right-0 w-32 h-32 rounded-full blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                  style={{ background: color.ring + "20" }}
                />
                {/* Step number watermark */}
                <div className="text-[5rem] font-black leading-none mb-4 select-none" style={{ color: color.ring + "15" }}>
                  {step.step}
                </div>
                {/* Step number badge */}
                <div
                  className={`inline-flex items-center justify-center w-9 h-9 rounded-xl text-xs font-black mb-4 border ${color.badge}`}
                >
                  {step.step}
                </div>
                <h4 className="text-white font-black text-base mb-3">{step.title}</h4>
                <p className="text-slate-400 text-xs leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── DELIVERABLES / BENEFITS ── */}
        <section className="mb-28">
          <div className={`grid grid-cols-1 lg:grid-cols-5 gap-12 items-start`}>
            {/* Sticky text column */}
            <motion.div
              initial={{ opacity: 0, x: isRtl ? 30 : -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className={`lg:col-span-2 space-y-5 lg:sticky lg:top-32 ${isRtl ? "text-right" : "text-left"}`}
            >
              <span className="text-xs uppercase tracking-widest text-accent font-black block">{t.deliverables}</span>
              <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight">{t.deliverablesTitle}</h2>
              <p className="text-slate-400 text-sm leading-relaxed">{t.deliverablesDesc}</p>
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-bold text-accent hover:text-white transition-colors border-b border-accent/30 hover:border-white pb-0.5 cursor-pointer"
              >
                <span>{t.startNow}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </motion.div>

            {/* Benefits grid */}
            <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {service.benefits.map((benefit, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: isRtl ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.07 }}
                  className={`flex items-start gap-3 bg-[#090D1A]/50 border border-white/5 hover:${color.border} rounded-2xl px-5 py-4 transition-all duration-300 ${isRtl ? "text-right flex-row-reverse" : "text-left"} group`}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = color.ring + "40";
                    (e.currentTarget as HTMLElement).style.boxShadow = `0 0 20px ${color.glow}`;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "";
                    (e.currentTarget as HTMLElement).style.boxShadow = "";
                  }}
                >
                  <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-300" />
                  <span className="text-slate-200 text-sm font-medium leading-snug">{benefit}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="mb-28 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 space-y-3"
          >
            <span className="text-xs uppercase tracking-widest text-accent font-black block">{t.faq}</span>
            <h2 className="text-3xl sm:text-4xl font-black text-white">{t.faqTitle}</h2>
          </motion.div>
          <div className="space-y-3" dir={isRtl ? "rtl" : "ltr"}>
            {service.faqs.map((faq, idx) => (
              <FAQItem key={idx} q={faq.q} a={faq.a} color={color} />
            ))}
          </div>
        </section>

        {/* ── OTHER SERVICES ── */}
        <section className="mb-28">
          <div className={`text-center mb-10`}>
            <span className="text-xs uppercase tracking-widest text-accent font-black block mb-2">{t.otherServices}</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {services
              .filter((s) => s.id !== service.id)
              .map((srv, idx) => {
                const SrvIcon = SERVICE_ICONS[srv.iconName] || Briefcase;
                const srvColor = COLOR_THEMES[services.findIndex(s => s.id === srv.id) % COLOR_THEMES.length];
                return (
                  <motion.div
                    key={srv.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.07 }}
                  >
                    <Link
                      href={`/services/${srv.id}`}
                      className={`group flex flex-col items-center gap-3 p-5 rounded-2xl border border-white/5 hover:border-white/20 bg-[#090D1A]/50 hover:bg-[#090D1A]/80 text-center transition-all duration-300`}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.borderColor = srvColor.ring + "40";
                        (e.currentTarget as HTMLElement).style.boxShadow = `0 0 20px ${srvColor.glow}`;
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.borderColor = "";
                        (e.currentTarget as HTMLElement).style.boxShadow = "";
                      }}
                    >
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center border ${srvColor.badge} transition-transform duration-300 group-hover:scale-110`}
                      >
                        <SrvIcon className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-bold text-slate-300 group-hover:text-white transition-colors leading-snug">
                        {isAr ? srv.arabicTitle : srv.title}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
          </div>
        </section>

        {/* ── FINAL CTA BANNER ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative rounded-[3rem] overflow-hidden"
        >
          {/* Background layers */}
          <div className={`absolute inset-0 bg-gradient-to-br ${color.gradient} opacity-60`} />
          <div
            className={`absolute inset-0 border-2 ${color.border} rounded-[3rem]`}
            style={{ boxShadow: `inset 0 0 100px ${color.glow}` }}
          />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-[1px] bg-gradient-to-r from-transparent via-accent/70 to-transparent" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 h-[1px] bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

          {/* Animated background circles */}
          <motion.div
            animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.2, 0.1] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
            style={{ background: `radial-gradient(circle, ${color.ring}15, transparent 70%)` }}
          />

          <div className="relative z-10 p-12 sm:p-20 text-center space-y-8">
            {/* Icon */}
            <div
              className={`w-24 h-24 rounded-2xl bg-[#040814]/80 border ${color.border} flex items-center justify-center text-accent mx-auto`}
              style={{ boxShadow: `0 0 35px ${color.glow}` }}
            >
              <Icon className="w-12 h-12 drop-shadow-[0_0_12px_rgba(212,175,55,0.6)]" />
            </div>

            {/* Heading */}
            <div>
              <h3 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight">
                {t.ctaTitle}
                <br />
                <span className="text-gold-gradient">{isAr ? service.arabicTitle : service.title}</span>
              </h3>
            </div>

            <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed">
              {t.ctaDesc}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5 pt-2">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#20bc5a] text-white px-10 py-5 rounded-2xl font-black text-base shadow-[0_0_30px_rgba(37,211,102,0.4)] hover:shadow-[0_0_55px_rgba(37,211,102,0.6)] hover:scale-[1.04] transition-all duration-300 cursor-pointer"
              >
                <MessageSquare className="w-6 h-6" />
                <span>{t.startWhatsApp}</span>
                <ArrowUpRight className="w-5 h-5" />
              </a>
              <Link
                href="/contact"
                className={`inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border ${color.border} hover:border-opacity-70 text-white px-10 py-5 rounded-2xl font-bold text-base transition-all duration-300`}
              >
                {t.contactForm}
              </Link>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
