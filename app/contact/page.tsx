"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageSquare,
  Clock,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Building,
  Globe,
  Zap,
  Shield,
  Sparkles,
  Star,
  Crown,
  Timer,
  Users,
  Award,
  Calendar,
  ChevronRight,
  ChevronLeft,
  User,
} from "lucide-react";
import { CONTACT_INFO } from "@/lib/data";
import { useLanguage } from "@/components/LanguageProvider";
import CTAButton from "@/components/CTAButton";
import TiltCard from "@/components/TiltCard";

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

function AnimatedBorderCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative group ${className}`}>
      <div className="absolute -inset-[1px] rounded-3xl opacity-30 group-hover:opacity-60 transition-opacity duration-500"
        style={{
          background: "linear-gradient(135deg, rgba(212,175,55,0.4), rgba(212,175,55,0.05), rgba(212,175,55,0.2))",
        }}
      />
      <div className="relative rounded-3xl bg-[#0a0f1e]/95 backdrop-blur-xl">
        {children}
      </div>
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

export default function ContactPage() {
  const { t, language, isRtl } = useLanguage();
  const isAr = language === "ar";
  const [activeMethodIdx, setActiveMethodIdx] = useState<number | null>(null);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  // Multi-step planner state
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState("marketing");
  const [selectedBudget, setSelectedBudget] = useState("500-2k");
  const [selectedTimeline, setSelectedTimeline] = useState("1-3m");

  // Scheduler state
  const [selectedDayIdx, setSelectedDayIdx] = useState<number | null>(null);
  const [selectedTimeIdx, setSelectedTimeIdx] = useState<number | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const [availableDays, setAvailableDays] = useState<{ dateStr: string; enDateStr: string; rawDate: Date }[]>([]);

  // Generate next 5 business days
  useEffect(() => {
    const days = [];
    const daysOfWeekAr = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
    const daysOfWeekEn = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const monthsAr = [
      "يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو",
      "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"
    ];
    const monthsEn = [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ];

    let current = new Date();
    let count = 0;
    while (count < 5) {
      current.setDate(current.getDate() + 1);
      const dayOfWeek = current.getDay();
      // Skip Friday (5) & Saturday (6)
      if (dayOfWeek === 5 || dayOfWeek === 6) {
        continue;
      }
      const dayName = isAr ? daysOfWeekAr[dayOfWeek] : daysOfWeekEn[dayOfWeek];
      const monthName = isAr ? monthsAr[current.getMonth()] : monthsEn[current.getMonth()];
      days.push({
        dateStr: `${dayName}، ${current.getDate()} ${monthName}`,
        enDateStr: `${dayName}, ${monthName} ${current.getDate()}`,
        rawDate: new Date(current),
      });
      count++;
    }
    setAvailableDays(days);
  }, [isAr]);

  const timeSlots = isAr
    ? ["10:00 صباحاً", "01:00 ظهراً", "04:00 مساءً"]
    : ["10:00 AM", "01:00 PM", "04:00 PM"];

  const servicesOpts = [
    { id: "marketing", arTitle: "التسويق الرقمي", enTitle: "Digital Marketing", descAr: "بناء وتوسيع قنوات الجماهير والإعلانات", descEn: "Audience funnel scaling & advertising" },
    { id: "ads", arTitle: "إعلانات السوشيال ميديا", enTitle: "Social Media Ads", descAr: "حملات مدفوعة مستهدفة على ميتا وسناب وتيك توك", descEn: "High-ROI paid social campaigns" },
    { id: "seo", arTitle: "تحسين محركات البحث", enTitle: "SEO Optimization", descAr: "تصدر الكلمات المفتاحية وجذب الزوار العضويين", descEn: "Keywords dominance & organic growth" },
    { id: "webdev", arTitle: "تطوير الويب فائق السرعة", enTitle: "Next.js Development", descAr: "تطوير مواقع ومتاجر ممتازة الأداء بـ React", descEn: "Lightning fast React/Next.js platforms" },
    { id: "branding", arTitle: "الهوية البصرية والبراندنج", enTitle: "Corporate Branding", descAr: "شعارات وكتيبات هوية بصرية فاخرة", descEn: "Luxurious logo design & brand guides" },
    { id: "consulting", arTitle: "الاستشارات واستراتيجية الأعمال", enTitle: "Business Strategy", descAr: "خطط نمو وتأسيس تقني واستثماري متكامل", descEn: "Growth roadmaps & tech integration" },
  ];

  const budgetOpts = [
    { id: "<500", labelAr: "أقل من $500", labelEn: "Less than $500", icon: "🏪" },
    { id: "500-2k", labelAr: "$500 - $2,000", labelEn: "$500 - $2,000", icon: "🏬" },
    { id: "2k-5k", labelAr: "$2,000 - $5,000", labelEn: "$2,000 - $5,000", icon: "🏢" },
    { id: "5k-10k", labelAr: "$5,000 - $10,000", labelEn: "$5,000 - $10,000", icon: "🏗️" },
    { id: "10k-50k", labelAr: "$10,000 - $50,000", labelEn: "$10,000 - $50,000", icon: "🌆" },
    { id: ">50k", labelAr: "أكثر من $50,000", labelEn: "More than $50,000", icon: "🌍" },
  ];

  const timelineOpts = [
    { id: "urgent", labelAr: "عاجل (أقل من شهر)", labelEn: "Urgent (< 1 month)" },
    { id: "1-3m", labelAr: "1 - 3 أشهر", labelEn: "1 - 3 months" },
    { id: "3-6m", labelAr: "3 - 6 أشهر", labelEn: "3 - 6 months" },
    { id: "flexible", labelAr: "مرن / غير محدد", labelEn: "Flexible / Unsure" },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNextStep = () => {
    setErrorMsg("");
    if (step === 4) {
      // Validate inputs on step 4
      if (!formData.name || !formData.email || !formData.message) {
        setErrorMsg(isAr ? "يرجى ملء جميع الحقول المطلوبة (الاسم، البريد، الرسالة)." : "Please fill in all required fields (Name, Email, Message).");
        return;
      }
      submitPlanner();
    } else {
      setStep((prev) => prev + 1);
    }
  };

  const handlePrevStep = () => {
    setErrorMsg("");
    setStep((prev) => prev - 1);
  };

  const submitPlanner = () => {
    setIsSubmitting(true);

    const serviceName = servicesOpts.find(s => s.id === selectedService)?.[isAr ? "arTitle" : "enTitle"] || selectedService;
    const budgetVal = budgetOpts.find(b => b.id === selectedBudget)?.[isAr ? "labelAr" : "labelEn"] || selectedBudget;
    const timelineVal = timelineOpts.find(t => t.id === selectedTimeline)?.[isAr ? "labelAr" : "labelEn"] || selectedTimeline;
    const dateSelected = selectedDayIdx !== null ? (isAr ? availableDays[selectedDayIdx].dateStr : availableDays[selectedDayIdx].enDateStr) : null;
    const timeSelected = selectedTimeIdx !== null ? timeSlots[selectedTimeIdx] : null;

    const appointmentStr = dateSelected && timeSelected
      ? `${dateSelected} @ ${timeSelected}`
      : (isAr ? "لم يتم تحديد موعد (تخطي)" : "No appointment selected (Skipped)");

    // 1. Submit to Web3Forms
    if (CONTACT_INFO.web3formsKey && CONTACT_INFO.web3formsKey !== "YOUR_ACCESS_KEY_HERE") {
      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: CONTACT_INFO.web3formsKey,
          subject: `طلب تواصل تفاعلي جديد من موقع أركان: ${formData.name}`,
          from_name: "موقع أركان ديجيتال",
          name: formData.name,
          email: formData.email,
          phone: formData.phone || "غير محدد",
          company: formData.company || "غير محدد",
          service: serviceName,
          budget: budgetVal,
          timeline: timelineVal,
          appointment: appointmentStr,
          message: formData.message
        })
      }).catch(err => console.error("Web3Forms error:", err));
    }

    // 2. Open WhatsApp with structured message
    const waMsg = encodeURIComponent(
      `مرحباً فريق أركان ديجيتال 👋\n\nأود تقديم طلب تواصل عبر المخطط التفاعلي بالبيانات التالية:\n\n👤 الاسم: ${formData.name}\n📧 البريد: ${formData.email}\n📱 الجوال: ${formData.phone || "غير محدد"}\n🏢 الشركة: ${formData.company || "غير محدد"}\n\n🛠️ الخدمة المطلوبة: ${serviceName}\n💰 الميزانية المقدرة: ${budgetVal}\n📅 الجدول الزمني: ${timelineVal}\n🕒 موعد الاستشارة المحجوز: ${appointmentStr}\n\n📝 تفاصيل إضافية:\n${formData.message}`
    );
    const waLink = `https://wa.me/972599299812?text=${waMsg}`;
    window.open(waLink, "_blank");

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      // reset forms
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        message: "",
      });
      setSelectedDayIdx(null);
      setSelectedTimeIdx(null);
      setStep(1);
    }, 1000);
  };

  const contactMethods = [
    {
      icon: Mail,
      title: isAr ? "راسلنا" : "Email Us",
      value: CONTACT_INFO.email,
      desc: isAr ? "فريقنا يرد خلال 24 ساعة كحد أقصى." : "Our team responds within 24 hours.",
      href: `mailto:${CONTACT_INFO.email}`,
      gradient: "from-amber-500/20 to-yellow-600/20",
    },
    {
      icon: MessageSquare,
      title: isAr ? "واتساب" : "WhatsApp",
      value: CONTACT_INFO.whatsappNumber,
      desc: isAr ? "دعم فوري وسريع لأسئلتك." : "Instant and fast support for your questions.",
      href: CONTACT_INFO.whatsapp,
      gradient: "from-emerald-500/20 to-green-600/20",
    },
    {
      icon: Phone,
      title: isAr ? "اتصل بنا" : "Call Us",
      value: CONTACT_INFO.phone,
      desc: isAr ? "متاحون خلال أوقات العمل الرسمية." : "Available during official working hours.",
      href: `tel:${CONTACT_INFO.phone}`,
      gradient: "from-blue-500/20 to-cyan-600/20",
    },
    {
      icon: MapPin,
      title: isAr ? "المقر الرئيسي" : "Headquarters",
      value: isAr ? "فلسطين" : CONTACT_INFO.address,
      desc: isAr ? "نقدم خدماتنا محلياً وعالمياً." : "Providing services locally and globally.",
      href: "#",
      gradient: "from-purple-500/20 to-pink-600/20",
    },
  ];

  const trustBadges = [
    { icon: Timer, value: isAr ? "< 24 ساعة" : "< 24 Hours", label: isAr ? "وقت الرد" : "Response Time" },
    { icon: Users, value: "150+", label: isAr ? "عميل سعيد" : "Happy Clients" },
    { icon: Award, value: "98%", label: isAr ? "رضا العملاء" : "Satisfaction" },
  ];

  const steps = [
    { title: isAr ? "تحليل مبدئي" : "Initial Analysis", desc: isAr ? "ندرس طلبك وموقعك الحالي مجاناً." : "We study your request and current presence for free.", icon: Sparkles },
    { title: isAr ? "مكالمة استكشافية" : "Discovery Call", desc: isAr ? "نناقش أهدافك وميزانيتك والتوقعات." : "We discuss your goals, budget, and expectations.", icon: Phone },
    { title: isAr ? "خطة العمل" : "Action Plan", desc: isAr ? "نقدم عرض فني ومالي مفصل لمشروعك." : "We present a detailed technical and financial proposal.", icon: Crown },
  ];

  const inputClass = (fieldName: string) =>
    `w-full bg-[#060a16]/60 border ${focusedField === fieldName
      ? "border-accent shadow-[0_0_20px_rgba(212,175,55,0.15)]"
      : "border-white/[0.06] hover:border-white/[0.12]"
    } focus:border-accent focus:bg-[#060a16]/80 rounded-2xl px-5 py-4 text-white text-sm focus:outline-none transition-all duration-300 ${isRtl ? "text-right" : "text-left"}`;

  return (
    <div className="relative w-full min-h-screen py-16 overflow-hidden" dir={isRtl ? "rtl" : "ltr"}>

      {/* ═══════════ AMBIENT BACKGROUNDS ═══════════ */}
      <GridBackground />

      {/* Large ambient orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.07),transparent_70%)] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-15%] w-[600px] h-[600px] bg-accent/[0.04] rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-[50%] left-[-15%] w-[500px] h-[500px] bg-blue-900/[0.08] rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-[20%] right-[10%] w-[300px] h-[300px] bg-purple-900/[0.06] rounded-full blur-[100px] pointer-events-none" />

      {/* Floating particles */}
      <FloatingParticle delay={0} duration={6} x="10%" y="15%" size={6} />
      <FloatingParticle delay={1} duration={8} x="85%" y="20%" size={4} />
      <FloatingParticle delay={2} duration={7} x="25%" y="60%" size={5} />
      <FloatingParticle delay={3} duration={9} x="70%" y="45%" size={3} />
      <FloatingParticle delay={0.5} duration={10} x="50%" y="75%" size={7} />
      <FloatingParticle delay={1.5} duration={6.5} x="90%" y="70%" size={4} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-10">

        {/* ═══════════ HEADER ═══════════ */}
        <div className="text-center mb-20 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-bold tracking-[0.2em] text-accent bg-accent/[0.06] border border-accent/20 uppercase relative overflow-hidden"
          >
            <Globe className="w-3.5 h-3.5" />
            {t("contact_tag")}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.7 }}
            className="text-5xl sm:text-7xl font-black tracking-tight leading-[1.1]"
          >
            {isAr ? (
              <>خطط لمشروعك <ShimmerText>الاستثنائي بذكاء</ShimmerText></>
            ) : (
              <>Plan Your Project <ShimmerText>With Intelligence</ShimmerText></>
            )}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="text-slate-400 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed font-light"
          >
            {isAr
              ? "استخدم مخطط المشاريع التفاعلي لتحديد نطاق عملك وحجز جلسة استشارية أولية مجانية مدتها 20 دقيقة لتأسيس مشروعك."
              : "Use our interactive project planner to define your scope and reserve a free 20-minute strategy call with our senior staff."}
          </motion.p>
        </div>

        {/* ═══════════ MAIN CONTENT GRID ═══════════ */}
        <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16`}>

          {/* ─── Left Column: Sidebar Details ─── */}
          <div className="lg:col-span-5 space-y-8">
            {/* Contact Method Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {contactMethods.map((method, idx) => {
                const Icon = method.icon;
                const isActive = activeMethodIdx === idx;
                return (
                  <motion.a
                    href={method.href}
                    target={method.href.startsWith("http") ? "_blank" : "_self"}
                    rel="noopener noreferrer"
                    key={idx}
                    initial={{ opacity: 0, x: isRtl ? 30 : -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + idx * 0.1, type: "spring", stiffness: 100 }}
                    onMouseEnter={() => setActiveMethodIdx(idx)}
                    onMouseLeave={() => setActiveMethodIdx(null)}
                    className={`relative p-6 rounded-2xl flex items-start gap-4 transition-all duration-500 group overflow-hidden
                      ${isRtl ? "text-right" : "text-left"}
                      ${isActive
                        ? "bg-white/[0.04] border border-accent/30 shadow-[0_0_30px_rgba(212,175,55,0.08)]"
                        : "bg-white/[0.015] border border-white/[0.06] hover:bg-white/[0.03]"
                      }`}
                  >
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-br ${method.gradient} opacity-0 transition-opacity duration-500 pointer-events-none`}
                      animate={{ opacity: isActive ? 1 : 0 }}
                    />
                    <div className={`relative w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-500
                      ${isActive
                        ? "bg-accent/15 border-accent/40 shadow-[0_0_25px_rgba(212,175,55,0.2)] scale-110"
                        : "bg-[#0c1122] border-white/[0.08]"
                      } border`}
                    >
                      <Icon className={`w-5 h-5 transition-colors duration-300 ${isActive ? "text-accent" : "text-slate-400"}`} />
                    </div>
                    <div className="relative z-10">
                      <h4 className="text-sm font-bold text-white mb-1.5 uppercase tracking-wider flex items-center gap-2">
                        {method.title}
                        <ArrowRight className={`w-3 h-3 opacity-0 group-hover:opacity-100 transition-all duration-300 ${isRtl ? "rotate-180 -translate-x-1 group-hover:translate-x-0" : "translate-x-0 group-hover:translate-x-1"}`} />
                      </h4>
                      <p className={`text-base font-bold mb-1.5 transition-colors duration-300 ${isActive ? "text-accent" : "text-accent/80"}`}>{method.value}</p>
                      <p className="text-xs text-slate-500 leading-relaxed">{method.desc}</p>
                    </div>
                  </motion.a>
                );
              })}
            </div>

            {/* Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, type: "spring", stiffness: 80 }}
            >
              <AnimatedBorderCard>
                <div className="p-8 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-accent/[0.06] blur-[60px] rounded-full pointer-events-none" />
                  <div className={`flex items-center gap-3 mb-8 ${isRtl ? "text-right" : "text-left"}`}>
                    <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center">
                      <Sparkles className="w-5 h-5 text-accent" />
                    </div>
                    <h3 className="text-xl font-bold text-white">
                      {isAr ? "ماذا يحدث بعد الإرسال؟" : "What happens next?"}
                    </h3>
                  </div>

                  <div className="space-y-0">
                    {steps.map((step, i) => {
                      const StepIcon = step.icon;
                      return (
                        <div
                          key={i}
                          className={`relative flex items-start gap-4 ${isRtl ? "text-right" : "text-left"} pb-8 last:pb-0`}
                        >
                          {i < steps.length - 1 && (
                            <div
                              className={`absolute top-10 w-[1px] h-[calc(100%-10px)] bg-gradient-to-b from-accent/30 to-accent/5 ${isRtl ? "right-[23px]" : "left-[23px]"}`}
                            />
                          )}

                          <div
                            className="relative w-12 h-12 rounded-full flex items-center justify-center shrink-0 z-10"
                            style={{
                              background: "linear-gradient(135deg, rgba(212,175,55,0.15), rgba(212,175,55,0.05))",
                              border: "1px solid rgba(212,175,55,0.3)",
                            }}
                          >
                            <StepIcon className="w-5 h-5 text-accent" />
                          </div>

                          <div className="pt-2">
                            <span className="text-[10px] font-bold text-accent/60 uppercase tracking-[0.2em]">
                              {isAr ? `الخطوة ${i + 1}` : `Step ${i + 1}`}
                            </span>
                            <h4 className="text-sm font-bold text-slate-200 mt-0.5">{step.title}</h4>
                            <p className="text-xs text-slate-400/80 mt-1 leading-relaxed">{step.desc}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </AnimatedBorderCard>
            </motion.div>

            {/* Quick stats and trust badges */}
            <div className="grid grid-cols-3 gap-3">
              {trustBadges.map((badge, idx) => {
                const Icon = badge.icon;
                return (
                  <div key={idx} className="bg-white/[0.015] border border-white/[0.06] rounded-2xl p-4 text-center">
                    <Icon className="w-4 h-4 text-accent mx-auto mb-2" />
                    <div className="text-sm font-bold text-white leading-none">{badge.value}</div>
                    <div className="text-[9px] text-slate-500 mt-1">{badge.label}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ─── Right Column: Interactive Multi-step Planner ─── */}
          <div className={`lg:col-span-7 ${isRtl ? "lg:order-first" : ""}`}>
            <AnimatedBorderCard>
              <div className="p-8 sm:p-10 relative overflow-hidden min-h-[580px] flex flex-col justify-between">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(212,175,55,0.04),transparent_50%)] pointer-events-none" />

                <AnimatePresence mode="wait">
                  {isSubmitted ? (
                    /* SUCCESS STATE */
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="text-center py-16 space-y-6"
                    >
                      <div className="relative mx-auto w-24 h-24 bg-accent/10 border border-accent/30 rounded-full flex items-center justify-center shadow-[0_0_35px_rgba(212,175,55,0.2)]">
                        <CheckCircle className="w-12 h-12 text-accent" />
                      </div>
                      <h3 className="text-3xl font-black text-white">
                        {isAr ? "تم إرسال الطلب وحجز الموعد!" : "Planner Sent Successfully!"}
                      </h3>
                      <p className="text-slate-400 text-sm max-w-md mx-auto leading-relaxed font-light">
                        {isAr
                          ? "تم تسجيل متطلبات مشروعك بنجاح وحجز الجلسة الاستشارية. سيقوم فريقنا بتجهيز عرض أولي للتصميم والاستراتيجية ومناقشتها معك في الموعد المحدد."
                          : "We have received your project details and scheduled your call. Our senior staff will prepare an initial proposal for our discussion."}
                      </p>
                      <div className="pt-4">
                        <CTAButton onClick={() => setIsSubmitted(false)} variant="secondary">
                          {isAr ? "إرسال مشروع جديد" : "Submit Another Project"}
                        </CTAButton>
                      </div>
                    </motion.div>
                  ) : (
                    /* PLANNER STEPS */
                    <div className="flex-grow flex flex-col justify-between space-y-8">
                      {/* Step Indicator Header */}
                      <div className="flex items-center justify-between border-b border-white/5 pb-4">
                        <div>
                          <span className="text-[10px] uppercase font-black text-accent tracking-[0.2em]">
                            {isAr ? `الخطوة ${step} من 4` : `Step ${step} of 4`}
                          </span>
                          <h3 className="text-xl font-bold text-white mt-1">
                            {step === 1 && (isAr ? "حدد نوع الخدمة المطلوبة" : "Select Required Service")}
                            {step === 2 && (isAr ? "الميزانية والجدول المالي" : "Budget & Timeline Plan")}
                            {step === 3 && (isAr ? "احجز موعد استشاري مجاني" : "Reserve Strategic Call")}
                            {step === 4 && (isAr ? "البيانات وتفاصيل التواصل" : "Contact & Final Details")}
                          </h3>
                        </div>
                        <div className="flex gap-1.5">
                          {[1, 2, 3, 4].map((i) => (
                            <div
                              key={i}
                              className={`w-6 h-1 rounded-full transition-all duration-300 ${i === step ? "bg-accent" : i < step ? "bg-accent/40" : "bg-white/10"
                                }`}
                            />
                          ))}
                        </div>
                      </div>

                      {/* Error Banner */}
                      {errorMsg && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="bg-red-950/20 border border-red-500/20 text-red-300 p-4 rounded-xl text-xs font-semibold flex items-center gap-2"
                        >
                          <Zap className="w-4 h-4 shrink-0 text-red-400" />
                          <span>{errorMsg}</span>
                        </motion.div>
                      )}

                      {/* Steps Container */}
                      <div className="flex-grow py-4 flex flex-col justify-center">
                        <AnimatePresence mode="wait">
                          {step === 1 && (
                            /* STEP 1: Services Grid */
                            <motion.div
                              key="step1"
                              initial={{ opacity: 0, x: isRtl ? -20 : 20 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0, x: isRtl ? 20 : -20 }}
                              className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                            >
                              {servicesOpts.map((s) => (
                                <div
                                  key={s.id}
                                  onClick={() => setSelectedService(s.id)}
                                  className={`p-4 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col gap-1 hover:bg-white/[0.02]
                                    ${selectedService === s.id
                                      ? "border-accent bg-accent/5 shadow-[0_0_15px_rgba(212,175,55,0.1)]"
                                      : "border-white/5 bg-white/[0.01]"
                                    }`}
                                >
                                  <div className="font-bold text-sm text-white flex items-center gap-2">
                                    <div className={`w-2 h-2 rounded-full ${selectedService === s.id ? "bg-accent" : "bg-slate-700"}`} />
                                    {isAr ? s.arTitle : s.enTitle}
                                  </div>
                                  <div className="text-[11px] text-slate-500 leading-snug">
                                    {isAr ? s.descAr : s.descEn}
                                  </div>
                                </div>
                              ))}
                            </motion.div>
                          )}

                          {step === 2 && (
                            /* STEP 2: Budget & Timeline Options */
                            <motion.div
                              key="step2"
                              initial={{ opacity: 0, x: isRtl ? -20 : 20 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0, x: isRtl ? 20 : -20 }}
                              className="space-y-6"
                            >
                              <div>
                                <label className="block text-[10px] uppercase font-bold text-slate-400 mb-3 tracking-[0.15em]">
                                  {isAr ? "الميزانية الشهرية المقدرة" : "Monthly Estimated Budget"}
                                </label>
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                  {budgetOpts.map((b) => (
                                    <div
                                      key={b.id}
                                      onClick={() => setSelectedBudget(b.id)}
                                      className={`p-3.5 rounded-xl border text-center transition-all duration-300 cursor-pointer text-xs font-bold
                                        ${selectedBudget === b.id
                                          ? "border-accent bg-accent/5 text-accent shadow-[0_0_15px_rgba(212,175,55,0.15)]"
                                          : "border-white/5 bg-white/[0.01] text-slate-300 hover:text-white"
                                        }`}
                                    >
                                      <div className="text-base mb-1">{b.icon}</div>
                                      <div>{isAr ? b.labelAr : b.labelEn}</div>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <div>
                                <label className="block text-[10px] uppercase font-bold text-slate-400 mb-3 tracking-[0.15em]">
                                  {isAr ? "الجدول الزمني للإطلاق" : "Required Launch Timeline"}
                                </label>
                                <div className="grid grid-cols-2 gap-3">
                                  {timelineOpts.map((t) => (
                                    <div
                                      key={t.id}
                                      onClick={() => setSelectedTimeline(t.id)}
                                      className={`p-4 rounded-xl border text-center transition-all duration-300 cursor-pointer text-xs font-bold
                                        ${selectedTimeline === t.id
                                          ? "border-accent bg-accent/5 text-accent shadow-[0_0_15px_rgba(212,175,55,0.15)]"
                                          : "border-white/5 bg-white/[0.01] text-slate-300 hover:text-white"
                                        }`}
                                    >
                                      {isAr ? t.labelAr : t.labelEn}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </motion.div>
                          )}

                          {step === 3 && (
                            /* STEP 3: Consultation Date/Time slots */
                            <motion.div
                              key="step3"
                              initial={{ opacity: 0, x: isRtl ? -20 : 20 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0, x: isRtl ? 20 : -20 }}
                              className="space-y-6"
                            >
                              <div className="flex items-center gap-2 text-xs text-slate-400 bg-white/5 border border-white/10 rounded-xl p-3">
                                <Calendar className="w-4 h-4 text-accent shrink-0" />
                                <span>
                                  {isAr
                                    ? "مكالمة تشخيصية مجانية لمناقشة المتطلبات وعرض استراتيجية النمو."
                                    : "Free strategy call slot to lock down deliverables & outline approach."}
                                </span>
                              </div>

                              <div>
                                <label className="block text-[10px] uppercase font-bold text-slate-400 mb-2.5 tracking-[0.15em]">
                                  {isAr ? "اختر اليوم المناسب" : "Select Preferred Date"}
                                </label>
                                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
                                  {availableDays.map((d, index) => (
                                    <div
                                      key={index}
                                      onClick={() => {
                                        setSelectedDayIdx(index);
                                        setSelectedTimeIdx(null); // Reset time when date changes
                                      }}
                                      className={`p-3 rounded-xl border text-center transition-all duration-300 cursor-pointer min-w-[110px] flex-shrink-0
                                        ${selectedDayIdx === index
                                          ? "border-accent bg-accent/5 text-accent shadow-[0_0_12px_rgba(212,175,55,0.15)]"
                                          : "border-white/5 bg-white/[0.01] text-slate-400 hover:text-white"
                                        }`}
                                    >
                                      <div className="text-[10px] font-medium opacity-60">
                                        {isAr ? d.dateStr.split("،")[0] : d.enDateStr.split(",")[0]}
                                      </div>
                                      <div className="text-xs font-black mt-1">
                                        {isAr ? d.dateStr.split("،")[1] : d.enDateStr.split(",")[1]}
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              {selectedDayIdx !== null && (
                                <motion.div
                                  initial={{ opacity: 0, y: 10 }}
                                  animate={{ opacity: 1, y: 0 }}
                                >
                                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-2.5 tracking-[0.15em]">
                                    {isAr ? "اختر التوقيت المتوفر" : "Select Available Time"}
                                  </label>
                                  <div className="grid grid-cols-3 gap-2">
                                    {timeSlots.map((slot, index) => (
                                      <div
                                        key={index}
                                        onClick={() => setSelectedTimeIdx(index)}
                                        className={`p-3.5 rounded-xl border text-center transition-all duration-300 cursor-pointer text-xs font-bold
                                          ${selectedTimeIdx === index
                                            ? "border-accent bg-accent/5 text-accent shadow-[0_0_12px_rgba(212,175,55,0.15)]"
                                            : "border-white/5 bg-white/[0.01] text-slate-400 hover:text-white"
                                          }`}
                                      >
                                        {slot}
                                      </div>
                                    ))}
                                  </div>
                                </motion.div>
                              )}

                              {selectedDayIdx === null && (
                                <div className="text-center py-6 border border-dashed border-white/5 rounded-2xl bg-white/[0.01]">
                                  <p className="text-xs text-slate-500">
                                    {isAr ? "يرجى تحديد اليوم لعرض الفترات الزمنية المتاحة." : "Select a date slot to review available time periods."}
                                  </p>
                                </div>
                              )}

                              <div className="text-center">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSelectedDayIdx(null);
                                    setSelectedTimeIdx(null);
                                    handleNextStep();
                                  }}
                                  className="text-xs text-slate-500 hover:text-accent font-semibold transition-colors underline cursor-pointer"
                                >
                                  {isAr ? "تخطي حجز الاستشارة المباشرة" : "Skip setting appointment for now"}
                                </button>
                              </div>
                            </motion.div>
                          )}

                          {step === 4 && (
                            /* STEP 4: Personal / Contact details */
                            <motion.div
                              key="step4"
                              initial={{ opacity: 0, x: isRtl ? -20 : 20 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0, x: isRtl ? 20 : -20 }}
                              className="space-y-4"
                            >
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className={isRtl ? "text-right" : "text-left"}>
                                  <label htmlFor="name" className="block text-[9px] uppercase font-bold text-slate-400 mb-1.5 tracking-[0.12em]">
                                    {t("contact_label_name")} <span className="text-accent">*</span>
                                  </label>
                                  <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    onFocus={() => setFocusedField("name")}
                                    onBlur={() => setFocusedField(null)}
                                    placeholder={t("contact_placeholder_name")}
                                    className={inputClass("name")}
                                    required
                                  />
                                </div>
                                <div className={isRtl ? "text-right" : "text-left"}>
                                  <label htmlFor="email" className="block text-[9px] uppercase font-bold text-slate-400 mb-1.5 tracking-[0.12em]">
                                    {t("contact_label_email")} <span className="text-accent">*</span>
                                  </label>
                                  <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    onFocus={() => setFocusedField("email")}
                                    onBlur={() => setFocusedField(null)}
                                    placeholder={t("contact_placeholder_email")}
                                    className={inputClass("email")}
                                    required
                                  />
                                </div>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className={isRtl ? "text-right" : "text-left"}>
                                  <label htmlFor="phone" className="block text-[9px] uppercase font-bold text-slate-400 mb-1.5 tracking-[0.12em]">
                                    {t("contact_label_phone")}
                                  </label>
                                  <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                    onFocus={() => setFocusedField("phone")}
                                    onBlur={() => setFocusedField(null)}
                                    placeholder={t("contact_placeholder_phone")}
                                    className={inputClass("phone")}
                                  />
                                </div>
                                <div className={isRtl ? "text-right" : "text-left"}>
                                  <label htmlFor="company" className="block text-[9px] uppercase font-bold text-slate-400 mb-1.5 tracking-[0.12em]">
                                    {isAr ? "اسم الشركة / المؤسسة" : "Company Name"}
                                  </label>
                                  <input
                                    type="text"
                                    id="company"
                                    name="company"
                                    value={formData.company}
                                    onChange={handleInputChange}
                                    onFocus={() => setFocusedField("company")}
                                    onBlur={() => setFocusedField(null)}
                                    placeholder={isAr ? "مثل: متجر أركان..." : "e.g., Arkan Store..."}
                                    className={inputClass("company")}
                                  />
                                </div>
                              </div>

                              <div className={isRtl ? "text-right" : "text-left"}>
                                <label htmlFor="message" className="block text-[9px] uppercase font-bold text-slate-400 mb-1.5 tracking-[0.12em]">
                                  {t("contact_label_msg")} <span className="text-accent">*</span>
                                </label>
                                <textarea
                                  id="message"
                                  name="message"
                                  value={formData.message}
                                  onChange={handleInputChange}
                                  onFocus={() => setFocusedField("message")}
                                  onBlur={() => setFocusedField(null)}
                                  rows={4}
                                  placeholder={t("contact_placeholder_msg")}
                                  className={`${inputClass("message")} resize-none`}
                                  required
                                ></textarea>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Navigation controls */}
                      <div className="flex justify-between items-center border-t border-white/5 pt-5 mt-2">
                        {step > 1 ? (
                          <button
                            type="button"
                            onClick={handlePrevStep}
                            className="flex items-center gap-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full px-5 py-2.5 text-xs text-slate-300 hover:text-white transition-all cursor-pointer"
                          >
                            {isRtl ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                            <span>{isAr ? "السابق" : "Back"}</span>
                          </button>
                        ) : (
                          <div />
                        )}

                        <motion.button
                          type="button"
                          onClick={handleNextStep}
                          disabled={isSubmitting}
                          className="relative overflow-hidden bg-gold-gradient text-[#090D1A] font-extrabold text-xs tracking-wider uppercase py-3.5 px-7 rounded-full flex items-center justify-center gap-2 transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.2)] hover:shadow-[0_0_30px_rgba(212,175,55,0.35)] disabled:opacity-50 cursor-pointer select-none"
                          whileHover={{ scale: 1.01 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          {isSubmitting ? (
                            <>
                              <span className="w-4 h-4 border-2 border-[#090D1A] border-t-transparent rounded-full animate-spin"></span>
                              <span>{t("contact_btn_sending")}</span>
                            </>
                          ) : (
                            <>
                              <span>{step === 4 ? (isAr ? "إرسال وحجز" : "Send & Reserve") : (isAr ? "التالي" : "Next")}</span>
                              {step < 4 ? (
                                isRtl ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />
                              ) : (
                                <ArrowRight className={`w-4 h-4 ${isRtl ? "rotate-180" : ""}`} />
                              )}
                            </>
                          )}
                        </motion.button>
                      </div>
                    </div>
                  )}
                </AnimatePresence>
              </div>
            </AnimatedBorderCard>
          </div>

        </div>

      </div>

      <style jsx global>{`
        .scrollbar-thin::-webkit-scrollbar {
          height: 4px;
        }
        .scrollbar-thin::-webkit-scrollbar-track {
          background: rgba(255,255,255,0.02);
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: rgba(212,175,55,0.25);
          border-radius: 2px;
        }
      `}</style>
    </div>
  );
}
