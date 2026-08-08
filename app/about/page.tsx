"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import Image from "next/image";
import { 
  ArrowRight, 
  Star, 
  Award, 
  Sparkles, 
  TrendingUp, 
  Layers, 
  Globe, 
  Users, 
  ArrowUpRight,
  Activity,
  Shield,
  Zap,
  Crown
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import CTAButton from "@/components/CTAButton";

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

// Custom Counter Component for Victory Stats
function Counter({ value, suffix, duration = 2.5 }: { value: number; suffix: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let startTimestamp: number | null = null;
      const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
        setCount(Math.floor(progress * value));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className="text-5xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight">
      {count}{suffix}
    </span>
  );
}

export default function AboutPage() {
  const { language, isRtl } = useLanguage();
  const pageContainerRef = useRef(null);
  const timelineRef = useRef(null);

  // Background parallax movement
  const { scrollYProgress } = useScroll({
    target: pageContainerRef,
    offset: ["start start", "end end"]
  });

  const ambientY1 = useTransform(scrollYProgress, [0, 1], [0, -300]);
  const ambientY2 = useTransform(scrollYProgress, [0, 1], [0, 300]);

  // Timeline Scroll Tracker
  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ["start center", "end center"]
  });
  const timelineHeight = useTransform(timelineProgress, [0, 1], ["0%", "100%"]);

  // Structured Copy Data
  const heroContent = {
    ar: {
      badge: "هندسة الهوية الرقمية وصناعة الإمبراطوريات",
      title1: "رواد صناعة",
      title2: "النمو الرقمي المتكامل",
      desc: "في أركان ديجيتال، نحن لا نصمم مواقع إنترنت فقط؛ نحن نؤسس بنية تحتية رقمية متكاملة مصممة خصيصاً للهيمنة على السوق. ندمج بين أحدث لغات البرمجة المتطورة وأقوى استراتيجيات التسويق القائمة على علم النفس السلوكي والبيانات الدقيقة لتوجيه كل زائر مباشرة نحو التحول إلى عميل دائم لعلامتك التجارية. نعمل من قلب فلسطين بشغف وطموح يمتد لينافس كبرى الوكالات التقنية والتسويقية العالمية."
    },
    en: {
      badge: "Architecting Digital Identities & Engineering Empires",
      title1: "Pioneers of Integrated",
      title2: "Digital Growth",
      desc: "At Arkan Digital, we don't just build websites; we engineer comprehensive digital infrastructures custom-built for absolute market domination. We merge cutting-edge software development with aggressive marketing strategies grounded in consumer psychology and empirical data, guiding every single visitor toward conversion. Operating from the heart of Palestine, we bring unmatched passion and technical prowess to rival leading global agencies."
    }
  };

  const manifestoContent = {
    ar: {
      tag: "البيان الفلسفي (المانيفستو)",
      title: "لماذا تفشل المواقع التقليدية؟ ورؤيتنا للتغيير",
      quote: "الموقع الجميل دون عائد مالي هو مجرد لوحة فنية معلقة في زاوية مهجورة من الإنترنت. نحن نصنع محركات نمو مستمرة.",
      p1: "معظم الشركات تعتقد أن تصميم موقع إلكتروني جذاب يكفي للنجاح. الحقيقة أن 90% من المواقع على الويب تفشل في تحقيق مبيعات حقيقية لأنها صممت كعنصر جمالي معزول وليس كآلة بيع متكاملة. في أركان ديجيتال، نتبع منهجية صارمة تعيد صياغة العلاقة بين التكنولوجيا والتسويق.",
      p2: "نحن نؤمن بأن كل سطر برمجيات، وكل بكسل في واجهة المستخدم، وكل بايت في خادم الموقع، يجب أن يكون له مبرر استثماري مباشر. ندمج أحدث تقنيات الويب مثل Next.js و React لضمان سرعة فائقة تمنع الزائر من الخروج، ونحمي موقعك بأحدث معايير الأمان، ثم نطلق حملاتنا التسويقية المدفوعة وعمليات تهيئة محركات البحث (SEO) لضمان وصول الجمهور المناسب في الوقت المناسب تماماً."
    },
    en: {
      tag: "The Philosophical Manifesto",
      title: "Why Traditional Sites Fail & Our Vision for Change",
      quote: "A beautiful website without financial return is merely a painting hanging in a deserted corner of the internet. We build engines of perpetual growth.",
      p1: "Most businesses believe a visually appealing website is enough to succeed. In truth, 90% of sites fail to convert visitors because they are treated as isolated artistic pieces rather than functional sales machines. At Arkan Digital, we apply a rigorous methodology that redefines the synergy between technology and marketing.",
      p2: "We believe every line of code, every pixel of the user interface, and every byte of server resources must have a direct financial justification. We deploy cutting-edge stack structures like Next.js and React to guarantee lightning-fast load times that reduce bounce rates, secure your data with elite protocols, and launch paid marketing & SEO strategies that place your business precisely in front of high-value prospects."
    }
  };

  const pillars = [
    {
      image: "/images/marketing.png",
      ar: {
        title: "الهوس بالعائد الاستثماري (ROI)",
        desc: "نحن لا نبيعك 'نقرات' أو 'زيارات' مجهولة المصدر. نحن نركز بشكل كامل على الأرقام النهائية لشركتك: الأرباح، وتكلفة الاستحواذ على العميل، والقيمة الإجمالية للعميل طوال فترة التعامل معه. كل حملة إعلانية نقوم بها تتم هندستها ومراقبتها لضمان توليد أعلى نسبة أرباح ممكنة لكل دولار يُنفق."
      },
      en: {
        title: "ROI Obsession & Math-Driven Strategy",
        desc: "We don't sell vanity metrics like 'clicks' or 'impressions'. We focus entirely on your bottom line: profit margins, Customer Acquisition Cost (CAC), and Customer Lifetime Value (LTV). Every marketing campaign is engineered and micro-managed to generate the maximum return for every single dollar spent."
      }
    },
    {
      image: "/images/webdev.png",
      ar: {
        title: "البنية البرمجية المتطورة",
        desc: "موقعك هو واجهة إمبراطوريتك. نستخدم أحدث التقنيات كـ Next.js و TailwindCSS لبناء مواقع فائقة السرعة وآمنة ومقاومة للضغط. السرعة ليست رفاهية؛ تأخر موقعك لثانية واحدة قد يكلفك 7% من مبيعاتك. نحن نضمن لك أداءً يحوز على الدرجات الكاملة في اختبارات جوجل لسرعة الأداء."
      },
      en: {
        title: "Next-Gen Software Engineering",
        desc: "Your website is the storefront of your digital empire. We leverage modern frameworks like Next.js and TailwindCSS to deliver lightning-fast, highly secure, and auto-scaling web platforms. Speed isn't a luxury—a single second delay can cost you 7% in conversions. We guarantee full marks on Google PageSpeed tests."
      }
    },
    {
      image: "/images/abstract.png",
      ar: {
        title: "علم النفس السلوكي في التصميم",
        desc: "نحن لا نتبع القوالب الجاهزة. تصميم واجهات المستخدم (UI/UX) لدينا يعتمد على دراسة سيكولوجية الزائر وكيفية توجيه نظره وانتباهه. نصمم مسارات تصفح بديهية تسهل عملية اتخاذ القرار، مما يرفع تلقائياً من نسبة تحويل الزوار العاديين إلى عملاء يشترون خدماتك أو منتجاتك."
      },
      en: {
        title: "Conversion-Centered UI/UX Psychology",
        desc: "We avoid generic, pre-designed templates. Our UI/UX design is built on studying user psychology, eye-tracking patterns, and cognitive friction. We craft intuitive user journeys that guide prospects step-by-step toward conversion, instantly multiplying your organic conversion rates."
      }
    },
    {
      image: "/images/social.png",
      ar: {
        title: "الشفافية والنزاهة المطلقة",
        desc: "في أركان ديجيتال، نؤمن بأن الثقة هي عملتنا الأغلى. ستحصل على لوحة تحكم حية وتقارير تفصيلية تكشف لك بدقة أين تذهب ميزانيتك الإعلانية، وما هي النتائج المحققة دون تلاعب أو إخفاء للحقائق. نحن لا نقدم وعوداً خيالية، بل حقائق مدعومة بالبيانات الحية والواضحة."
      },
      en: {
        title: "Radical Transparency & Partner Ethics",
        desc: "At Arkan Digital, trust is our most valuable currency. You receive live dashboards and detailed reports showing exactly where your advertising budgets are going and the real metrics generated. No hidden fees, no obscured data, and no unrealistic promises—just raw, verifiable analytical truth."
      }
    },
    {
      image: "/images/marketing.png",
      ar: {
        title: "التموضع والسيطرة على السوق",
        desc: "ندرس منافسيك بشكل عميق، نحدد نقاط قوتهم لننافسها، ونكشف نقاط ضعفهم لنبني استراتيجيتك التسويقية عليها. نصمم لشركتك رسالة تسويقية فريدة وهوية بصرية تجعل من الصعب جداً على المنافسين مجاراتك، مما يضمن لعلامتك التجارية السيطرة الكاملة على حصتها السوقية."
      },
      en: {
        title: "Aggressive Competitor Domination",
        desc: "We audit your competition inside out, identifying their strengths to match them and their weaknesses to weaponize them. We craft a distinct, bulletproof brand positioning and marketing narrative that makes it incredibly difficult for rivals to compete, securing your industry market share."
      }
    },
    {
      image: "/images/social.png",
      ar: {
        title: "الدعم التقني والنمو المتواصل",
        desc: "إطلاق الموقع ليس نهاية المطاف، بل هو البداية فقط. نوفر لعملائنا نظام دعم فني متكامل وصيانة دورية لضمان عمل منصاتهم بكفاءة 100%. علاوة على ذلك، نقوم بجلسات استشارية شهرية لتحليل البيانات وتحديث الحملات التسويقية لتواكب تغيرات السوق المستمرة وتحافظ على الصدارة."
      },
      en: {
        title: "Continuity, Scaling & Lifetime Support",
        desc: "Launching a platform is the beginning, not the end. We provide an integrated support system and routine maintenance to keep your platforms running at 100% efficiency. Additionally, we hold monthly consulting sessions to analyze post-launch data, updating campaigns to adapt and dominate."
      }
    }
  ];

  const methodology = [
    {
      step: "01",
      ar: { title: "التشخيص والتحليل المعمق", desc: "نغوص في تفاصيل عملك، جمهورك المستهدف، ومنافسيك لتحديد الفجوات والفرص الضائعة." },
      en: { title: "Audit & Diagnosis", desc: "We dive deep into your business details, target audience, and competitors to identify gaps and missed opportunities." }
    },
    {
      step: "02",
      ar: { title: "هندسة الخارطة الاستراتيجية", desc: "نضع خريطة طريق متكاملة تجمع بين الهيكل البرمجي والمسار التسويقي لضمان توافق جميع العناصر." },
      en: { title: "Strategic Architecture", desc: "We establish an integrated roadmap combining software structure with marketing flows to ensure absolute synergy." }
    },
    {
      step: "03",
      ar: { title: "التطوير والابتكار النخبوي", desc: "نقوم بكتابة كود نظيف وتصميم واجهات ساحرة تعبر عن فخامة علامتك التجارية وتوفر تجربة مستخدم لا تُنسى." },
      en: { title: "Elite Core Building", desc: "We write clean code and design mesmerizing interfaces that express the luxury of your brand and deliver an unforgettable user experience." }
    },
    {
      step: "04",
      ar: { title: "الإطلاق والحملات النفسية", desc: "نطلق المنصة ونبدأ حملاتنا التسويقية المصممة للتأثير على اللاوعي لدى العميل ودفعه للتفاعل الفوري." },
      en: { title: "Psychological Launch", desc: "We launch the platform and kick off marketing campaigns designed to influence the user's subconscious and drive immediate action." }
    },
    {
      step: "05",
      ar: { title: "السيطرة ومضاعفة النمو", desc: "نحلل البيانات بعد الإطلاق، نحسن الأداء باستمرار، ونقود علامتك التجارية نحو النمو المتسارع ومضاعفة الأرباح." },
      en: { title: "Scaling & Domination", desc: "We analyze post-launch data, optimize performance constantly, and lead your brand toward accelerated growth and multiplied revenues." }
    }
  ];

  const milestones = [
    {
      year: "2021",
      ar: { title: "تأسيس الفكرة والانطلاق", desc: "تأسست أركان ديجيتال في فلسطين على يد نخبة من المطورين والمسوقين الطموحين، كوكالة متخصصة تركز حصرياً على تحويل المشاريع الرقمية من مجرد واجهات عرض إلى قنوات بيع حقيقية ومدرة للأرباح." },
      en: { title: "The Genesis & Launch", desc: "Arkan Digital was founded in Palestine by elite tech developers and marketing strategists, starting as a focused agency dedicated exclusively to transforming websites from passive brochures into highly profitable sales machines." }
    },
    {
      year: "2023",
      ar: { title: "حاجز الـ 5 ملايين دولار مبيعات لعملائنا", desc: "نجحنا في قيادة حملات إعلانية ضخمة وتطوير أنظمة تحويل ساعدت عملائنا في قطاعات التجارة الإلكترونية والخدمات الرقمية على تحقيق مبيعات تراكمية تجاوزت 5 ملايين دولار أمريكي، مما رسخ مكانتنا كشريك نمو موثوق." },
      en: { title: "The $5 Million Client Revenue Milestone", desc: "We steered extensive marketing campaigns and conversion systems that propelled our clients in e-commerce and SaaS to generate over $5,000,000 in tracked revenues, solidifying our reputation as a trusted growth engine." }
    },
    {
      year: "2025",
      ar: { title: "الريادة المطلقة في تقنيات Next.js", desc: "استثمرنا بقوة في تبني وتطوير البنى البرمجية القائمة على Next.js و Serverless. أطلقنا أكثر من 100 منصة سريعة للغاية، ليتم تصنيفنا كواحدة من أفضل الوكالات التقنية التي تقدم أداءً برمجياً نادراً ومحسناً بالكامل للـ SEO." },
      en: { title: "Undisputed Next.js Tech Leadership", desc: "We invested heavily in adopting and mastering Next.js and Serverless architectures. Having deployed 100+ ultra-fast applications, we gained recognition as one of the leading tech agencies delivering flawless web performance and technical SEO." }
    },
    {
      year: "2026",
      ar: { title: "الانتشار الإقليمي والقفزة العالمية", desc: "قمنا بتوسيع نطاق خدماتنا لنغطي دولاً متعددة في الشرق الأوسط والخليج العربي، وبدأنا بالعمل مع شركات عالمية في أوروبا وأمريكا الشمالية، مع الحفاظ على روح التحدي والإصرار التي تجعلنا نقدم أفضل خدمة ممكنة دائماً." },
      en: { title: "Regional Expansion & Global Leap", desc: "We expanded our operational footprint to cover multiple GCC and Middle Eastern countries, while onboarding enterprise accounts across North America and Europe, maintaining the core grit and precision that define our heritage." }
    }
  ];

  const cultureContent = {
    ar: {
      tag: "بيئتنا وقيمنا الداخلية",
      title: "من قلب فلسطين.. عقول تبني للمستقبل العالمي",
      p1: "أركان ديجيتال ليست مجرد شركة تجارية، بل هي مجتمع من المبتكرين والمطورين والمسوقين الذين يجمعهم الشغف والتحدي. انطلقنا من قلب فلسطين، الأرض التي تعلمنا منها الصمود والعمل تحت أصعب الظروف وتحويل كل تحدٍ إلى فرصة للإبداع والابتكار. نحن نؤمن بأن العقول العربية قادرة على تصميم وتطوير برمجيات وحملات تسويقية تفوق في جودتها ومقاييسها المعايير العالمية.",
      p2: "نحن نستثمر بشكل كبير في التطوير والبحث المستمر لفريقنا. يتدرب خبراؤنا باستمرار على أحدث التقنيات وأسرار خوارزميات المنصات الإعلانية ومحركات البحث. لا نقبل بالمتوسط في أي شيء؛ فكل خط كود يكتب، وكل حملة تطلق، وكل تصميم يرسم هو بمثابة تحفة فنية برمجية نسعى بها لوضع اسم أركان ديجيتال في صدارة قطاع التكنولوجيا والتسويق الرقمي."
    },
    en: {
      tag: "Our Internal Culture & DNA",
      title: "From the Heart of Palestine.. Minds Building Global Futures",
      p1: "Arkan Digital is not just a commercial venture; it is a community of tech visionaries, engineers, and digital marketers united by grit and a desire to excel. Originating from the heart of Palestine, we carry the legacy of resilience, performing under the toughest conditions, and transforming every obstacle into a launchpad for innovation. We believe local talents possess the drive to design software and run marketing programs that exceed global standards.",
      p2: "We invest heavily in R&D and the continuous growth of our experts. Our developers and strategists constantly master the newest framework updates and advertising algorithms. We refuse mediocrity in all forms. Every line of code, every marketing launch, and every pixel is treated as a masterpiece, with the ultimate objective of placing Arkan Digital at the global forefront of digital technology."
    }
  };

  const stats = [
    {
      value: 5,
      suffix: "M$+",
      ar: { label: "مبيعات محققة للعملاء", desc: "عوائد وأرباح مباشرة قمنا بتوليدها ومتابعتها لشركائنا من خلال منصات المبيعات والحملات المدفوعة." },
      en: { label: "Client Revenue Generated", desc: "Direct revenue scaled and tracked for our clients through high-converting web apps and optimized ad funnels." }
    },
    {
      value: 98,
      suffix: "%",
      ar: { label: "نسبة رضا واستمرار العملاء", desc: "علاقاتنا ليست مؤقتة؛ يختار عملائنا البقاء معنا لسنوات طويلة بفضل النتائج الملموسة والشفافية التامة." },
      en: { label: "Client Retention Rate", desc: "Our partnerships aren't temporary; clients remain with us long-term due to consistent results and transparency." }
    },
    {
      value: 150,
      suffix: "+",
      ar: { label: "منصة رقمية عالية الأداء", desc: "قمنا ببرمجتها وإطلاقها بنجاح باستخدام Next.js و React، متجاوزين جميع اختبارات الأداء والسرعة." },
      en: { label: "High-Performance Platforms", desc: "Bespoke systems built and deployed leveraging Next.js & React, passing speed audits with flying colors." }
    },
    {
      value: 120,
      suffix: "K+",
      ar: { label: "عميل محتمل عالي الجودة", desc: "تم استقطابهم وتحويلهم عبر قنواتنا التسويقية لصالح عملائنا بأقل تكلفة استحواذ ممكنة." },
      en: { label: "High-Intent Leads Acquired", desc: "Qualified prospective buyers captured and converted for B2B and consumer brands at optimized acquisition costs." }
    }
  ];

  return (
    <div className="relative w-full overflow-hidden bg-[#090D1A]" ref={pageContainerRef} dir={isRtl ? "rtl" : "ltr"}>
      
      {/* ── AMBIENT GRADIENTS (SCROLL PARALLAX) ── */}
      <GridBackground />
      <div className="absolute inset-0 z-0 pointer-events-none">
        <motion.div 
          style={{ y: ambientY1 }}
          className="absolute top-[10%] right-[-10%] w-[70vw] h-[70vw] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.06)_0%,transparent_75%)] blur-[120px]" 
        />
        <motion.div 
          style={{ y: ambientY2 }}
          className="absolute bottom-[20%] left-[-15%] w-[60vw] h-[60vw] rounded-full bg-[radial-gradient(circle,rgba(30,58,138,0.08)_0%,transparent_75%)] blur-[100px]" 
        />
      </div>

      {/* Floating particles for extra luxury */}
      <FloatingParticle delay={0} duration={7} x="20%" y="15%" size={5} />
      <FloatingParticle delay={2} duration={9} x="80%" y="25%" size={4} />
      <FloatingParticle delay={1} duration={8} x="40%" y="85%" size={6} />
      <FloatingParticle delay={3} duration={6} x="75%" y="65%" size={3} />

      {/* ── 1. EPIC HERO SECTION ── */}
      <section className="relative min-h-[95vh] flex items-center pt-20 pb-20 overflow-hidden z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative w-full">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-8">
            
            {/* Left Column: Branding Copy */}
            <div className={`flex-1 space-y-8 text-center lg:text-left ${isRtl ? "lg:text-right" : ""}`}>
              
              {/* Badge */}
              <motion.div 
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold tracking-wider text-accent bg-accent/[0.06] border border-accent/20 uppercase relative overflow-hidden"
              >
                <motion.div
                  className="absolute inset-0 -translate-x-full"
                  style={{ background: "linear-gradient(90deg, transparent, rgba(212,175,55,0.1), transparent)" }}
                  animate={{ translateX: ["calc(-100%)", "calc(200%)"] }}
                  transition={{ duration: 3, repeat: Infinity, repeatDelay: 4, ease: "easeInOut" }}
                />
                <Sparkles className="w-4 h-4" />
                <span>{language === "ar" ? heroContent.ar.badge : heroContent.en.badge}</span>
              </motion.div>

              {/* Huge Cinematic Title */}
              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-black tracking-tight leading-[1.1] text-white">
                <motion.span
                  initial={{ opacity: 0, filter: "blur(10px)" }}
                  animate={{ opacity: 1, filter: "blur(0px)" }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="block text-slate-300 font-light text-2xl sm:text-3xl mb-3 tracking-widest uppercase"
                >
                  {language === "ar" ? heroContent.ar.title1 : heroContent.en.title1}
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 0.4, type: "spring" }}
                  className="block"
                >
                  <ShimmerText>{language === "ar" ? heroContent.ar.title2 : heroContent.en.title2}</ShimmerText>
                </motion.span>
              </h1>

              {/* Decorative divider */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className={`w-32 h-[1px] bg-gradient-to-${isRtl ? "l" : "r"} from-accent/50 to-transparent ${isRtl ? "ml-auto" : "mr-auto"} lg:mx-0 mx-auto`}
              />

              {/* Narrative Content */}
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.6 }}
                className="text-slate-400 text-base sm:text-lg lg:text-xl leading-relaxed font-light max-w-2xl mx-auto lg:mx-0"
              >
                {language === "ar" ? heroContent.ar.desc : heroContent.en.desc}
              </motion.p>

              {/* Action Buttons */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-4"
              >
                <CTAButton href="/contact" variant="primary" className="px-8 py-4 shadow-[0_0_30px_rgba(212,175,55,0.25)]">
                  {language === "ar" ? "ابدأ رحلة النمو معنا" : "Initiate Growth Protocol"}
                </CTAButton>
                <CTAButton href="/portfolio" variant="secondary" className="px-8 py-4 border-slate-700 text-slate-300 hover:text-white">
                  {language === "ar" ? "تصفح أعمالنا" : "Inspect Case Studies"}
                </CTAButton>
              </motion.div>
            </div>

            {/* Right Column: Premium Glowing Logo Display */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
              className="flex-1 flex justify-center items-center relative w-full max-w-[500px]"
            >
              <div className="relative w-80 h-80 sm:w-96 sm:h-96 lg:w-[480px] lg:h-[480px] flex items-center justify-center">
                
                {/* Outer pulsing gold glow */}
                <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(212,175,55,0.1)_0%,transparent_70%)] rounded-full blur-[65px] animate-pulse" />
                
                {/* Premium Golden Tech Frame */}
                <svg className="absolute w-full h-full text-accent/20" viewBox="0 0 400 400" fill="none">
                  {/* Subtle outer rotating dash ring */}
                  <motion.circle 
                    cx="200" cy="200" r="170" 
                    stroke="currentColor" strokeWidth="1" strokeDasharray="6 6"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
                  />
                  {/* Glowing inner ring */}
                  <motion.circle 
                    cx="200" cy="200" r="130" 
                    stroke="currentColor" strokeWidth="1.5"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                  />
                </svg>

                {/* Floating Tech Badges */}
                <motion.div 
                  className="absolute w-12 h-12 rounded-full bg-[#090D1A]/90 border border-accent/30 flex items-center justify-center text-accent shadow-lg shadow-gold/10"
                  animate={{ x: [0, 130, 0, -130, 0], y: [-130, 0, 130, 0, -130] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <Activity className="w-5 h-5" />
                </motion.div>
                <motion.div 
                  className="absolute w-12 h-12 rounded-full bg-[#090D1A]/90 border border-accent/30 flex items-center justify-center text-accent shadow-lg shadow-gold/10"
                  animate={{ x: [0, -130, 0, 130, 0], y: [130, 0, -130, 0, 130] }}
                  transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
                >
                  <TrendingUp className="w-5 h-5" />
                </motion.div>

                {/* Center Glowing Glass Logo Container */}
                <motion.div 
                  className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full border border-accent/30 bg-[#090D1A]/80 backdrop-blur-md flex items-center justify-center shadow-[0_0_60px_rgba(212,175,55,0.2)] group hover:border-accent/60 transition-all duration-700 overflow-hidden"
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  {/* Subtle inner rotating frame */}
                  <div className="absolute inset-3 rounded-full border border-dashed border-accent/10 group-hover:scale-95 transition-transform duration-700" />
                  
                  {/* Logo Container */}
                  <div className="relative w-140 h-140 sm:w-140 sm:h-140 z-10 transition-transform duration-700 group-hover:scale-105">
                    <Image
                      src="/arkan.png"
                      alt="Arkan Digital Logo"
                      fill
                      priority
                      className="object-contain drop-shadow-[0_0_25px_rgba(212,175,55,0.4)]"
                    />
                  </div>
                </motion.div>

              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── 2. THE PHILOSOPHICAL MANIFESTO ── */}
      <section className="py-32 relative z-10 bg-[#060a16]/90 border-y border-white/[0.03] backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`flex flex-col lg:flex-row items-stretch gap-16`}>
            
            {/* Left Frame: Bold Statement */}
            <motion.div 
              initial={{ opacity: 0, x: isRtl ? 50 : -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className={`flex-1 flex flex-col justify-between p-10 sm:p-12 rounded-3xl bg-gradient-to-br from-[#0a0f1e] to-[#0d1428] border border-white/[0.05] shadow-2xl relative overflow-hidden text-center lg:text-left ${isRtl ? "lg:text-right" : ""}`}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-bl-full filter blur-xl" />
              
              <div className="space-y-6 relative z-10">
                <span className="text-xs uppercase tracking-widest text-accent font-bold">
                  {language === "ar" ? manifestoContent.ar.tag : manifestoContent.en.tag}
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
                  {language === "ar" ? manifestoContent.ar.title : manifestoContent.en.title}
                </h2>
              </div>

              <div className="mt-12 pt-8 border-t border-accent/15 relative z-10">
                <p className="text-xl sm:text-2xl font-semibold italic text-gold-gradient leading-relaxed">
                  " {language === "ar" ? manifestoContent.ar.quote : manifestoContent.en.quote} "
                </p>
              </div>
            </motion.div>

            {/* Right Frame: Deep Copy */}
            <motion.div 
              initial={{ opacity: 0, x: isRtl ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className={`flex-1 flex flex-col justify-center space-y-8 text-slate-300 text-base sm:text-lg leading-relaxed ${isRtl ? "text-right" : "text-left"}`}
            >
              <p className="font-light">
                {language === "ar" ? manifestoContent.ar.p1 : manifestoContent.en.p1}
              </p>
               <p className={`font-light text-slate-400 border-accent/40 ${isRtl ? "border-r-2 lg:border-r-0 lg:border-l-2 pr-4 lg:pr-0 pl-0 lg:pl-4" : "border-l-2 lg:border-l-0 lg:border-r-2 pl-4 lg:pl-0 pr-0 lg:pr-4"}`}>
                {language === "ar" ? manifestoContent.ar.p2 : manifestoContent.en.p2}
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-[1px] bg-accent/40" />
                <span className="text-xs uppercase tracking-widest text-accent font-bold">
                  {language === "ar" ? "ميثاق الشرف والتشغيل لدينا" : "Our Operational Code of Honor"}
                </span>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── 3. CORE PILLARS OF DOMINANCE (6 PILLARS) ── */}
      <section className="py-32 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-24 space-y-4">
            <span className="text-xs uppercase tracking-widest text-accent font-bold">
              {language === "ar" ? "ركائز التميز الستة" : "The 6 Pillars of Dominance"}
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white">
              {language === "ar" ? "مبادئ جوهرية تحقق الصدارة" : "Our Operational Foundations"}
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto font-light text-sm sm:text-base">
              {language === "ar" 
                ? "لا نقدم أعمالاً عشوائية. كل خطوة برمجية أو تسويقية نقوم بها ترتكز على هذه الأسس الستة الصلبة."
                : "We do not believe in random executions. Every single project or campaign is anchored by these six rigid standards."}
            </p>
          </div>

          {/* Grid Layout without 3D tilt */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pillars.map((pillar, idx) => {
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.7, delay: idx * 0.1 }}
                  className={`bg-white/[0.015] p-8 rounded-3xl border border-white/[0.05] hover:bg-white/[0.03] hover:border-accent/30 transition-all duration-500 group flex flex-col justify-between min-h-[380px] relative overflow-hidden ${isRtl ? "text-right" : "text-left"}`}
                >
                  
                  {/* Subtle Gold mask over background */}
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-accent/[0.03] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                  {/* Header visual: Custom AI Image wrapper */}
                  <div className="relative w-full h-40 rounded-2xl overflow-hidden border border-white/[0.05] mb-6 shrink-0 shadow-inner group-hover:border-accent/20 transition-colors duration-500">
                    <Image 
                      src={pillar.image} 
                      alt={pillar.en.title} 
                      fill 
                      className="object-cover group-hover:scale-105 transition-transform duration-700 brightness-[0.7] group-hover:brightness-[0.9]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090D1A] via-transparent to-transparent" />
                    
                    {/* Index float Badge */}
                    <div className={`absolute top-3 right-3 w-8 h-8 rounded-full bg-[#090D1A]/95 border border-accent/30 flex items-center justify-center text-xs font-bold text-accent ${isRtl ? "right-auto left-3" : ""}`}>
                      0{idx + 1}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="space-y-3 flex-grow relative z-10">
                    <h3 className="text-xl font-bold text-white group-hover:text-accent transition-colors duration-300">
                      {language === "ar" ? pillar.ar.title : pillar.en.title}
                    </h3>
                    <p className="text-slate-400 text-xs sm:text-sm leading-relaxed font-light">
                      {language === "ar" ? pillar.ar.desc : pillar.en.desc}
                    </p>
                  </div>

                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ── 4. STRATEGIC METHODOLOGY: THE ARKAN METHOD ── */}
      <section className="py-32 relative z-10 bg-[#060a16]/90 border-y border-white/[0.03] backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-24 space-y-4">
            <span className="text-xs uppercase tracking-widest text-accent font-bold">
              {language === "ar" ? "منهجية العمل والتحسين" : "Engineering Architecture"}
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight">
              {language === "ar" ? "كيف نصنع الفارق؟" : "The Arkan Method"}
            </h2>
          </div>

          <div className="relative flex flex-col lg:flex-row items-stretch gap-8 lg:gap-4 mt-16">
            <div className="hidden lg:block absolute top-[50px] left-8 right-8 h-[2px] bg-gradient-to-r from-accent/5 via-accent/30 to-accent/5 z-0" />

            {methodology.map((stage, idx) => {
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: idx * 0.15 }}
                  className={`flex-1 bg-white/[0.02] p-8 rounded-3xl border border-white/[0.05] hover:border-accent/30 hover:shadow-[0_15px_30px_rgba(212,175,55,0.08)] transition-all duration-500 relative z-10 flex flex-col items-center text-center ${isRtl ? "lg:items-end lg:text-right" : "lg:items-start lg:text-left"} group`}
                >
                  <div className="w-16 h-16 rounded-full bg-[#0a0f1e] border-2 border-accent/20 flex items-center justify-center mb-6 shadow-md shadow-gold/5 group-hover:border-accent group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all duration-500 relative">
                    <span className="text-xl font-black text-gold-gradient">{stage.step}</span>
                  </div>

                  <div className={`space-y-3 ${isRtl ? "lg:text-right w-full" : ""}`}>
                    <h3 className="text-xl font-bold text-white group-hover:text-accent transition-colors duration-300">
                      {language === "ar" ? stage.ar.title : stage.en.title}
                    </h3>
                    <p className="text-slate-400 text-xs sm:text-sm leading-relaxed font-light">
                      {language === "ar" ? stage.ar.desc : stage.en.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ── 5. INTERACTIVE TIMELINE / MILESTONES ── */}
      <section className="py-32 relative z-10" ref={timelineRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-24 space-y-4">
            <span className="text-xs uppercase tracking-widest text-accent font-bold">
              {language === "ar" ? "رحلة صعودنا" : "Evolutionary Path"}
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight">
              {language === "ar" ? "محطات فارقة في تاريخ أركان" : "Our Historical Milestones"}
            </h2>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-[2px] bg-white/[0.05] z-0">
              <motion.div 
                style={{ scaleY: timelineHeight }}
                className="absolute top-0 bottom-0 w-full bg-gradient-to-b from-accent via-accent-hover to-accent origin-top shadow-[0_0_15px_rgba(212,175,55,0.6)]"
              />
            </div>

            <div className="space-y-24">
              {milestones.map((m, idx) => {
                const isEven = idx % 2 === 0;
                
                return (
                  <div key={idx} className={`relative flex items-center justify-between z-10 w-full flex-col md:flex-row ${isEven ? "md:flex-row-reverse" : ""}`}>
                    
                    <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full bg-[#090D1A] border-4 border-accent shadow-[0_0_20px_rgba(212,175,55,0.4)] z-20" />

                    <motion.div
                      initial={{ opacity: 0, x: isEven ? (isRtl ? -40 : 40) : (isRtl ? 40 : -40), y: 20 }}
                      whileInView={{ opacity: 1, x: 0, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.8, type: "spring", stiffness: 60 }}
                      className={`w-full md:w-[45%] mt-6 md:mt-0`}
                    >
                      <div className={`bg-white/[0.02] p-8 rounded-3xl border border-white/[0.05] hover:border-accent/40 transition-colors duration-500 shadow-xl relative overflow-hidden group ${isRtl ? "text-right" : "text-left"}`}>
                        <div className="absolute top-[-20%] right-[-20%] w-32 h-32 bg-accent/5 rounded-full filter blur-2xl group-hover:bg-accent/10 transition-colors duration-500" />
                        
                        <span className={`text-4xl sm:text-5xl font-black text-white bg-clip-text block mb-3 group-hover:scale-105 ${isRtl ? "origin-right" : "origin-left"} transition-transform duration-500`}>
                          <ShimmerText>{m.year}</ShimmerText>
                        </span>
                        
                        <h4 className="text-xl font-bold text-white mb-3">
                          {language === "ar" ? m.ar.title : m.en.title}
                        </h4>
                        
                        <p className="text-slate-400 text-xs sm:text-sm leading-relaxed font-light">
                          {language === "ar" ? m.ar.desc : m.en.desc}
                        </p>
                      </div>
                    </motion.div>

                    <div className="hidden md:block w-[45%]" />
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* ── 6. CULTURE & HERITAGE (PALESTINIAN ROOTED) ── */}
      <section className="py-32 relative z-10 bg-[#060a16]/90 border-y border-white/[0.03] backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`flex flex-col lg:flex-row items-center gap-16 ${isRtl ? "lg:flex-row-reverse" : ""}`}>
            
            <div className={`flex-1 space-y-8 text-center lg:text-left ${isRtl ? "lg:text-right" : ""}`}>
              <span className="text-xs uppercase tracking-widest text-accent font-bold">
                {language === "ar" ? cultureContent.ar.tag : cultureContent.en.tag}
              </span>
              <h2 className="text-3xl sm:text-5xl font-black text-white leading-tight">
                {language === "ar" ? cultureContent.ar.title : cultureContent.en.title}
              </h2>
              
              <div className="space-y-6 text-slate-300 text-sm sm:text-base leading-relaxed font-light">
                <p>{language === "ar" ? cultureContent.ar.p1 : cultureContent.en.p1}</p>
                <p className="text-slate-400">{language === "ar" ? cultureContent.ar.p2 : cultureContent.en.p2}</p>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-3 text-accent">
                <Award className="w-5 h-5" />
                <span className="text-xs uppercase tracking-widest font-bold">
                  {language === "ar" ? "السيادة والابتكار التقني العربي" : "Arabic Tech Dominance & Vision"}
                </span>
              </div>
            </div>

            <div className="flex-1 relative w-full h-[350px] sm:h-[450px] flex items-center justify-center">
              <div className="absolute inset-0 border border-white/[0.05] rounded-3xl bg-white/[0.01]" />
              <div className="absolute -inset-2 bg-gradient-to-r from-accent/5 to-transparent blur-lg rounded-3xl pointer-events-none" />

              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="absolute w-[85%] h-[85%] rounded-2xl overflow-hidden border border-white/[0.05] shadow-2xl"
              >
                <Image 
                  src="/images/abstract.png" 
                  alt="Culture background" 
                  fill 
                  className="object-cover brightness-[0.6] hover:scale-105 hover:brightness-[0.8] transition-all duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060a16] via-transparent to-transparent" />
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 50, x: isRtl ? -30 : 30 }}
                whileInView={{ opacity: 1, y: 0, x: isRtl ? -20 : 20 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className={`absolute bottom-4 right-4 md:right-8 w-44 h-44 rounded-2xl overflow-hidden border border-accent/40 bg-[#090D1A] shadow-2xl ${isRtl ? "right-auto left-4 md:left-8" : ""}`}
              >
                <Image 
                  src="/images/webdev.png" 
                  alt="Tech team detail" 
                  fill 
                  className="object-cover brightness-90 hover:scale-110 transition-transform duration-700"
                />
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* ── 7. VICTORY DASHBOARD (NUMBERS & GROWTH) ── */}
      <section className="py-32 relative z-10 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.03),transparent_70%)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-24 space-y-4">
            <span className="text-xs uppercase tracking-widest text-accent font-bold">
              {language === "ar" ? "أرقامنا الموثقة" : "Audited Performance Metrics"}
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight">
              {language === "ar" ? "أرقام حقيقية تجسد النجاح" : "Victory In Numbers"}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {stats.map((stat, idx) => {
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className={`bg-white/[0.02] p-8 sm:p-10 rounded-3xl border border-white/[0.05] hover:border-accent/40 hover:bg-white/[0.03] hover:shadow-[0_15px_35px_rgba(212,175,55,0.1)] transition-all duration-500 flex flex-col justify-between min-h-[260px] group ${isRtl ? "text-right" : "text-left"}`}
                >
                  <div className="flex items-start justify-between">
                    <Counter value={stat.value} suffix={stat.suffix} />
                    <div className="w-12 h-12 rounded-2xl bg-accent/5 border border-accent/25 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-[#090D1A] group-hover:scale-110 transition-all duration-500">
                      {idx === 0 && <TrendingUp className="w-5 h-5" />}
                      {idx === 1 && <Users className="w-5 h-5" />}
                      {idx === 2 && <Layers className="w-5 h-5" />}
                      {idx === 3 && <Globe className="w-5 h-5" />}
                    </div>
                  </div>

                  <div className="space-y-2 mt-6">
                    <h3 className="text-xl font-bold text-white group-hover:text-accent transition-colors duration-300">
                      {language === "ar" ? stat.ar.label : stat.en.label}
                    </h3>
                    <p className="text-slate-400 text-xs sm:text-sm leading-relaxed font-light">
                      {language === "ar" ? stat.ar.desc : stat.en.desc}
                    </p>
                  </div>

                  <div className="w-full h-[2px] bg-white/5 rounded-full mt-6 overflow-hidden">
                    <motion.div 
                      initial={{ width: "0%" }}
                      whileInView={{ width: "100%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 2, ease: "easeOut", delay: 0.2 }}
                      className="h-full bg-gradient-to-r from-accent to-accent-hover rounded-full"
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ── 8. EPIC CINEMATIC CTA ── */}
      <section className="py-24 relative overflow-hidden z-10 bg-gradient-to-b from-[#090D1A] to-[#040814]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white/[0.015] p-12 sm:p-16 rounded-3xl border border-white/[0.05] relative overflow-hidden shadow-2xl hover:border-accent/40 transition-colors duration-500 group"
          >
            <div className="absolute -bottom-24 left-1/2 transform -translate-x-1/2 w-80 h-80 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.15)_0%,transparent_70%)] blur-[40px] pointer-events-none group-hover:scale-125 transition-transform duration-1000" />
            
            <span className="text-xs uppercase tracking-[0.2em] text-accent font-bold block mb-4">
              {language === "ar" ? "فرصتك للريادة تبدأ هنا" : "Take Command Of Your Growth"}
            </span>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight mb-8 leading-[1.15]">
              {language === "ar" ? (
                <>هل أنت مستعد لكتابة <br /><ShimmerText>فصل جديد من الأرباح؟</ShimmerText></>
              ) : (
                <>Ready to engineer <br /><ShimmerText>your scaling breakout?</ShimmerText></>
              )}
            </h2>

            <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto font-light leading-relaxed mb-8">
              {language === "ar"
                ? "لا تترك نضوج وتوسع عملك للصدفة والتجارب المكررة. تواصل مع مجلس أركان الاستراتيجي اليوم واحصل على تشخيص حقيقي مجاني لأداء علامتك وقنواتك."
                : "Stop experimenting blindly with ad spending and structural delays. Request a formal strategic analysis directly from the Arkan Executive Board today."}
            </p>

            <div className="pt-2">
              <CTAButton href="/contact" variant="primary" className="px-10 py-5 text-base font-bold shadow-[0_0_30px_rgba(212,175,55,0.2)] relative overflow-hidden group/btn">
                <span className="relative z-10 flex items-center gap-2">
                  <span>{language === "ar" ? "احجز جلستك التشخيصية المجانية" : "Schedule Diagnosis Session"}</span>
                  <ArrowUpRight className="w-5 h-5 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                </span>
              </CTAButton>
            </div>

          </motion.div>
        </div>
      </section>

    </div>
  );
}
