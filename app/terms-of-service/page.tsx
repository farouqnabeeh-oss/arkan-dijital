"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FileText, ChevronRight, Scale, ShieldAlert, CreditCard, RefreshCw, AlertCircle, HelpCircle, Mail, ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { motion } from "framer-motion";

const sections = [
  {
    id: "acceptance",
    icon: Scale,
    titleEn: "1. Acceptance of Terms",
    titleAr: "1. قبول الشروط",
    contentEn: [
      "By accessing or using Arkan Digital's website and services, you agree to be bound by these Terms of Service.",
      "If you do not agree with any part of these terms, you must not use our services.",
      "We reserve the right to update or modify these terms at any time without prior notice. Continued use implies acceptance of the new terms.",
    ],
    contentAr: [
      "من خلال الوصول أو استخدام موقع أركان ديجيتال وخدماتها، فإنك توافق على الالتزام بشروط الخدمة هذه.",
      "إذا كنت لا توافق على أي جزء من هذه الشروط، يجب عليك عدم استخدام خدماتنا.",
      "نحتفظ بالحق في تحديث أو تعديل هذه الشروط في أي وقت دون إشعار مسبق. الاستخدام المستمر يعني قبول الشروط الجديدة.",
    ],
  },
  {
    id: "provision",
    icon: ShieldAlert,
    titleEn: "2. Service Provision & Responsibilities",
    titleAr: "2. تقديم الخدمة والمسؤوليات",
    contentEn: [
      "Arkan Digital agrees to provide digital marketing, web development, and branding services as outlined in the agreed-upon proposal or package.",
      "The client must provide necessary access, materials, and approvals in a timely manner to ensure project success.",
      "We do not guarantee specific financial results or ROI, as market conditions and ad platforms are beyond our direct control.",
    ],
    contentAr: [
      "توافق أركان ديجيتال على تقديم خدمات التسويق الرقمي وتطوير المواقع والبراندنج كما هو موضح في العرض أو الباقة المتفق عليها.",
      "يجب على العميل توفير الوصول والمواد والموافقات اللازمة في الوقت المناسب لضمان نجاح المشروع.",
      "نحن لا نضمن نتائج مالية محددة أو عائد استثمار (ROI)، حيث أن ظروف السوق ومنصات الإعلانات خارجة عن سيطرتنا المباشرة.",
    ],
  },
  {
    id: "billing",
    icon: CreditCard,
    titleEn: "3. Payment & Billing",
    titleAr: "3. الدفع والفوترة",
    contentEn: [
      "All invoices must be paid within 7 days of the billing date unless otherwise stated in the contract.",
      "Ad spend budgets are billed directly to the client's credit card by the respective platforms (Meta, Google, etc.) and are not included in our agency fees.",
      "Failure to make timely payments may result in the suspension of services or campaign pauses.",
    ],
    contentAr: [
      "يجب دفع جميع الفواتير في غضون 7 أيام من تاريخ الفاتورة ما لم يُنص على خلاف ذلك في العقد.",
      "تُخصم ميزانيات الإنفاق الإعلاني مباشرة من البطاقة الائتمانية للعميل بواسطة المنصات المعنية (Meta، Google، إلخ) ولا يتم تضمينها في رسوم الوكالة.",
      "قد يؤدي الفشل في إجراء المدفوعات في الوقت المناسب إلى تعليق الخدمات أو إيقاف الحملات مؤقتًا.",
    ],
  },
  {
    id: "revisions",
    icon: RefreshCw,
    titleEn: "4. Revisions & Approvals",
    titleAr: "4. التعديلات والموافقات",
    contentEn: [
      "Design and development projects include a specific number of revision rounds as defined in the project scope.",
      "Additional revisions beyond the agreed scope will be billed at our standard hourly rate.",
      "Once a deliverable is approved by the client, any subsequent changes will be treated as a new request.",
    ],
    contentAr: [
      "تتضمن مشاريع التصميم والتطوير عددًا محددًا من جولات التعديل كما هو محدد في نطاق المشروع.",
      "ستتم فوترة التعديلات الإضافية التي تتجاوز النطاق المتفق عليه وفقًا لسعر الساعة القياسي لدينا.",
      "بمجرد موافقة العميل على التسليم، سيتم التعامل مع أي تغييرات لاحقة كطلب جديد.",
    ],
  },
  {
    id: "termination",
    icon: AlertCircle,
    titleEn: "5. Termination & Cancellation",
    titleAr: "5. الإنهاء والإلغاء",
    contentEn: [
      "Either party may terminate the monthly retainer agreements with a 14-day written notice before the next billing cycle.",
      "Upon termination, the client is responsible for paying for all work completed up to the termination date.",
      "Arkan Digital reserves the right to terminate services immediately if the client breaches these terms or engages in illegal/unethical activities.",
    ],
    contentAr: [
      "يجوز لأي من الطرفين إنهاء اتفاقيات التوكيل الشهري بإشعار خطي مدته 14 يومًا قبل دورة الفوترة التالية.",
      "عند الإنهاء، يكون العميل مسؤولاً عن الدفع مقابل جميع الأعمال المنجزة حتى تاريخ الإنهاء.",
      "تحتفظ أركان ديجيتال بالحق في إنهاء الخدمات فورًا إذا انتهك العميل هذه الشروط أو شارك في أنشطة غير قانونية/غير أخلاقية.",
    ],
  },
  {
    id: "intellectual",
    icon: HelpCircle,
    titleEn: "6. Intellectual Property",
    titleAr: "6. الملكية الفكرية",
    contentEn: [
      "Upon full payment, the client assumes full ownership of the final deliverables (logos, websites, ad accounts).",
      "Arkan Digital retains the right to use the completed work and project metrics in our portfolio and case studies.",
      "We do not claim ownership of the client's pre-existing trademarks, logos, or provided content.",
    ],
    contentAr: [
      "عند الدفع الكامل، يتحمل العميل الملكية الكاملة للتسليمات النهائية (الشعارات، المواقع الإلكترونية، حسابات الإعلانات).",
      "تحتفظ أركان ديجيتال بالحق في استخدام العمل المنجز ومقاييس المشروع في معرض أعمالنا ودراسات الحالة.",
      "نحن لا ندعي ملكية العلامات التجارية أو الشعارات أو المحتوى المقدم مسبقًا الخاص بالعميل.",
    ],
  },
];

export default function TermsOfServicePage() {
  const { language, isRtl } = useLanguage();
  const [activeSection, setActiveSection] = useState(sections[0].id);

  const handleScrollTo = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="relative w-full py-20 overflow-hidden bg-[#020509]" dir={isRtl ? "rtl" : "ltr"}>
      {/* Background ambient orbs */}
      <div className="absolute top-[10%] right-[5%] w-[500px] h-[500px] bg-accent/3 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-[40%] left-[5%] w-[450px] h-[450px] bg-accent/4 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[15%] w-[400px] h-[400px] bg-blue-900/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Subtle Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(212,175,55,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(212,175,55,0.01)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-12">
          <Link href="/" className="hover:text-accent transition-colors">
            {language === "ar" ? "الرئيسية" : "Home"}
          </Link>
          <ChevronRight className={`w-3.5 h-3.5 opacity-60 ${isRtl ? "rotate-180" : ""}`} />
          <span className="text-slate-350">
            {language === "ar" ? "شروط الاستخدام" : "Terms of Service"}
          </span>
        </div>

        {/* Hero Banner Header */}
        <div className="relative glass-panel rounded-[2.5rem] border border-accent/20 p-8 sm:p-16 mb-20 overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-accent/5 rounded-full blur-[90px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[200px] h-[200px] bg-blue-950/20 rounded-full blur-[70px] pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center text-center space-y-6 max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-accent/8 border border-accent/25 text-accent shadow-[0_0_20px_rgba(212,175,55,0.15)] mb-2"
            >
              <FileText className="w-10 h-10" />
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-tight"
            >
              {language === "ar" ? (
                <>شروط <span className="text-gold-gradient">الاستخدام</span></>
              ) : (
                <>Terms of <span className="text-gold-gradient">Service</span></>
              )}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-slate-300 text-sm sm:text-base leading-relaxed"
            >
              {language === "ar"
                ? "شروط الاستخدام هذه تحكم طبيعة عمل أركان ديجيتال مع عملائها وشركائها. يرجى الاطلاع عليها لضمان علاقة عمل ناجحة."
                : "These terms of service govern how Arkan Digital conducts business with its clients and partners. Please read them to ensure a successful relationship."}
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="inline-flex items-center gap-2.5 px-4.5 py-2 rounded-full bg-[#0C1525]/80 border border-accent/20 text-xs font-bold text-slate-400"
            >
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
              {language === "ar" ? "آخر تحديث: يونيو 2026" : "Last updated: June 2026"}
            </motion.div>
          </div>
        </div>

        {/* Content Section Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 items-start">
          
          {/* Sticky Table of Contents Navigation */}
          <div className="lg:sticky lg:top-32 space-y-4">
            <div className="glass-panel border border-accent/15 rounded-3xl p-6 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-16 h-16 bg-accent/5 rounded-full blur-[40px] pointer-events-none" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-5 border-b border-accent/10 pb-3">
                {language === "ar" ? "فهرس الشروط" : "Terms Sections"}
              </h3>
              <nav className="space-y-2">
                {sections.map((sect) => (
                  <button
                    key={sect.id}
                    onClick={() => handleScrollTo(sect.id)}
                    className={`w-full flex items-center justify-between text-xs font-bold py-3 px-4 rounded-xl border transition-all duration-300 group cursor-pointer ${
                      activeSection === sect.id
                        ? "bg-accent/8 border-accent text-accent shadow-[0_0_12px_rgba(212,175,55,0.1)]"
                        : "bg-white/[0.01] border-white/5 text-slate-400 hover:text-white hover:border-accent/30"
                    }`}
                  >
                    <span>{language === "ar" ? sect.titleAr : sect.titleEn}</span>
                    <ArrowRight className={`w-3.5 h-3.5 transition-transform duration-300 ${
                      activeSection === sect.id ? "text-accent translate-x-0.5 rtl:-translate-x-0.5" : "opacity-0 -translate-x-1 rtl:translate-x-1 group-hover:opacity-100 group-hover:translate-x-0"
                    } ${isRtl ? "rotate-180" : ""}`} />
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Details Content Cards */}
          <div className="lg:col-span-3 space-y-10">
            {sections.map((sect, idx) => {
              const Icon = sect.icon;
              const title = language === "ar" ? sect.titleAr : sect.titleEn;
              const content = language === "ar" ? sect.contentAr : sect.contentEn;

              return (
                <div
                  key={sect.id}
                  id={sect.id}
                  className="glass-panel rounded-[2rem] border border-accent/10 hover:border-accent/20 hover:shadow-[0_15px_40px_rgba(212,175,55,0.04)] transition-all duration-500 overflow-hidden relative group/card"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-accent/[0.01] group-hover/card:bg-accent/[0.03] rounded-full blur-[50px] transition-colors duration-500 pointer-events-none" />

                  {/* Card Header */}
                  <div className="flex items-center justify-between p-6 sm:p-8 border-b border-accent/8 bg-accent/2">
                    <div className="flex items-center gap-4.5">
                      <div className="w-12 h-12 rounded-2xl bg-accent/8 border border-accent/20 flex items-center justify-center text-accent shrink-0 group-hover/card:scale-105 transition-transform duration-300">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h2 className="text-lg sm:text-xl font-bold text-white group-hover/card:text-accent transition-colors">
                        {title}
                      </h2>
                    </div>
                  </div>

                  {/* Card Content List */}
                  <div className="p-6 sm:p-8">
                    <ul className="space-y-5">
                      {content.map((item, iIdx) => (
                        <li
                          key={iIdx}
                          className="flex items-start gap-4 text-start"
                        >
                          <span className="w-2 h-2 rounded-full bg-accent mt-2 shrink-0 shadow-[0_0_8px_rgba(212,175,55,0.6)]" />
                          <span className="text-slate-350 text-sm leading-relaxed font-light">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}

            {/* Luxurious Contact Strategy CTA */}
            <div className="relative glass-panel rounded-[2.5rem] border border-accent/25 p-8 sm:p-12 text-center space-y-6 overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.06),transparent_70%)] pointer-events-none" />
              
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-accent/8 border border-accent/20 text-accent mb-2">
                <FileText className="w-7 h-7" />
              </div>

              <h3 className="text-2xl font-bold text-white">
                {language === "ar" ? "هل لديك استفسار بخصوص هذه الشروط؟" : "Have Any Questions About Our Terms?"}
              </h3>
              
              <p className="text-slate-400 text-sm max-w-lg mx-auto leading-relaxed">
                {language === "ar"
                  ? "تواصل مع الإدارة القانونية لدينا لأي استفسارات أو لتوقيع عقود الخدمة والاتفاقيات المخصصة لشركتك."
                  : "Connect with our legal and contracts department to discuss customized service level agreements (SLAs)."}
              </p>

              <div className="pt-2">
                <a
                  href="mailto:arkan.dijital26@gmail.com"
                  className="inline-flex items-center gap-3 bg-gold-gradient hover:opacity-95 text-[#090D1A] font-black text-sm px-10 py-4 rounded-full shadow-[0_4px_20px_rgba(212,175,55,0.25)] hover:shadow-[0_4px_30px_rgba(212,175,55,0.55)] transition-all duration-300 hover:scale-102"
                >
                  <Mail className="w-4 h-4" />
                  <span>arkan.dijital26@gmail.com</span>
                </a>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
