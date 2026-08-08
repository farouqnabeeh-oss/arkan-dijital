"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  Star,
  ArrowRight,
  Gem,
  ShieldCheck,
  ChevronDown,
  TrendingUp,
  Calculator,
  ArrowUpRight,
  Sparkles,
  Zap,
  Flame,
  Award
} from "lucide-react";
import { PRICING_CATEGORIES, INDIVIDUAL_SERVICES, CONTACT_INFO, PricingCategoryId } from "@/lib/data";
import { useLanguage } from "@/components/LanguageProvider";

/* ─── Floating Particle Component ─── */
function FloatingParticle({ delay, duration, x, y, size }: { delay: number; duration: number; x: string; y: string; size: number }) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        left: x,
        top: y,
        width: size,
        height: size,
        background: `radial-gradient(circle, rgba(212,175,55,${size > 4 ? 0.3 : 0.5}) 0%, transparent 70%)`,
      }}
      animate={{
        y: [0, -30, 0, 20, 0],
        x: [0, 15, -10, 5, 0],
        opacity: [0, 1, 0.6, 1, 0],
        scale: [0.8, 1.2, 1, 1.1, 0.8],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

/* ─── Decorative Grid Background ─── */
function GridBackground() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.03]">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(212,175,55,1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(212,175,55,1) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />
    </div>
  );
}

/* ─── Shimmer Text ─── */
function ShimmerText({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`relative inline-block ${className}`}>
      <span className="text-gold-gradient">{children}</span>
      <motion.span
        className="absolute inset-0 overflow-hidden"
        style={{
          background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.15) 50%, transparent 100%)",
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

// Custom FAQ Accordion Item Component
function FAQItem({ questionAr, questionEn, answerAr, answerEn, language }: {
  questionAr: string;
  questionEn: string;
  answerAr: string;
  answerEn: string;
  language: string;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-white/[0.05] last:border-none py-6">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between gap-4 hover:text-accent transition-colors duration-300 group cursor-pointer focus:outline-none ${language === "ar" ? "text-right" : "text-left"}`}
      >
        <span className={`text-white font-bold text-sm sm:text-base group-hover:text-accent transition-colors duration-300 flex-1 ${language === "ar" ? "pl-6 text-right" : "pr-6 text-left"}`}>
          {language === "ar" ? questionAr : questionEn}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
            isOpen ? "border-accent/30 bg-accent/5 text-accent" : "border-white/10 text-slate-400"
          }`}
        >
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 border-t border-white/5">
              <p className={`text-slate-400 text-sm leading-relaxed pt-4 ${language === "ar" ? "text-right" : "text-left"}`}>
                {language === "ar" ? answerAr : answerEn}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function PricingPage() {
  const { language, isRtl } = useLanguage();
  const [market, setMarket] = useState<"intl" | "gaza">("intl");
  const [activeCategory, setActiveCategory] = useState<PricingCategoryId | "individual">("web");
  const [mounted, setMounted] = useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  // ROI Calculator State
  const [calcBudget, setCalcBudget] = useState(2000);
  const [calcIndustry, setCalcIndustry] = useState<"ecom" | "leads" | "saas" | "services">("ecom");

  if (!mounted) {
    return <div className="relative w-full min-h-screen py-16 overflow-hidden bg-[#090D1A]" />;
  }

  const categories = [
    { id: "web", labelAr: "تصميم وتطوير المواقع", labelEn: "Web Dev & Apps" },
    { id: "social", labelAr: "إدارة السوشيال ميديا", labelEn: "Social Media" },
    { id: "ads", labelAr: "حملات الإعلانات", labelEn: "Paid Ads" },
    { id: "identity", labelAr: "الهوية البصرية", labelEn: "Brand Identity" },
    { id: "graphic", labelAr: "التصميم الجرافيكي", labelEn: "Graphic Design" },
    { id: "video", labelAr: "إنتاج الفيديو", labelEn: "Video Production" },
    { id: "individual", labelAr: "الخدمات الفردية", labelEn: "À La Carte Services" },
  ];

  const filteredPackages =
    activeCategory === "individual" ? [] : PRICING_CATEGORIES[activeCategory] || [];

  // Calculator Calculation details
  const getCalculatedMetrics = () => {
    let costPerLead = 20;
    let avgRoas = 4.2;
    let label = language === "ar" ? "مبيعات مقدرة" : "Est. Conversions";

    if (calcIndustry === "leads") {
      costPerLead = 35;
      avgRoas = 6.8;
      label = language === "ar" ? "عملاء مؤهلين" : "Est. Qualified Leads";
    } else if (calcIndustry === "saas") {
      costPerLead = 45;
      avgRoas = 3.5;
      label = language === "ar" ? "مشتركين جدد" : "Est. SaaS Signups";
    } else if (calcIndustry === "services") {
      costPerLead = 15;
      avgRoas = 5.0;
      label = language === "ar" ? "عملاء محتملين" : "Est. Leads Generated";
    }

    const estLeads = Math.floor(calcBudget / costPerLead);
    const estRevenue = Math.floor(calcBudget * avgRoas);

    // Recommended package based on budget (references the Paid Ads tiers)
    let recommendedPack = "Growth Ads";
    let retainerFee = market === "gaza" ? "₪199/mo" : "$329/mo";
    if (calcBudget <= 1200) {
      recommendedPack = "Starter Ads";
      retainerFee = market === "gaza" ? "₪109/mo" : "$164/mo";
    } else if (calcBudget > 1200 && calcBudget <= 3000) {
      recommendedPack = "Growth Ads";
      retainerFee = market === "gaza" ? "₪199/mo" : "$329/mo";
    } else if (calcBudget > 3000 && calcBudget <= 6000) {
      recommendedPack = "Pro Ads";
      retainerFee = market === "gaza" ? "₪329/mo" : "$549/mo";
    } else {
      recommendedPack = "Gold Ads";
      retainerFee = market === "gaza" ? "₪549/mo" : "$879/mo";
    }

    const recPackAr = recommendedPack === "Starter Ads" ? "باقة البداية للإعلانات" :
      recommendedPack === "Growth Ads" ? "باقة النمو للإعلانات" :
        recommendedPack === "Pro Ads" ? "باقة الاحتراف للإعلانات" : "الباقة الذهبية للإعلانات";

    return {
      estLeads,
      estRevenue,
      avgRoas,
      recommendedPack: language === "ar" ? recPackAr : recommendedPack,
      retainerFee,
      metricLabel: label
    };
  };

  const calcResults = getCalculatedMetrics();

  const faqs = [
    {
      qAr: "هل ميزانية الإعلانات مشمولة في أسعار الباقات؟",
      qEn: "Are advertising spend budgets included in the package prices?",
      aAr: "لا، ميزانية الإنفاق الإعلاني (Ad Spend) تُدفع مباشرة للمنصات الإعلانية (مثل ميتا، جوجل) عبر بطاقتك الائتمانية. أسعار باقاتنا تغطي فقط رسوم الإدارة والتحليل والتحسين المستمر وتصميم الإعلانات وكتابة النصوص من قبل خبراء الوكالة.",
      aEn: "No, the ad spend budget is paid directly to the ad platforms (Meta, Google, TikTok, etc.) via your own credit card. Our package pricing covers only campaign management, setup, graphics design, strategic copywriting, and continuous performance optimization."
    },
    {
      qAr: "هل تقدمون ضمانات محددة للمبيعات أو النتائج؟",
      qEn: "Do you offer specific sales or ROI guarantees?",
      aAr: "نحن نضمن تطبيق أفضل الممارسات البرمجية والتسويقية وإدارة ميزانيتك بأقصى كفاءة لتقليل التكلفة ورفع العائد. لا يمكن لأي وكالة محترفة أن تضمن مبيعات محددة نظراً لتدخل عوامل خارجية مثل جودة منتجك، والتسعير، وسلوك السوق، ولكننا نلتزم بتقديم تقارير دقيقة ومؤشرات أداء حقيقية.",
      aEn: "We guarantee the implementation of top-tier strategy and micro-managing your budget to reduce cost-per-lead and scale profits. No professional agency can guarantee exact revenue figures due to external factors (product appeal, shipping fees, local competitors), but we commit to data-backed performance and complete transparency."
    },
    {
      qAr: "كم من الوقت يستغرق البدء في رؤية نتائج ملموسة؟",
      qEn: "How long does it take to start seeing measurable results?",
      aAr: "بالنسبة للحملات الإعلانية، تبدأ البيانات والنتائج الأولية بالظهور خلال الأسبوع الأول من الإطلاق. ومع ذلك، تحتاج الحملات من 2 إلى 4 أسابيع من التحسين المستمر واختبار الجمهور (A/B Testing) وتدريب الخوارزميات للوصول إلى مرحلة الاستقرار وتحقيق أفضل عائد استثماري.",
      aEn: "For paid advertising, initial traction and traffic appear within the first few days of launching. However, campaigns require 2 to 4 weeks of continuous A/B testing, audience profiling, and pixel machine learning to stabilize and scale profitably."
    },
    {
      qAr: "ما هي شروط الدفع والتعاقد لباقات التشغيل الشهري؟",
      qEn: "What are the payment terms and contracts for monthly retainers?",
      aAr: "تُدفع رسوم الباقات الشهرية مقدماً في بداية كل دورة فوترة (30 يوماً). لا يوجد التزام طويل الأجل للباقات الأساسية، ويمكنك إلغاء الخدمة أو ترقيتها قبل 7 أيام من موعد تجديد الفوترة التالي بكل بساطة.",
      aEn: "Monthly management retainers are billed in advance at the start of each 30-day billing cycle. There are no locking long-term contracts for standard tiers; you can cancel, pause, or upgrade your service with a simple 7-day notice before the next billing cycle."
    },
    {
      qAr: "كيف يتم التنسيق والتواصل بيننا وبين فريق العمل؟",
      qEn: "How do we communicate and coordinate with your execution team?",
      aAr: "نخصص لكل عميل مدير حساب استراتيجي يكون حلقة الوصل، وننشئ مجموعة عمل خاصة على واتساب أو تيليجرام للتواصل السريع اليومي. بالإضافة إلى ذلك، نوفر لوحة تحكم تفصيلية مباشرة وتحديثات أسبوعية لمراجعة سير العمل والنتائج.",
      aEn: "We assign a dedicated Account Director for your brand as a single point of contact and establish a private WhatsApp group for daily communication. Furthermore, we compile real-time analytical dashboards and send comprehensive weekly updates."
    }
  ];

  return (
    <div className="relative w-full min-h-screen py-16 overflow-hidden bg-[#090D1A]" dir={isRtl ? "rtl" : "ltr"}>

      {/* ── AMBIENT LUXURY GRADIENTS ── */}
      <GridBackground />
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[80vw] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.06),transparent_70%)] blur-[100px]" />
        <div className="absolute bottom-[10%] right-[-15%] w-[600px] h-[600px] bg-accent/[0.04] rounded-full blur-[150px]" />
        <div className="absolute top-[40%] left-[-15%] w-[500px] h-[500px] bg-blue-900/[0.08] rounded-full blur-[130px]" />
      </div>

      {/* Floating particles */}
      <FloatingParticle delay={0} duration={6} x="10%" y="25%" size={5} />
      <FloatingParticle delay={1} duration={8} x="85%" y="15%" size={4} />
      <FloatingParticle delay={2} duration={7} x="25%" y="60%" size={6} />
      <FloatingParticle delay={3} duration={9} x="70%" y="45%" size={3} />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-20 pb-32">

        {/* ── 1. CINEMATIC HERO ── */}
        <div className="text-center mb-20 space-y-6 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold tracking-[0.2em] text-accent bg-accent/[0.06] border border-accent/20 uppercase relative overflow-hidden"
          >
            <motion.div
              className="absolute inset-0 -translate-x-full"
              style={{ background: "linear-gradient(90deg, transparent, rgba(212,175,55,0.1), transparent)" }}
              animate={{ translateX: ["calc(-100%)", "calc(200%)"] }}
              transition={{ duration: 3, repeat: Infinity, repeatDelay: 4, ease: "easeInOut" }}
            />
            <Gem className="w-4 h-4 text-accent" />
            <span>{language === "ar" ? "باقات النمو والتشغيل" : "Growth Retainers & Plans"}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.7 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white leading-[1.15]"
          >
            {language === "ar" ? (
              <>استثماراتك <ShimmerText>الذكية للنمو</ShimmerText></>
            ) : (
              <>Your Smart <ShimmerText>Scaling Retainers</ShimmerText></>
            )}
          </motion.h1>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mx-auto w-32 h-[1px] bg-gradient-to-r from-transparent via-accent/50 to-transparent"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="text-slate-400 text-base sm:text-lg font-light leading-relaxed max-w-2xl mx-auto"
          >
            {language === "ar"
              ? "اختر الباقة المناسبة لأهدافك ونوع عملك. تواصل معنا لبدء تنفيذ فائق السرعة والأداء وبشفافية مطلقة."
              : "Choose the package tailored to your operations. Partner with us for high-performance building and data-backed scale."}
          </motion.p>
        </div>

        {/* ── MARKET / CURRENCY SWITCH ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="flex flex-col items-center gap-3 mb-10"
        >
          <span className="text-[11px] uppercase tracking-[0.15em] text-slate-500 font-bold">
            {language === "ar" ? "اختر السوق" : "Select Your Market"}
          </span>
          <div className="bg-[#0a0f1e]/90 border border-white/[0.08] p-1.5 rounded-full inline-flex relative shadow-[0_0_30px_rgba(0,0,0,0.5)] backdrop-blur-xl">
            {[
              { id: "intl", labelAr: "خارج القطاع (دولار $)", labelEn: "International (USD $)" },
              { id: "gaza", labelAr: "داخل القطاع (شيكل ₪)", labelEn: "Inside Gaza (ILS ₪)" },
            ].map((m) => (
              <button
                key={m.id}
                onClick={() => setMarket(m.id as "intl" | "gaza")}
                className={`relative z-10 px-5 sm:px-7 py-3 rounded-full text-xs sm:text-sm font-bold transition-all duration-500 cursor-pointer ${market === m.id ? "text-[#090D1A]" : "text-slate-400 hover:text-white"
                  }`}
              >
                {market === m.id && (
                  <motion.div
                    layoutId="activeMarket"
                    className="absolute inset-0 bg-gold-gradient rounded-full -z-10 shadow-[0_0_20px_rgba(212,175,55,0.4)]"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                {language === "ar" ? m.labelAr : m.labelEn}
              </button>
            ))}
          </div>
        </motion.div>

        {/* ── 2. CATEGORY TOGGLE CONTROL PANEL ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex justify-center mb-20 flex-wrap"
        >
          <div className="bg-[#0a0f1e]/90 border border-white/[0.08] p-2 rounded-full inline-flex flex-wrap justify-center gap-1 relative shadow-[0_0_30px_rgba(0,0,0,0.5)] backdrop-blur-xl">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as any)}
                className={`relative z-10 px-6 sm:px-8 py-3.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-500 cursor-pointer ${activeCategory === cat.id
                    ? "text-[#090D1A]"
                    : "text-slate-400 hover:text-white"
                  }`}
              >
                {activeCategory === cat.id && (
                  <motion.div
                    layoutId="activePricingCategory"
                    className="absolute inset-0 bg-gold-gradient rounded-full -z-10 shadow-[0_0_20px_rgba(212,175,55,0.4)]"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                {language === "ar" ? cat.labelAr : cat.labelEn}
              </button>
            ))}
          </div>
        </motion.div>

        {/* ── 3b. INDIVIDUAL / À LA CARTE SERVICES TABLE ── */}
        {activeCategory === "individual" && (
          <motion.div
            key="individual"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto bg-[#0a0f1e]/90 backdrop-blur-xl border border-white/[0.08] rounded-[2rem] overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.4)]"
          >
            {INDIVIDUAL_SERVICES.map((svc, idx) => (
              <a
                key={svc.name.en}
                href={`https://wa.me/${CONTACT_INFO.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(
                  language === "ar"
                    ? `مرحباً أركان ديجيتال، أريد الاستفسار عن خدمة "${svc.name.ar}" (${market === "gaza" ? svc.priceGaza : svc.priceIntl}).`
                    : `Hello Arkan Digital, I'd like to ask about the "${svc.name.en}" service (${market === "gaza" ? svc.priceGaza : svc.priceIntl}).`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center justify-between gap-4 px-6 sm:px-9 py-5 sm:py-6 hover:bg-accent/[0.04] transition-colors duration-300 group cursor-pointer ${idx !== INDIVIDUAL_SERVICES.length - 1 ? "border-b border-white/[0.05]" : ""
                  } ${isRtl ? "flex-row" : "flex-row"}`}
              >
                <span className="text-white font-bold text-sm sm:text-base group-hover:text-accent transition-colors">
                  {language === "ar" ? svc.name.ar : svc.name.en}
                </span>
                <span className="flex items-center gap-3 shrink-0">
                  <span className="text-accent font-black text-lg sm:text-xl">
                    {market === "gaza" ? svc.priceGaza : svc.priceIntl}
                  </span>
                  <ArrowRight className={`w-4 h-4 text-slate-500 group-hover:text-accent transition-colors ${isRtl ? "rotate-180" : ""}`} />
                </span>
              </a>
            ))}
          </motion.div>
        )}

        {/* ── 3. CINEMATIC PACKAGES GRID ── */}
        {activeCategory !== "individual" && (
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory + market}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center items-stretch"
          >
            {filteredPackages.map((pkg, idx) => {
              const isPopular = pkg.isPopular;

              const pkgName = language === "ar" ? pkg.name.ar : pkg.name.en;
              const pkgDescription = language === "ar" ? pkg.description.ar : pkg.description.en;
              const pkgFeatures = language === "ar" ? pkg.features.ar : pkg.features.en;
              const pkgPrice = market === "gaza" ? pkg.priceGaza : pkg.priceIntl;
              const pkgCta = language === "ar" ? "اطلب هذه الباقة" : "Order This Package";

              // Styling color accents per card index (Starter = Blue, Growth = Cyan, Expansion/Business = Gold, Pro = Purple, Elite = Ruby)
              const cardColors = [
                { border: "border-blue-500/20", glow: "rgba(59,130,246,0.05)", iconBg: "bg-blue-500/10", iconBorder: "border-blue-500/20", iconColor: "text-blue-400", badgeText: language === "ar" ? "بداية واعدة" : "Kickstart" },
                { border: "border-cyan-500/20", glow: "rgba(6,182,212,0.05)", iconBg: "bg-cyan-500/10", iconBorder: "border-cyan-500/20", iconColor: "text-cyan-400", badgeText: language === "ar" ? "تطوير مستمر" : "Growth" },
                { border: "border-accent/30", glow: "rgba(212,175,55,0.08)", iconBg: "bg-accent/10", iconBorder: "border-accent/30", iconColor: "text-accent", badgeText: language === "ar" ? "الأكثر مبيعاً" : "Most Popular" },
                { border: "border-violet-500/20", glow: "rgba(139,92,246,0.05)", iconBg: "bg-violet-500/10", iconBorder: "border-violet-500/20", iconColor: "text-violet-400", badgeText: language === "ar" ? "احتراف متكامل" : "Professional" },
                { border: "border-rose-500/20", glow: "rgba(244,63,94,0.05)", iconBg: "bg-rose-500/10", iconBorder: "border-rose-500/20", iconColor: "text-rose-400", badgeText: language === "ar" ? "حلول نخبوية" : "Enterprise" }
              ];
              const cardStyle = cardColors[idx % cardColors.length] || cardColors[0];

              return (
                <motion.div
                  key={pkg.key}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className={`relative flex flex-col justify-between rounded-[2.5rem] p-9 transition-all duration-500 bg-[#0a0f1e]/90 backdrop-blur-xl overflow-hidden group ${isPopular
                      ? "border-2 border-accent shadow-[0_0_50px_rgba(212,175,55,0.12),inset_0_0_20px_rgba(212,175,55,0.05)] scale-105 z-10"
                      : `border ${cardStyle.border} hover:bg-white/[0.01] hover:border-accent/40`
                    }`}
                  style={{
                    boxShadow: !isPopular ? `0 0 40px ${cardStyle.glow}` : undefined
                  }}
                >
                  {/* Subtle inner radial gradient on card hover */}
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(212,175,55,0.08),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                  {/* Top corner gradient shine */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-accent/5 via-transparent to-transparent pointer-events-none" />

                  {/* Popularity/Tier Badge */}
                  <div className="flex justify-between items-center mb-8">
                    <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full ${isPopular
                        ? "bg-accent/10 text-accent border border-accent/30"
                        : "bg-white/5 text-slate-400 border border-white/5"
                      }`}>
                      {pkg.badge ? `${pkg.badge} ${cardStyle.badgeText}` : cardStyle.badgeText}
                    </span>
                    {isPopular && (
                      <span className="flex items-center gap-1 text-accent text-xs font-bold">
                        <Flame className="w-4 h-4 fill-accent animate-pulse" />
                        <span>{language === "ar" ? "الأكثر طلباً" : "Most Popular"}</span>
                      </span>
                    )}
                  </div>

                  {/* Card Content Top */}
                  <div className="relative z-10 flex-grow flex flex-col justify-between">

                    {/* Header elements */}
                    <div className={`mb-6 ${isRtl ? "text-right" : "text-left"}`}>
                      <h3 className="text-2xl font-black text-white group-hover:text-accent transition-colors duration-300">
                        {pkgName}
                      </h3>
                      <p className="text-slate-400 text-sm leading-relaxed mt-3 font-light min-h-[48px]">
                        {pkgDescription}
                      </p>
                    </div>

                    {/* Price Block */}
                    <div className={`mb-8 py-6 border-y border-white/[0.05] group-hover:border-accent/15 transition-colors duration-300 ${isRtl ? "text-right" : "text-left"}`}>
                      <div className="flex items-baseline gap-1.5 justify-start">
                        <span className="text-4xl sm:text-5xl font-black text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.05)]">
                          {pkgPrice}
                        </span>
                        {(activeCategory === "social" || activeCategory === "ads") && (
                          <span className="text-slate-500 text-xs font-bold uppercase tracking-wider">
                            {language === "ar" ? "/ شهرياً" : "/ month"}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Features list */}
                    <div className={`space-y-4 mb-10 ${isRtl ? "text-right" : "text-left"}`}>
                      {pkgFeatures.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-3.5">
                          <div className={`mt-0.5 w-6 h-6 rounded-full flex items-center justify-center shrink-0 border ${isPopular ? "bg-accent/10 border-accent/30 text-accent" : `${cardStyle.iconBg} ${cardStyle.iconBorder} ${cardStyle.iconColor}`} transition-colors`}>
                            <Check className="w-3.5 h-3.5" strokeWidth={3} />
                          </div>
                          <span className="text-slate-300 text-sm font-medium leading-tight">
                            {feat}
                          </span>
                        </div>
                      ))}
                    </div>

                  </div>

                  {/* Action Button */}
                  <a
                    href={`https://wa.me/${CONTACT_INFO.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(
                      language === "ar"
                        ? `مرحباً أركان ديجيتال، أريد الاستفسار عن باقة ${pkgName} (${pkgPrice}) في قسم ${categories.find(c => c.id === activeCategory)?.labelAr}.`
                        : `Hello Arkan Digital, I'd like to consult on the ${pkgName} package (${pkgPrice}) in the ${categories.find(c => c.id === activeCategory)?.labelEn} category.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`relative z-10 w-full py-4.5 px-6 rounded-2xl font-black text-sm tracking-wider transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer group/btn ${isPopular
                        ? "bg-gold-gradient text-[#090D1A] shadow-[0_0_25px_rgba(212,175,55,0.3)] hover:shadow-[0_0_40px_rgba(212,175,55,0.55)] hover:scale-[1.02]"
                        : "bg-white/[0.03] text-white hover:bg-accent hover:text-[#090D1A] border border-white/[0.05] hover:border-accent hover:scale-[1.02]"
                      }`}
                  >
                    <span>{pkgCta}</span>
                    <ArrowRight className={`w-4 h-4 ${isRtl ? "rotate-180 group-hover/btn:-translate-x-1" : "group-hover/btn:translate-x-1"} transition-transform`} />
                  </a>

                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
        )}

        {/* Disclaimer / Budget Notice card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 max-w-4xl mx-auto bg-white/[0.015] p-8 rounded-3xl border border-white/[0.05] flex flex-col md:flex-row gap-6 items-start backdrop-blur-md"
        >
          <div className="w-12 h-12 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0 mt-1 shadow-inner">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div className={isRtl ? "text-right" : "text-left"}>
            <h4 className="text-lg font-bold text-white mb-2">
              {language === "ar" ? "توضيحات تشغيلية هامة" : "Operational Disclaimers"}
            </h4>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed font-light">
              {activeCategory === "ads"
                ? (language === "ar" ? "الأسعار المذكورة أعلاه هي لرسوم إدارة الوكالة وضبط الحملات فقط، ولا تشمل ميزانية الإنفاق الإعلاني المدفوعة للمنصات (مثل جوجل، ميتا). يتم ربط بطاقة الدفع الخاصة بك مباشرة بالحساب الإعلاني لضمان الشفافية." : "The pricing above covers agency consulting, targeting setup, ad designs, and copywriting, and does NOT include the ad spend budget billed directly to your cards by the respective platforms.")
                : activeCategory === "social"
                  ? (language === "ar" ? "باقات السوشيال ميديا تغطي إعداد المحتوى والتصميم البصري ونشره دورياً. لضمان تحقيق نتائج نمو ملموسة وتثبيت هوية علامتك التجارية، فإن الحد الأدنى للتعاقد هو 3 أشهر." : "Social media packages cover professional layout templates, copy, scheduling, and community moderation. To stabilize visual branding, retainers have a recommended 3-month cycle.")
                  : activeCategory === "web"
                  ? (language === "ar" ? "جميع باقات تصميم وتطوير المواقع تدفع لمرة واحدة فقط (One-time payment). الأسعار لا تغطي رسوم حجز الدومين (Domain) أو الاستضافة السحابية (Hosting) ما لم يتم تحديد ذلك كتابة." : "Web engineering and portal packages represent a one-time development fee. Annual domain reservations or server hosting packages are billed separately unless explicitly stated.")
                  : activeCategory === "individual"
                  ? (language === "ar" ? "أسعار الخدمات الفردية هي لكل قطعة عمل بشكل منفصل، مثالية للطلبات السريعة أو التجربة قبل الاشتراك بباقة شهرية متكاملة." : "À la carte pricing is per single deliverable — ideal for quick requests or trying us out before committing to a monthly package.")
                  : (language === "ar" ? "جميع الأسعار المذكورة هي دفعة واحدة لكل باقة، وقابلة للتخصيص حسب حجم المشروع ومتطلباته الخاصة." : "All prices listed are a one-time fee per package, and can be customized based on project size and specific requirements.")
              }
            </p>
          </div>
        </motion.div>

        {/* ── 4. INTERACTIVE ROI & LEAD CALCULATOR WIDGET ── */}
        <section className="mt-32 relative z-10">
          <div className="max-w-5xl mx-auto">

            <div className="text-center mb-12 space-y-4">
              <span className="text-xs uppercase tracking-[0.2em] text-accent font-bold">
                {language === "ar" ? "حاسبة الأرباح التقديرية" : "Interactive ROI Projections"}
              </span>
              <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
                {language === "ar" ? "قدّر نتائجك الترويجية" : "Estimate Campaign Return"}
              </h2>
            </div>

            <div className="bg-gradient-to-br from-[#0a0f1e] to-[#0d1428] p-8 sm:p-12 rounded-[2.5rem] border border-white/[0.05] shadow-2xl relative overflow-hidden flex flex-col md:flex-row gap-12">
              <div className="absolute top-0 right-0 w-40 h-40 bg-accent/5 rounded-bl-full filter blur-2xl pointer-events-none" />

              {/* Slider & Industry Selectors */}
              <div className="flex-1 space-y-10 relative z-10 w-full">

                {/* Industry Vertical select */}
                <div className="space-y-4">
                  <label className={`block text-xs font-bold uppercase tracking-[0.1em] text-slate-400 ${isRtl ? "text-right" : "text-left"}`}>
                    {language === "ar" ? "مجال عمل شركتك" : "Business Industry Vertical"}
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { id: "ecom", labelAr: "تجارة إلكترونية", labelEn: "E-Commerce" },
                      { id: "leads", labelAr: "عقارات / خدمات", labelEn: "Real Estate & Leads" },
                      { id: "saas", labelAr: "اشتراكات / برمجيات", labelEn: "B2B & SaaS" },
                      { id: "services", labelAr: "خدمات محلية", labelEn: "Local Services" }
                    ].map((ind) => (
                      <button
                        key={ind.id}
                        onClick={() => setCalcIndustry(ind.id as any)}
                        className={`py-4 px-4 rounded-2xl text-xs font-bold transition-all duration-300 border cursor-pointer select-none text-center ${calcIndustry === ind.id
                            ? "bg-accent/15 text-accent border-accent/40 shadow-[0_0_20px_rgba(212,175,55,0.15)]"
                            : "bg-[#090D1A]/50 text-slate-400 border-white/[0.05] hover:border-accent/30 hover:text-white"
                          }`}
                      >
                        {language === "ar" ? ind.labelAr : ind.labelEn}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Ad Spend Budget slider */}
                <div className="space-y-6">
                  <div className="flex justify-between items-baseline">
                    <label className="text-xs font-bold uppercase tracking-[0.1em] text-slate-400">
                      {language === "ar" ? "ميزانية الإعلانات الشهرية" : "Planned Monthly Ad Budget"}
                    </label>
                    <span className="text-3xl font-black text-white">
                      ${calcBudget.toLocaleString("en-US")}
                    </span>
                  </div>

                  {/* Custom HTML range slider */}
                  <div className="relative pt-2 pb-4">
                    <input
                      type="range"
                      min="500"
                      max="10000"
                      step="500"
                      value={calcBudget}
                      onChange={(e) => setCalcBudget(Number(e.target.value))}
                      className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-accent relative z-10"
                    />
                    <div className={`absolute top-[13px] h-2 bg-gold-gradient rounded-lg pointer-events-none z-0 ${isRtl ? "right-0" : "left-0"}`} style={{ width: `${((calcBudget - 500) / 9500) * 100}%` }} />
                  </div>
                  <div className="flex justify-between text-[10px] font-bold text-slate-500">
                    <span>$500</span>
                    <span>$5,000</span>
                    <span>$10,000</span>
                  </div>
                </div>

              </div>

              {/* Calculator Output widget */}
              <div className="flex-1 bg-[#090D1A]/80 border border-white/[0.05] rounded-[2rem] p-8 flex flex-col justify-between relative z-10 shadow-inner">

                <div className="space-y-6">

                  {/* Metric output 1 */}
                  <div className={`flex items-center justify-between border-b border-white/[0.05] pb-4 ${isRtl ? "text-right" : "text-left"}`}>
                    <div>
                      <span className="block text-[10px] uppercase font-bold tracking-widest text-slate-400 mb-1">
                        {calcResults.metricLabel}
                      </span>
                      <span className="text-3xl sm:text-4xl font-black text-white">
                        {calcResults.estLeads}
                      </span>
                    </div>
                    <div className="w-12 h-12 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Metric output 2 */}
                  <div className={`flex items-center justify-between border-b border-white/[0.05] pb-4 ${isRtl ? "text-right" : "text-left"}`}>
                    <div>
                      <span className="block text-[10px] uppercase font-bold tracking-widest text-slate-400 mb-1">
                        {language === "ar" ? "متوسط العائد المتوقع ROAS" : "Industry Average ROAS"}
                      </span>
                      <span className="text-3xl sm:text-4xl font-black text-white">
                        {calcResults.avgRoas}x
                      </span>
                    </div>
                    <div className="w-12 h-12 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                      <Calculator className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Metric output 3 */}
                  <div className={`flex items-center justify-between border-b border-white/[0.05] pb-4 ${isRtl ? "text-right" : "text-left"}`}>
                    <div>
                      <span className="block text-[10px] uppercase font-bold tracking-widest text-slate-400 mb-1">
                        {language === "ar" ? "العائد المالي المقدر للمبيعات" : "Est. Revenue Potential"}
                      </span>
                      <span className="text-3xl font-black text-transparent bg-clip-text text-white">
                        <ShimmerText>${calcResults.estRevenue.toLocaleString("en-US")}</ShimmerText>
                      </span>
                    </div>
                    <div className="w-12 h-12 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shadow-[0_0_20px_rgba(212,175,55,0.2)]">
                      <Gem className="w-5 h-5 text-accent" />
                    </div>
                  </div>

                  {/* Recommended plan badge */}
                  <div className={`p-4 rounded-2xl bg-accent/5 border border-dashed border-accent/30 text-xs text-slate-300 ${isRtl ? "text-right" : "text-left"}`}>
                    <span className="font-bold text-white block mb-1">
                      {language === "ar" ? "الباقة التشغيلية الموصى بها:" : "Recommended Management Plan:"}
                    </span>
                    <span className="text-accent font-bold text-base">{calcResults.recommendedPack}</span>
                    <span className="text-slate-400"> ({calcResults.retainerFee})</span>
                  </div>

                </div>

                {/* CTA Verification */}
                <a
                  href={`https://wa.me/${CONTACT_INFO.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(
                    language === "ar"
                      ? `مرحباً، لقد استخدمت حاسبة العوائد لميزانية إعلانية شهرية $${calcBudget} في مجال ${calcIndustry}. أود مناقشة تفاصيل الباقة الموصى بها ${calcResults.recommendedPack}.`
                      : `Hello, I checked the budget calculator for monthly ad spend of $${calcBudget} in the ${calcIndustry} sector. I'd like to discuss the recommended plan ${calcResults.recommendedPack}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-gold-gradient text-[#090D1A] font-extrabold text-sm tracking-wider py-4.5 px-6 rounded-2xl flex items-center justify-center gap-2 cursor-pointer mt-8 shadow-[0_0_30px_rgba(212,175,55,0.25)] hover:shadow-[0_0_40px_rgba(212,175,55,0.4)] transition-shadow group/btn"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{language === "ar" ? "تحقق من التوقعات معي" : "Discuss Calculations on WhatsApp"}</span>
                  <ArrowUpRight className="w-5 h-5 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                </a>

              </div>

            </div>

          </div>
        </section>

        {/* ── 5. ACCORDION FAQ SECTION ── */}
        <section className="mt-32 relative z-10">
          <div className="max-w-4xl mx-auto">

            <div className="text-center mb-16 space-y-4">
              <span className="text-xs uppercase tracking-[0.2em] text-accent font-bold">
                {language === "ar" ? "الأسئلة المتكررة" : "Information Center"}
              </span>
              <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
                {language === "ar" ? "استفسارات شائعة حول الباقات" : "Frequently Asked Questions"}
              </h2>
            </div>

            <div className="bg-[#0a0f1e]/80 backdrop-blur-xl p-8 sm:p-12 rounded-[2.5rem] border border-white/[0.05] shadow-2xl relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-bl-full filter blur-xl pointer-events-none" />
              {faqs.map((faq, idx) => (
                <FAQItem
                  key={idx}
                  questionAr={faq.qAr}
                  questionEn={faq.qEn}
                  answerAr={faq.aAr}
                  answerEn={faq.aEn}
                  language={language}
                />
              ))}
            </div>

          </div>
        </section>

      </div>
    </div>
  );
}
