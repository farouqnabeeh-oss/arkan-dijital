"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  ArrowRight,
  Trophy,
  TrendingUp,
  Award,
  ShieldAlert,
  ArrowUpRight,
  Activity,
  FileText,
  Target,
  BarChart2,
  CheckCircle2,
  PieChart
} from "lucide-react";
import { CASE_STUDIES, CONTACT_INFO } from "@/lib/data";
import { useLanguage } from "@/components/LanguageProvider";
import CTAButton from "@/components/CTAButton";

// Custom Growth Chart Component
const GrowthChart = ({ before, after, label, isRtl, language }: { before: number, after: number, label: string, isRtl: boolean, language: string }) => {
  const max = Math.max(before, after) * 1.2;
  const beforeHeight = (before / max) * 100;
  const afterHeight = (after / max) * 100;

  return (
    <div className="flex items-end gap-4 h-32 mt-4 mb-2">
      <div className="flex flex-col items-center gap-2 group w-1/2">
        <div className="text-xs font-bold text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity">{before}</div>
        <motion.div 
          initial={{ height: 0 }}
          whileInView={{ height: `${beforeHeight}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="w-full bg-slate-800 rounded-t-md relative overflow-hidden"
        >
           <div className="absolute inset-0 bg-gradient-to-t from-transparent to-slate-700/50"></div>
        </motion.div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">{language === "ar" ? "قبل أركان" : "Before"}</span>
      </div>
      <div className="flex flex-col items-center gap-2 group w-1/2">
        <div className="text-xs font-bold text-accent opacity-0 group-hover:opacity-100 transition-opacity">{after}</div>
        <motion.div 
          initial={{ height: 0 }}
          whileInView={{ height: `${afterHeight}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
          className="w-full bg-gold-gradient rounded-t-md relative overflow-hidden shadow-[0_0_15px_rgba(212,175,55,0.4)]"
        >
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.4),transparent)]"></div>
        </motion.div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-accent">{language === "ar" ? "بعد أركان" : "After"}</span>
      </div>
    </div>
  );
};

export default function PortfolioPage() {
  const { language, isRtl } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const pageRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: pageRef, offset: ["start start", "end end"] });

  // Parallax effects
  const yBg = useTransform(scrollYProgress, [0, 1], [0, 300]);

  if (!mounted) {
    return <div className="relative w-full overflow-hidden bg-[#020509] min-h-screen pb-32" />;
  }

  const arCases: Record<string, { title: string; challenge: string; solution: string; category: string; client: string; stats: any }> = {
    "case-ecom": {
      title: "كيف ضاعفنا مبيعات علامة الغالية للعطور بنسبة 310% خلال 4 أشهر",
      category: "إعلانات & CRO",
      client: "العطور الغالية",
      challenge: "معاناة من انخفاض معدل التحويل وارتفاع تكلفة الاستحواذ (CPA) مع بطء في صفحة الدفع.",
      solution: "هيكلة قمع إعلاني دقيق، برمجة صفحة دفع فائقة السرعة بـ Next.js، وربط Meta Conversions API.",
      stats: { before: 200, after: 820, label: "المبيعات الشهرية" }
    },
    "case-realestate": {
      title: "توليد مبيعات عقارية مؤكدة بقيمة 15 مليون دولار في دبي",
      category: "إعلانات & SEO",
      client: "مجموعة أرز العقارية",
      challenge: "إهدار الميزانية على عملاء غير مؤهلين مالياً مما تسبب في ضغط على فريق المبيعات.",
      solution: "أداة تصفية تفاعلية للمشترين (Property Finder Widget) وحملات إعلانية عالية الدقة على Google Search.",
      stats: { before: 10, after: 125, label: "العملاء المؤهلون" }
    },
    "case-saas": {
      title: "استراتيجية سيو رفعت زوار منصة تقنية إلى 100 ألف شهرياً",
      category: "سيو & نمو عضوي",
      client: "بي فلو العربية",
      challenge: "صعوبة في جذب زوار جدد بشكل طبيعي بسبب المنافسة العالية وتكلفة الإعلانات المرتفعة في قطاع SaaS.",
      solution: "خارطة محتوى ثنائية اللغة، حلول Technical SEO قوية، وهيكلة روابط لتسريع الأرشفة.",
      stats: { before: 15, after: 100, label: "الزيارات بالألف" }
    }
  };

  return (
    <div className="relative w-full overflow-hidden bg-[#020509] min-h-screen pb-32" ref={pageRef} dir={isRtl ? "rtl" : "ltr"}>

      {/* ── PARALLAX AMBIENT BACKGROUND ── */}
      <motion.div style={{ y: yBg }} className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 inset-x-0 h-[800px] bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.08),transparent_70%)]" />
        <div className="absolute top-1/2 left-[-10%] w-[50vw] h-[50vw] rounded-full bg-[radial-gradient(circle,rgba(30,58,138,0.08)_0%,transparent_70%)] blur-[120px]" />
        <div className="absolute bottom-0 right-[-10%] w-[60vw] h-[60vw] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.05)_0%,transparent_60%)] blur-[150px]" />
      </motion.div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] z-0 pointer-events-none [mask-image:linear-gradient(to_bottom,black,transparent_80%)]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-40 lg:pt-48">

        {/* ── 1. CINEMATIC HERO ── */}
        <section className="relative pb-32 text-center space-y-8 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-black tracking-widest text-[#090D1A] bg-gold-gradient uppercase shadow-[0_0_30px_rgba(212,175,55,0.4)]"
          >
            <Trophy className="w-4 h-4" />
            <span>{language === "ar" ? "سجل الانجازات الموثقة" : "Audited Track Record"}</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight text-white leading-[1.1]"
          >
            {language === "ar" ? (
              <>أرقام ونسب <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#FFF8D6] to-[#AA7C11] filter drop-shadow-[0_0_20px_rgba(212,175,55,0.3)]">لا تقبل الجدل</span></>
            ) : (
              <>Numbers that <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#FFF8D6] to-[#AA7C11] filter drop-shadow-[0_0_20px_rgba(212,175,55,0.3)]">Speak Volumes</span></>
            )}
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-slate-400 text-lg sm:text-xl font-light leading-relaxed max-w-2xl mx-auto"
          >
            {language === "ar"
              ? "نحن لا نعتمد على الظنون أو المشاعر البصرية فحسب. نحن نثبت هندسة نجاحنا بلغة البيانات، نمو المبيعات، والعوائد الفعلية."
              : "We don't rely on assumptions or mere aesthetics. We prove our engineered success through hard data, sales growth, and actual ROI."}
          </motion.p>
        </section>

        {/* ── 2. INVESTMENT DASHBOARD STYLE PORTFOLIO ── */}
        <div className="space-y-40 mt-10">
          {CASE_STUDIES.map((study, idx) => {
            const isEven = idx % 2 === 0;
            const arData = arCases[study.id];

            return (
              <motion.div
                key={study.id}
                id={study.id}
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-150px" }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="relative"
              >
                {/* Background Glow per item */}
                <div className={`absolute top-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-accent/5 rounded-full blur-[120px] pointer-events-none z-0 ${isEven ? "left-[-20%]" : "right-[-20%]"}`} />

                <div className={`flex flex-col lg:flex-row gap-12 lg:gap-20 items-stretch relative z-10 ${isEven ? "" : "lg:flex-row-reverse"}`}>

                  {/* Left: Interactive Data Dashboard */}
                  <div className="w-full lg:w-5/12 flex flex-col">
                    <div className="bg-[#090D1A]/80 backdrop-blur-2xl border border-accent/20 rounded-[2.5rem] p-8 sm:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.8)] h-full flex flex-col relative overflow-hidden group hover:border-accent/50 transition-colors duration-700">
                      
                      {/* Top accent line */}
                      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-50 group-hover:opacity-100 transition-opacity"></div>

                      <div className="flex justify-between items-center mb-10">
                        <span className="text-xs font-black uppercase text-accent tracking-widest px-3 py-1 bg-accent/10 rounded-full border border-accent/20">
                          {language === "ar" ? arData.client : study.client}
                        </span>
                        <PieChart className="w-6 h-6 text-slate-500 group-hover:text-accent transition-colors" />
                      </div>

                      <h3 className={`text-2xl sm:text-3xl font-black text-white mb-8 leading-tight ${isRtl ? "text-right" : "text-left"}`}>
                        {language === "ar" ? arData.title : study.title}
                      </h3>

                      {/* Growth Chart */}
                      <div className="mb-10">
                         <span className={`block text-[10px] uppercase font-bold tracking-widest text-slate-500 mb-2 ${isRtl ? "text-right" : "text-left"}`}>
                           {language === "ar" ? "مؤشر النمو (Growth Index)" : "Growth Index"}
                         </span>
                         <GrowthChart 
                           before={arData?.stats?.before || 10} 
                           after={arData?.stats?.after || 100} 
                           label={arData?.stats?.label || "Growth"} 
                           isRtl={isRtl} 
                           language={language} 
                         />
                      </div>

                      {/* KPI Grid */}
                      <div className="grid grid-cols-2 gap-4 mt-auto">
                        {study.results.slice(0,2).map((res, rIdx) => (
                          <div key={rIdx} className="bg-white/[0.02] border border-white/5 rounded-2xl p-4 text-center group-hover:bg-accent/[0.02] transition-colors">
                            <span className="block text-2xl font-black text-white drop-shadow-md">{res.value}</span>
                            <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">
                               {language === "ar" && res.label === "Sales Increase" ? "زيادة المبيعات" :
                                language === "ar" && res.label === "ROAS (Return on Ad Spend)" ? "العائد الإعلاني" :
                                language === "ar" && res.label === "Qualified Leads" ? "عملاء مؤهلون" :
                                language === "ar" && res.label === "Organic Visitors" ? "زوار شهرياً" : res.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right: Narrative Details */}
                  <div className={`w-full lg:w-7/12 py-6 flex flex-col justify-center ${isRtl ? "text-right" : "text-left"}`}>
                    
                    <div className="space-y-12">
                      {/* Challenge */}
                      <div className="relative">
                        <div className={`absolute top-0 w-1 h-full bg-red-500/20 rounded-full ${isRtl ? "right-0" : "left-0"}`}></div>
                        <div className={isRtl ? "pr-6" : "pl-6"}>
                          <div className="flex items-center gap-2 mb-3">
                            <Target className="w-5 h-5 text-red-400" />
                            <h4 className="text-lg font-bold text-white">{language === "ar" ? "التحدي" : "The Challenge"}</h4>
                          </div>
                          <p className="text-slate-400 text-base leading-relaxed font-light">
                            {language === "ar" ? arData.challenge : study.challenge}
                          </p>
                        </div>
                      </div>

                      {/* Solution */}
                      <div className="relative">
                        <div className={`absolute top-0 w-1 h-full bg-accent/40 rounded-full ${isRtl ? "right-0" : "left-0"}`}></div>
                        <div className={isRtl ? "pr-6" : "pl-6"}>
                          <div className="flex items-center gap-2 mb-3">
                            <Activity className="w-5 h-5 text-accent" />
                            <h4 className="text-lg font-bold text-white">{language === "ar" ? "الهندسة المطبقة (الحل)" : "The Engineered Solution"}</h4>
                          </div>
                          <p className="text-slate-300 text-base leading-relaxed font-light">
                            {language === "ar" ? arData.solution : study.solution}
                          </p>
                        </div>
                      </div>

                      {/* Results Checklist */}
                      <div className="relative">
                         <div className={`absolute top-0 w-1 h-full bg-emerald-500/40 rounded-full ${isRtl ? "right-0" : "left-0"}`}></div>
                         <div className={isRtl ? "pr-6" : "pl-6"}>
                            <h4 className={`text-lg font-bold text-white mb-4 ${isRtl ? "text-right" : "text-left"}`}>{language === "ar" ? "النتائج الرئيسية" : "Key Results"}</h4>
                            <ul className="space-y-3">
                              {study.results.map((res, i) => (
                                <li key={i} className="flex items-center gap-3">
                                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                                  <span className="text-slate-300 text-sm font-medium">
                                    <strong className="text-white mr-1 ml-1">{res.value}</strong> 
                                    {language === "ar" && res.label === "Sales Increase" ? "نمو في المبيعات" :
                                     language === "ar" && res.label === "ROAS (Return on Ad Spend)" ? "مضاعفة العائد الإعلاني" :
                                     language === "ar" && res.label === "Qualified Leads" ? "العملاء المؤهلين" :
                                     language === "ar" && res.label === "Organic Visitors" ? "زائر عضوي شهرياً" : res.label}
                                  </span>
                                </li>
                              ))}
                            </ul>
                         </div>
                      </div>
                    </div>

                    <div className={`mt-12 pt-8 border-t border-white/5 ${isRtl ? "text-right" : "text-left"}`}>
                      <CTAButton
                        href={`${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(
                          language === "ar"
                            ? `مرحباً، أريد تطبيق استراتيجية نمو مشابهة لـ (${arData.client}) لمشروعي.`
                            : `Hello, I want to apply a growth strategy similar to (${study.client}) for my project.`
                        )}`}
                        variant="secondary"
                        className="px-8 py-4 font-bold tracking-widest text-xs uppercase"
                        external
                      >
                        {language === "ar" ? "استنسخ هذا النجاح لمشروعك" : "Replicate This Success"}
                      </CTAButton>
                    </div>

                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ── 3. NDA COMPLIANCE TRUST SECTION ── */}
        <section className="mt-40 relative z-10">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-gradient-to-r from-[#040814] to-[#0A101E] p-10 sm:p-14 rounded-[3rem] border border-accent/20 relative overflow-hidden flex flex-col md:flex-row gap-10 items-center shadow-2xl"
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-accent/5 rounded-bl-full filter blur-2xl" />

              <div className="w-20 h-20 rounded-3xl bg-accent/5 border border-accent/20 flex items-center justify-center text-accent shrink-0 shadow-inner">
                <ShieldAlert className="w-10 h-10" />
              </div>

              <div className={`space-y-3 ${isRtl ? "text-right" : "text-left"}`}>
                <h3 className="text-2xl font-black text-white flex items-center gap-3 justify-start">
                  <Award className="w-6 h-6 text-accent" />
                  <span>{language === "ar" ? "التزام كامل باتفاقيات حفظ السرية (NDA)" : "100% Client NDA Compliant"}</span>
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed font-light">
                  {language === "ar"
                    ? "نحن نؤمن بأهمية الثقة. نعمل تحت لوائح واتفاقيات صارمة لحفظ سرية بيانات عملائنا من الشركات. تم تعديل الأسماء وتعميم بعض مؤشرات الأداء الحساسة في هذا العرض احتراماً لخصوصية العملاء وحمايتهم من المنافسة المباشرة في السوق."
                    : "Trust is paramount. We operate under strict B2B Non-Disclosure Agreements. Select client details or exact conversion funnels are structurally generalized in this catalog to protect proprietary market share."}
                </p>
              </div>

            </motion.div>
          </div>
        </section>

        {/* ── 4. FINAL GRAND CTA ── */}
        <section className="mt-40 relative z-10">
          <div className="max-w-5xl mx-auto text-center">

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-[#090D1A]/80 backdrop-blur-3xl p-16 sm:p-24 rounded-[4rem] border border-accent/30 relative overflow-hidden shadow-[0_30px_100px_rgba(0,0,0,0.8)]"
            >
              <div className="absolute -bottom-32 left-1/2 transform -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.15)_0%,transparent_70%)] blur-[60px] pointer-events-none" />

              <span className="text-xs uppercase tracking-[0.2em] text-accent font-black block mb-6 drop-shadow-md">
                {language === "ar" ? "دعنا نبني قصة نجاحك التالية" : "Become Our Next Success Story"}
              </span>

              <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tight mb-8 leading-[1.15]">
                {language === "ar" ? (
                  <>هل أنت مستعد لتكون <br /><span className="text-gold-gradient">قصة نجاحنا القادمة؟</span></>
                ) : (
                  <>Ready to engineer <br /><span className="text-gold-gradient">your brand breakout?</span></>
                )}
              </h2>

              <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed mb-12">
                {language === "ar"
                  ? "سواء كنت تريد إطلاق حملات إعلانية عالية الكثافة، أو بناء منصات برمجية سريعة التحميل وخالية من العقبات، نحن هنا لمساعدتك على الهيمنة وتصدر السوق."
                  : "Whether you need high-intensity ad management or bespoke, lightning-fast web applications, we provide the architecture to dominate."}
              </p>

              <div className="flex justify-center">
                <CTAButton href="/contact" variant="primary" className="px-12 py-5 text-lg font-black shadow-[0_0_40px_rgba(212,175,55,0.4)] relative overflow-hidden group/btn rounded-full uppercase tracking-widest hover:scale-105 transition-transform duration-300">
                  <span className="relative z-10 flex items-center gap-3">
                    <span>{language === "ar" ? "احجز استشارتك الآن" : "Apply for Strategy Brief"}</span>
                    <ArrowUpRight className="w-6 h-6 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                  </span>
                </CTAButton>
              </div>

            </motion.div>

          </div>
        </section>

      </div>
    </div>
  );
}
