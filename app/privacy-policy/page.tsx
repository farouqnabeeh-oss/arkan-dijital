"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Shield, ChevronRight, Lock, Eye, Database, Mail, Globe, UserCheck, AlertTriangle, ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { motion } from "framer-motion";

const sections = [
  {
    id: "info-collect",
    icon: Database,
    titleEn: "Information We Collect",
    titleAr: "المعلومات التي نجمعها",
    contentEn: [
      "Personal identification information (name, email address, phone number) submitted through our contact forms.",
      "Business information such as company name, website URL, and marketing goals shared during consultations.",
      "Technical data including IP addresses, browser type, device information, and pages visited via cookies and analytics tools.",
      "Communication records from emails, WhatsApp, or any direct messages sent to our team.",
    ],
    contentAr: [
      "معلومات التعريف الشخصية (الاسم، البريد الإلكتروني، رقم الهاتف) المقدمة من خلال نماذج الاتصال.",
      "المعلومات التجارية مثل اسم الشركة وعنوان الموقع الإلكتروني والأهداف التسويقية المشتركة أثناء الاستشارات.",
      "البيانات التقنية بما في ذلك عناوين IP ونوع المتصفح ومعلومات الجهاز والصفحات التي تمت زيارتها عبر ملفات تعريف الارتباط وأدوات التحليل.",
      "سجلات الاتصالات من رسائل البريد الإلكتروني أو WhatsApp أو أي رسائل مباشرة أرسلت إلى فريقنا.",
    ],
  },
  {
    id: "info-use",
    icon: Eye,
    titleEn: "How We Use Your Information",
    titleAr: "كيف نستخدم معلوماتك",
    contentEn: [
      "To respond to your inquiries and provide requested services, proposals, and digital marketing solutions.",
      "To send you relevant updates, marketing insights, and service announcements (you may unsubscribe at any time).",
      "To improve and optimize our website experience using aggregated, non-personally identifiable analytics data.",
      "To comply with legal obligations and protect the legitimate interests of Arkan Digital.",
    ],
    contentAr: [
      "للرد على استفساراتك وتقديم الخدمات والعروض وحلول التسويق الرقمي المطلوبة.",
      "لإرسال تحديثات ذات صلة ورؤى تسويقية وإعلانات الخدمة إليك (يمكنك إلغاء الاشتراك في أي وقت).",
      "لتحسين وتحسين تجربة موقعنا الإلكتروني باستخدام بيانات تحليلية مجمعة غير قابلة للتعريف الشخصي.",
      "للامتثال للالتزامات القانونية وحماية المصالح المشروعة لأركان ديجيتال.",
    ],
  },
  {
    id: "data-security",
    icon: Lock,
    titleEn: "Data Security & Protection",
    titleAr: "أمان البيانات وحمايتها",
    contentEn: [
      "All submitted data is transmitted over encrypted HTTPS connections and stored on secured cloud infrastructure.",
      "Access to client data is strictly limited to authorized Arkan Digital personnel on a need-to-know basis.",
      "We conduct regular security audits and use industry-standard encryption protocols to safeguard your information.",
      "In the event of a data breach, we will notify affected clients within 72 hours in accordance with applicable regulations.",
    ],
    contentAr: [
      "يتم إرسال جميع البيانات المقدمة عبر اتصالات HTTPS مشفرة وتخزينها على بنية تحتية سحابية مؤمنة.",
      "يقتصر الوصول إلى بيانات العميل بشكل صارم على موظفي أركان ديجيتال المعتمدين على أساس الحاجة إلى المعرفة.",
      "نجري عمليات تدقيق أمنية منتظمة ونستخدم بروتوكولات تشفير معيارية للصناعة لحماية معلوماتك.",
      "في حالة وقوع اختراق للبيانات، سنخطر العملاء المتأثرين في غضون 72 ساعة وفقاً للوائح المعمول بها.",
    ],
  },
  {
    id: "cookies",
    icon: Globe,
    titleEn: "Cookies & Tracking Technologies",
    titleAr: "ملفات تعريف الارتباط وتقنيات التتبع",
    contentEn: [
      "We use essential cookies to ensure core website functionality and session management.",
      "Analytics cookies (Google Analytics, Meta Pixel) help us understand user behavior and optimize campaign performance.",
      "You can disable non-essential cookies at any time through your browser settings without affecting core site functionality.",
      "We do not sell or share cookie data with third-party advertising networks outside of campaign management purposes.",
    ],
    contentAr: [
      "نستخدم ملفات تعريف الارتباط الأساسية لضمان وظائف الموقع الأساسية وإدارة الجلسة.",
      "تساعدنا ملفات تعريف الارتباط التحليلية (Google Analytics، Meta Pixel) على فهم سلوك المستخدم وتحسين أداء الحملة.",
      "يمكنك تعطيل ملفات تعريف الارتباط غير الأساسية في أي وقت من خلال إعدادات المتصفح دون التأثير على وظائف الموقع الأساسية.",
      "نحن لا نبيع أو نشارك بيانات ملفات تعريف الارتباط مع شبكات إعلانات خارجية خارج أغراض إدارة الحملات.",
    ],
  },
  {
    id: "user-rights",
    icon: UserCheck,
    titleEn: "Your Rights & Choices",
    titleAr: "حقوقك وخياراتك",
    contentEn: [
      "You have the right to access, correct, or delete any personal information we hold about you at any time.",
      "You may request a full copy of your data in a portable format by contacting us at arkan.dijital26@gmail.com.",
      "You can opt out of marketing communications by clicking 'unsubscribe' in any email or messaging us directly.",
      "For data deletion requests, we will process and confirm within 30 business days of receiving your verified request.",
    ],
    contentAr: [
      "لديك الحق في الوصول إلى أي معلومات شخصية نحتفظ بها عنك أو تصحيحها أو حذفها في أي وقت.",
      "يمكنك طلب نسخة كاملة من بياناتك بتنسيق محمول عن طريق التواصل معنا على arkan.dijital26@gmail.com.",
      "يمكنك إلغاء الاشتراك في الاتصالات التسويقية بالنقر فوق 'إلغاء الاشتراك' في أي بريد إلكتروني أو مراسلتنا مباشرة.",
      "بالنسبة لطلبات حذف البيانات، سنعالجها ونؤكدها في غضون 30 يوم عمل من استلام طلبك المُتحقق منه.",
    ],
  },
  {
    id: "third-party",
    icon: AlertTriangle,
    titleEn: "Third-Party Services",
    titleAr: "خدمات الطرف الثالث",
    contentEn: [
      "Our services may integrate with third-party platforms including Google Ads, Meta Business Suite, HubSpot, and Vercel hosting.",
      "Each third-party service operates under its own privacy policy, which we encourage you to review independently.",
      "We are not responsible for the privacy practices of external platforms linked from or integrated with our website.",
      "Client advertising accounts remain owned by the client; we operate with manager-level access only.",
    ],
    contentAr: [
      "قد تتكامل خدماتنا مع منصات خارجية بما في ذلك Google Ads وMeta Business Suite وHubSpot واستضافة Vercel.",
      "تعمل كل خدمة تابعة لجهة خارجية بموجب سياسة الخصوصية الخاصة بها، والتي نشجعك على مراجعتها بشكل مستقل.",
      "نحن لسنا مسؤولين عن ممارسات الخصوصية للمنصات الخارجية المرتبطة من موقعنا أو المدمجة معه.",
      "تبقى حسابات الإعلانات الخاصة بالعميل مملوكة للعميل؛ نحن نعمل بصلاحية وصول على مستوى المدير فقط.",
    ],
  },
];

export default function PrivacyPolicyPage() {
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
      <div className="absolute top-[10%] left-[5%] w-[500px] h-[500px] bg-accent/3 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-[40%] right-[5%] w-[450px] h-[450px] bg-accent/4 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[15%] w-[400px] h-[400px] bg-blue-900/5 rounded-full blur-[120px] pointer-events-none" />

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
            {language === "ar" ? "سياسة الخصوصية" : "Privacy Policy"}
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
              <Shield className="w-10 h-10" />
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-tight"
            >
              {language === "ar" ? (
                <>سياسة <span className="text-gold-gradient">الخصوصية</span></>
              ) : (
                <>Privacy <span className="text-gold-gradient">Policy</span></>
              )}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-slate-300 text-sm sm:text-base leading-relaxed"
            >
              {language === "ar"
                ? "ملتزمون بحماية خصوصيتك وضمان سرية بياناتك الشخصية والتجارية. نوضح هنا التزاماتنا وكيفية حماية بياناتك."
                : "We are committed to protecting your privacy and ensuring the security of your personal and business data. Here we explain our obligations and how we protect your information."}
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
                {language === "ar" ? "فهرس السياسة" : "Policy Sections"}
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
                    <span className="text-xs font-black text-accent/40 bg-accent/5 px-3 py-1.5 rounded-xl border border-accent/15">
                      0{idx + 1}
                    </span>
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
                <Mail className="w-7 h-7" />
              </div>

              <h3 className="text-2xl font-bold text-white">
                {language === "ar" ? "لديك أي استفسارات أو أسئلة؟" : "Have Any Questions About Privacy?"}
              </h3>
              
              <p className="text-slate-400 text-sm max-w-lg mx-auto leading-relaxed">
                {language === "ar"
                  ? "فريقنا متواجد دائماً للإجابة على تساؤلاتك وحماية حقوقك القانونية وحل أي إشكال بخصوص معالجة البيانات."
                  : "Our compliance team is ready to assist you with any legal, compliance, or data management queries."}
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
