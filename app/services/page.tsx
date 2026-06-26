"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import {
  Megaphone, TrendingUp, Search, Code, Layers, Briefcase,
  Award, CheckCircle, ArrowUpRight, Zap, Target, BarChart,
  ChevronDown, MessageSquare, Star, Clock, Users
} from "lucide-react";
import { SERVICES, CONTACT_INFO } from "@/lib/data";
import { useLanguage } from "@/components/LanguageProvider";
import CTAButton from "@/components/CTAButton";

const SERVICE_ICONS: Record<string, React.ComponentType<any>> = {
  Megaphone, TrendingUp, Search, Code, Layers, Briefcase,
};

const SERVICE_COLORS = [
  { from: "from-[#D4AF37]/20", to: "to-[#F5D78E]/5", border: "border-[#D4AF37]/30", glow: "rgba(212,175,55,0.15)" },
  { from: "from-blue-500/15", to: "to-blue-400/5", border: "border-blue-500/25", glow: "rgba(59,130,246,0.12)" },
  { from: "from-emerald-500/15", to: "to-emerald-400/5", border: "border-emerald-500/25", glow: "rgba(16,185,129,0.12)" },
  { from: "from-violet-500/15", to: "to-violet-400/5", border: "border-violet-500/25", glow: "rgba(139,92,246,0.12)" },
  { from: "from-rose-500/15", to: "to-rose-400/5", border: "border-rose-500/25", glow: "rgba(244,63,94,0.12)" },
  { from: "from-cyan-500/15", to: "to-cyan-400/5", border: "border-cyan-500/25", glow: "rgba(6,182,212,0.12)" },
];

export default function ServicesHubPage() {
  const { language, isRtl } = useLanguage();
  const [activeService, setActiveService] = useState(0);
  const [mounted, setMounted] = useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const pageRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: pageRef, offset: ["start start", "end end"] });
  const yBg = useTransform(scrollYProgress, [0, 1], [0, 200]);

  const currentService = SERVICES[activeService];
  const currentColor = SERVICE_COLORS[activeService];
  const Icon = SERVICE_ICONS[currentService.iconName] || Briefcase;

  const encodedMsg = encodeURIComponent(
    `مرحباً فريق أركان 👋\nأنا مهتم بخدمة: ${currentService.arabicTitle}\nأرجو التواصل معي لمعرفة التفاصيل والباقات المتاحة.`
  );
  const waLink = `${CONTACT_INFO.whatsapp}?text=${encodedMsg}`;

  if (!mounted) {
    return <div className="relative w-full overflow-hidden bg-[#020509] min-h-screen pb-32" />;
  }

  return (
    <div className="relative w-full overflow-hidden bg-[#020509] min-h-screen pb-32" ref={pageRef} dir={isRtl ? "rtl" : "ltr"}>

      {/* ── AMBIENT BACKGROUND ── */}
      <motion.div style={{ y: yBg }} className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[900px] h-[900px] bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.06),transparent_60%)]" />
        <div className="absolute bottom-1/3 left-[-10%] w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(30,58,138,0.07)_0%,transparent_60%)] blur-[120px]" />
      </motion.div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:4rem_4rem] z-0 pointer-events-none [mask-image:linear-gradient(to_bottom,black,transparent_80%)]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-40 lg:pt-52">

        {/* ── PAGE HEADER ── */}
        <div className="text-center mb-20 space-y-6 max-w-4xl mx-auto">
          <motion.span
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-black tracking-widest text-accent bg-accent/10 border border-accent/20 uppercase backdrop-blur-md shadow-[0_0_20px_rgba(212,175,55,0.1)]"
          >
            <Award className="w-4 h-4" />
            {language === "ar" ? "ترسانة خدماتنا الاحترافية" : "Our Premium Service Arsenal"}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl sm:text-7xl font-black tracking-tight text-white leading-tight"
          >
            {language === "ar" ? (
              <>خدمات مصمَّمة لـ<span className="text-gold-gradient drop-shadow-[0_0_20px_rgba(212,175,55,0.5)]"> النمو الحقيقي</span></>
            ) : (
              <>Built for <span className="text-gold-gradient drop-shadow-[0_0_20px_rgba(212,175,55,0.5)]">Real Growth</span></>
            )}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 max-w-2xl mx-auto text-lg sm:text-xl font-light leading-relaxed"
          >
            {language === "ar"
              ? "لا خدمات تقليدية. كل حل صُمِّم بدقة لمضاعفة أرباحك وتصدُّر سوقك بثقة وبيانات."
              : "No generic services. Each solution is engineered to double revenue and dominate your market with data."}
          </motion.p>
        </div>

        {/* ── SPLIT LAYOUT: Sidebar Menu + Detail Panel ── */}
        <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-8 items-start">

          {/* LEFT: Service Accordion Menu */}
          <div className="space-y-2.5">
            {SERVICES.map((srv, idx) => {
              const SrvIcon = SERVICE_ICONS[srv.iconName] || Briefcase;
              const color = SERVICE_COLORS[idx];
              const isActive = activeService === idx;
              return (
                <motion.button
                  key={srv.id}
                  onClick={() => setActiveService(idx)}
                  initial={{ opacity: 0, x: isRtl ? 40 : -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.07 }}
                  className={`w-full ${isRtl ? "text-right" : "text-left"} group relative overflow-hidden rounded-2xl border transition-all duration-500 ${
                    isActive
                      ? `${color.border} bg-gradient-to-r ${color.from} ${color.to} shadow-[0_0_30px_${color.glow}]`
                      : "border-white/5 bg-white/[0.02] hover:border-white/15 hover:bg-white/[0.04]"
                  }`}
                >
                  <div className="flex items-center gap-4 px-5 py-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-all duration-500 ${
                      isActive ? "bg-accent text-[#090D1A] shadow-[0_0_20px_rgba(212,175,55,0.4)]" : "bg-white/5 text-slate-400 group-hover:bg-white/10 group-hover:text-white"
                    }`}>
                      <SrvIcon className="w-6 h-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className={`font-black text-sm tracking-wide ${isActive ? "text-white" : "text-slate-300 group-hover:text-white"}`}>
                        {language === "ar" ? srv.arabicTitle : srv.title}
                      </div>
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          className="text-xs text-slate-400 mt-1 font-light leading-relaxed line-clamp-2"
                        >
                          {srv.shortDesc}
                        </motion.div>
                      )}
                    </div>
                    <ChevronDown className={`w-4 h-4 shrink-0 transition-transform duration-300 ${isActive ? "rotate-180 text-accent" : "text-slate-600"}`} />
                  </div>

                  {/* KPI strip */}
                  {isActive && srv.kpis[0] && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.1 }}
                      className="flex items-center gap-3 px-5 pb-4"
                    >
                      {srv.kpis.slice(0, 2).map((kpi, ki) => (
                        <span key={ki} className="text-xs bg-black/30 border border-white/10 rounded-full px-3 py-1 text-accent font-bold">
                          {kpi.value} <span className="text-slate-400 font-normal">{kpi.label}</span>
                        </span>
                      ))}
                    </motion.div>
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* RIGHT: Active Service Detail Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeService}
              initial={{ opacity: 0, x: isRtl ? -30 : 30, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: isRtl ? 30 : -30, scale: 0.98 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="relative rounded-[2.5rem] overflow-hidden"
            >
              {/* Background glow */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${currentColor.from} ${currentColor.to} opacity-60`}
                style={{ boxShadow: `inset 0 0 80px ${currentColor.glow}` }}
              />
              <div className="absolute inset-0 bg-[#090D1A]/75 backdrop-blur-xl" />
              <div className={`absolute inset-0 border ${currentColor.border} rounded-[2.5rem]`} />

              <div className="relative z-10 p-8 lg:p-12">

                {/* Header */}
                <div className="flex items-start justify-between mb-10 gap-4">
                  <div className={isRtl ? "text-right" : "text-left"}>
                    <div className="text-xs uppercase tracking-[0.2em] text-accent font-black mb-2">
                      {language === "ar" ? "خدمة أركان ديجيتال" : "Arkan Digital Service"}
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight">
                      {language === "ar" ? currentService.arabicTitle : currentService.title}
                    </h2>
                    <p className="text-slate-400 text-sm mt-3 leading-relaxed max-w-lg font-light">
                      {currentService.shortDesc}
                    </p>
                  </div>
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br from-[#040814] to-[#0A101E] ${currentColor.border} border flex items-center justify-center text-accent shrink-0 shadow-[0_0_25px_rgba(212,175,55,0.2)]`}>
                    <Icon className="w-10 h-10 drop-shadow-[0_0_10px_rgba(212,175,55,0.6)]" />
                  </div>
                </div>

                {/* KPI Metrics Bar */}
                <div className="grid grid-cols-3 gap-3 mb-10">
                  {currentService.kpis.map((kpi, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.08 }}
                      className="bg-black/30 border border-white/8 rounded-2xl p-4 text-center backdrop-blur-sm"
                    >
                      <div className="text-2xl font-black text-accent drop-shadow-[0_0_8px_rgba(212,175,55,0.5)]">{kpi.value}</div>
                      <div className="text-xs text-slate-400 mt-1 font-light tracking-wide">{kpi.label}</div>
                    </motion.div>
                  ))}
                </div>

                {/* Benefits Grid */}
                <div className="mb-10">
                  <div className={`text-xs uppercase tracking-widest text-accent font-black mb-5 ${isRtl ? "text-right" : "text-left"}`}>
                    {language === "ar" ? "ما الذي تحصل عليه" : "What You Get"}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {currentService.benefits.map((benefit, bIdx) => (
                      <motion.div
                        key={bIdx}
                        initial={{ opacity: 0, x: isRtl ? 20 : -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: bIdx * 0.06 }}
                        className="flex items-start gap-3 bg-white/[0.03] border border-white/5 rounded-xl px-4 py-3"
                      >
                        <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span className="text-slate-200 text-sm font-medium leading-snug">{benefit}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Methodology Steps */}
                <div className="mb-10">
                  <div className={`text-xs uppercase tracking-widest text-accent font-black mb-5 ${isRtl ? "text-right" : "text-left"}`}>
                    {language === "ar" ? "منهجية العمل" : "Our Methodology"}
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {currentService.methodology.map((step, sIdx) => (
                      <motion.div
                        key={sIdx}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 + sIdx * 0.07 }}
                        className={`bg-black/30 border border-white/8 rounded-2xl p-4 ${isRtl ? "text-right" : "text-left"}`}
                      >
                        <div className="text-3xl font-black text-white/10 mb-2">{step.step}</div>
                        <div className="text-white font-bold text-sm mb-1">{step.title}</div>
                        <div className="text-slate-500 text-xs leading-relaxed">{step.desc}</div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* FAQ */}
                <div className="mb-10">
                  <div className={`text-xs uppercase tracking-widest text-accent font-black mb-5 ${isRtl ? "text-right" : "text-left"}`}>
                    {language === "ar" ? "أسئلة شائعة" : "Common Questions"}
                  </div>
                  <div className="space-y-3">
                    {currentService.faqs.map((faq, fIdx) => (
                      <motion.div
                        key={fIdx}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.15 + fIdx * 0.07 }}
                        className={`bg-black/20 border border-white/5 rounded-xl p-4 ${isRtl ? "text-right" : "text-left"}`}
                      >
                        <p className="text-white font-bold text-sm mb-2">{faq.q}</p>
                        <p className="text-slate-400 text-xs leading-relaxed">{faq.a}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* CTAs */}
                <div className={`flex flex-wrap items-center gap-4 ${isRtl ? "justify-end" : "justify-start"}`}>
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 bg-[#25D366] hover:bg-[#20bc5a] text-white px-7 py-4 rounded-2xl font-black text-sm transition-all duration-300 shadow-[0_0_25px_rgba(37,211,102,0.3)] hover:shadow-[0_0_35px_rgba(37,211,102,0.5)] hover:scale-105"
                  >
                    <MessageSquare className="w-5 h-5" />
                    <span>{language === "ar" ? "طلب الخدمة عبر واتساب" : "Order via WhatsApp"}</span>
                    <ArrowUpRight className={`w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform ${isRtl ? "rotate-180" : ""}`} />
                  </a>
                  <a
                    href={`/services/${currentService.id}`}
                    className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-accent/30 text-white px-7 py-4 rounded-2xl font-bold text-sm transition-all duration-300"
                  >
                    {language === "ar" ? "الصفحة التفصيلية" : "Full Details Page"}
                  </a>
                </div>

              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ── WHY ARKAN: 3 PILLAR SECTION ── */}
        <section className="mt-40 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
          <div className={`text-center mb-16 space-y-4 relative z-10`}>
            <span className="text-xs uppercase tracking-widest text-accent font-black">
              {language === "ar" ? "لماذا نحن مختلفون" : "Why We're Different"}
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-white">
              {language === "ar" ? "مبادئنا الثلاثة الراسخة" : "Our Three Core Pillars"}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
            {[
              {
                icon: <Zap className="w-8 h-8" />,
                num: "01",
                title: language === "ar" ? "هندسة الأداء الفائق" : "Hyper-Performance Engineering",
                desc: language === "ar"
                  ? "نستخدم أحدث التقنيات مثل Next.js لبناء منصات فائقة السرعة تزيد من معدل التحويل بشكل ملحوظ وتضمن عدم فقدان أي عميل."
                  : "We use cutting-edge stacks like Next.js to build ultra-fast platforms that maximize conversion and ensure zero client drop-off."
              },
              {
                icon: <Target className="w-8 h-8" />,
                num: "02",
                title: language === "ar" ? "إعلانات مبنية على البيانات" : "Data-Driven Advertising",
                desc: language === "ar"
                  ? "لا نعتمد على التخمين. كل حملة مدعومة بتحليل دقيق لسلوك المستخدمين وتكامل عميق مع الـ API لتحقيق أعلى عائد استثماري."
                  : "No guesswork. Every campaign is backed by precise behavioral analytics and deep API integration for maximum ROI."
              },
              {
                icon: <BarChart className="w-8 h-8" />,
                num: "03",
                title: language === "ar" ? "شفافية ومساءلة مطلقة" : "Absolute Transparency",
                desc: language === "ar"
                  ? "ستعرف أين يذهب كل دولار وما هو العائد الدقيق بفضل تقاريرنا الحية ولوحات التحكم الاستثمارية المتكاملة."
                  : "Know where every dollar goes and the exact ROI, powered by our live dashboards and integrated investment panels."
              }
            ].map((pillar, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
                className="group relative bg-[#090D1A]/60 backdrop-blur-xl border border-white/5 hover:border-accent/30 rounded-[2rem] p-8 transition-all duration-500 overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-[50px] group-hover:bg-accent/10 transition-colors duration-700 pointer-events-none" />
                <div className="text-[4rem] font-black text-white/5 absolute top-4 right-6 select-none leading-none">{pillar.num}</div>
                <div className="relative z-10 space-y-5">
                  <div className="w-16 h-16 rounded-2xl bg-[#040814] border border-accent/20 flex items-center justify-center text-accent group-hover:scale-110 transition-transform duration-500">
                    {pillar.icon}
                  </div>
                  <h4 className={`text-xl font-black text-white ${isRtl ? "text-right" : "text-left"}`}>{pillar.title}</h4>
                  <p className={`text-slate-400 text-sm leading-relaxed ${isRtl ? "text-right" : "text-left"}`}>{pillar.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── FINAL CTA ── */}
        <section className="mt-40 relative z-10 pb-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-[3rem] overflow-hidden bg-[#090D1A]/80 backdrop-blur-xl border border-accent/20"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-accent/10 via-transparent to-blue-600/10 pointer-events-none" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-1 bg-gradient-to-r from-transparent via-accent to-transparent" />

            <div className="relative z-10 p-12 sm:p-20 text-center max-w-4xl mx-auto space-y-8">
              <span className="text-xs uppercase tracking-[0.2em] text-accent font-black block">
                {language === "ar" ? "استشارة مجانية" : "Free Consultation"}
              </span>
              <h3 className="text-3xl sm:text-5xl font-black text-white leading-tight">
                {language === "ar" ? "مش متأكد من الخدمة الأنسب لك؟" : "Not sure which service fits you?"}
              </h3>
              <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed">
                {language === "ar"
                  ? "احجز مكالمة تشخيصية مجانية لمدة 20 دقيقة مع خبرائنا. سنحلل وضعك ونقترح الحل الأمثل بدون أي التزام."
                  : "Book a free 20-minute diagnostic call with our senior analysts. We'll review your situation and propose the best fit — zero commitment."}
              </p>
              <div className="flex justify-center pt-2">
                <a
                  href={CONTACT_INFO.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#20bc5a] text-white px-12 py-5 rounded-2xl font-black text-base shadow-[0_0_30px_rgba(37,211,102,0.3)] hover:shadow-[0_0_45px_rgba(37,211,102,0.5)] hover:scale-105 transition-all duration-300"
                >
                  <MessageSquare className="w-6 h-6" />
                  <span>{language === "ar" ? "ابدأ الاستشارة المجانية الآن" : "Start Free Consultation Now"}</span>
                  <ArrowUpRight className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>
        </section>

      </div>
    </div>
  );
}
