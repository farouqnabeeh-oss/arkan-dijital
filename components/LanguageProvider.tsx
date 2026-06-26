"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type Language = "en" | "ar";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isRtl: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Core translation dictionaries
const dictionary: Record<Language, Record<string, string>> = {
  en: {
    // Navbar
    nav_home: "Home",
    nav_services: "Services",
    nav_agency: "Agency",
    nav_contact: "Contact",
    nav_start_project: "Start Project",
    nav_all_services: "All Services",
    nav_explore_expertise: "Our Core Expertise",
    nav_about: "About Us",
    nav_pricing: "Packages",
    nav_portfolio: "Case Studies",

    // Footer
    foot_desc: "We design and execute elite digital marketing campaigns and bespoke engineering systems that scale brands globally. Authorized digital partner.",
    foot_subscribe_title: "Instant Strategy Request",
    foot_subscribe_desc: "Submit your email to receive our corporate portfolio & booking link:",
    foot_subscribe_placeholder: "Enter company email...",
    foot_subscribe_success: "Thank you! We've dispatched our portfolio package.",
    foot_nav: "Direct Nav",
    foot_services: "Services",
    foot_hq: "HQ Details",
    foot_accreditation: "Accreditations",
    foot_rights: "Arkan Digital. All rights reserved. Registered under Saudi Ministry of Commerce.",
    foot_privacy: "Privacy Policy",
    foot_terms: "Terms of Service",
    foot_lang: "Language",

    // Home Page
    hero_badge: "High-Performance Marketing & Tech Agency",
    hero_title_1: "Building Brands.",
    hero_title_2: "Driving Growth.",
    hero_subtext: "We design premium digital marketing systems and high-speed tech solutions that turn traffic into revenue and clicks into clients.",
    hero_cta_project: "Start Your Project",
    hero_cta_whatsapp: "WhatsApp Contact",
    stats_impressions: "Ad Impressions Managed",
    stats_projects: "Successful Projects",
    stats_roas: "Average Campaign ROAS",
    stats_retention: "Client Retention Rate",
    services_tag: "What We Excel At",
    services_title: "Elite Digital Solutions",
    services_desc: "A comprehensive suite of growth-driven services to elevate your brand presence and market share.",
    services_cta_view_all: "View All Services",
    why_tag: "Why Arkan Digital",
    why_title: "Data-Driven Marketing Engineered for ROI",
    why_desc: "Unlike traditional advertising firms, we focus entirely on business math. We monitor cash collections, profit margins, and customer lifetime value (LTV) to build growth programs that scale sustainably.",
    why_feat1_title: "Data-driven strategies",
    why_feat1_desc: "Decisions made on clean analytical insight, not intuition.",
    why_feat2_title: "High ROI campaigns",
    why_feat2_desc: "Aggressive customer acquisition optimized for conversion values.",
    why_feat3_title: "Full funnel marketing",
    why_feat3_desc: "Retention and acquisition strategies combined seamlessly.",
    why_feat4_title: "Transparent reporting",
    why_feat4_desc: "Direct live metrics dashboards with zero hidden data details.",
    why_quote: "Our core mission is converting clicks into revenue. We treat our clients' budgets as our own.",
    why_quote_author: "Arkan Management Board",
    why_quote_loc: "Palestine",
    portfolio_tag: "Our Track Record",
    portfolio_title: "Case Studies & Client Wins",
    portfolio_desc: "Real metrics from real businesses. Read how we scaled operations across various verticals.",
    portfolio_cta_view_all: "Browse All Case Studies",
    final_cta_title: "Ready to Multiply Your Brand Growth?",
    final_cta_desc: "Don't leave your sales to chance. Let's build a customized campaign framework to attract, convert, and retain high-value customers.",
    final_cta_whatsapp: "Start Chat on WhatsApp",
    final_cta_consult: "Request Free Consultation",

    // Pricing Page
    pricing_tag: "Growth Retainers",
    pricing_title: "Plans for Every Scaling Tier",
    pricing_desc: "Choose the plan that suits your goals. High-impact execution with absolute transparency.",
    pricing_notice_title: "Important Budget Notice",
    pricing_notice_desc: "Please note: Advertising spend budgets are NOT included in our agency management packages. Ad budget is billed directly to you by the respective platforms.",
    calc_tag: "Lead Estimator",
    calc_title: "Interactive Budget Calculator",
    calc_label_budget: "Planned Monthly Ad Budget (USD)",
    calc_label_industry: "Your Business Vertical",
    calc_recommended_plan: "Recommended Plan",
    calc_retainer: "Retainer Fee",
    calc_est_leads: "Est. Monthly Leads",
    calc_avg_roas: "Avg. Industry ROAS",
    calc_cta: "Verify Projections on WhatsApp",
    faq_title: "Frequently Asked Questions",

    // Contact Page
    contact_tag: "Get In Touch",
    contact_title: "Start Your Growth Journey",
    contact_desc: "Reach out to our specialists today. Let's discuss your marketing objectives and structure a roadmap to scale.",
    contact_hq_title: "Agency Contact Info",
    contact_email_us: "Email Us",
    contact_call_us: "Call Our Office",
    contact_headquarters: "Headquarters",
    contact_hours: "Business Hours",
    contact_wa_desc: "Prefer instant chatting? Reach out directly via WhatsApp for a fast reply from our team.",
    contact_wa_cta: "Start Instant WhatsApp Chat",
    contact_form_title: "Send a Message",
    contact_form_success_title: "Message Received!",
    contact_form_success_desc: "Thank you for contacting Arkan Digital. One of our digital growth consultants will review your request and get back to you within 24 hours.",
    contact_form_success_again: "Send another message",
    contact_label_name: "Your Name *",
    contact_label_email: "Email Address *",
    contact_label_phone: "Phone Number (Optional)",
    contact_label_service: "Interested Service",
    contact_label_msg: "Briefly describe your project goals *",
    contact_placeholder_name: "e.g. Ahmed Ali",
    contact_placeholder_email: "e.g. name@company.com",
    contact_placeholder_phone: "e.g. 0599299812",
    contact_placeholder_msg: "Share your current marketing bottlenecks, product details, and target budget...",
    contact_btn_send: "Send Growth Request",
    contact_btn_sending: "Sending Request...",

    // Service Detail dynamic page
    service_detail_badge: "High-Performance Solution",
    service_detail_metrics_title: "Audited Execution Metrics",
    service_detail_workflow_tag: "Our Workflow",
    service_detail_workflow_title: "Execution Framework",
    service_detail_workflow_desc: "We follow a strict 4-step framework to ensure accuracy, speed, and conversion results.",
    service_detail_get_title: "What You Get",
    service_detail_get_desc: "Arkan Digital provides premium, end-to-end deliverables. We do not use third-party templates. Every line of code and marketing strategy is fully bespoke.",
    service_detail_cta_title: "Scale Your Brand",
    service_detail_cta_desc: "Let's build a customized, high-converting framework to maximize your return on ad spend and platform metrics.",
    service_detail_cta_whatsapp: "Consult with our Advisor",
    service_detail_cta_contact: "Contact Strategy Board",

    // Portfolio Page
    portfolio_wins: "All Wins",
    portfolio_wins_ads: "Paid Ads & CRO",
    portfolio_wins_web: "Web Development",
    portfolio_wins_seo: "SEO & Growth",
    portfolio_card_challenge: "The Challenge",
    portfolio_card_solution: "The Solutions Deployed",
    portfolio_card_results: "Growth Deliverables",
    portfolio_card_cta_rep: "Replicate Strategy",
    portfolio_card_cta_dis: "Consult On Strategy",
    portfolio_nda: "100% Client NDA Compliant",
    portfolio_nda_desc: "We operate under strict Non-Disclosure Agreements for B2B tech and enterprise corporate clients. Some data sets are visually modified or generalized to respect client privacy.",

    // About Page
    about_timeline_title: "Our Journey & Milestones",
    about_timeline_desc: "How we scaled our operational footprints.",
    about_operating_title: "Operating Values",
    about_operating_desc: "Our code of ethics and delivery principles that guide daily development and targeting.",
    about_strategy_brief: "Want to schedule a strategic brief?",
    about_strategy_brief_desc: "Let's evaluate your brand funnels and see if our operational models match your current growth objectives.",
    about_strategy_brief_cta: "Connect with our Strategy Team"
  },
  ar: {
    // Navbar
    nav_home: "الرئيسية",
    nav_services: "خدماتنا",
    nav_agency: "الوكالة",
    nav_contact: "اتصل بنا",
    nav_start_project: "ابدأ مشروعك",
    nav_all_services: "جميع الخدمات",
    nav_explore_expertise: "مجالات خبرتنا الأساسية",
    nav_about: "من نحن",
    nav_pricing: "الباقات والأسعار",
    nav_portfolio: "دراسات الحالة",

    // Footer
    foot_desc: "نقوم بتصميم وتنفيذ حملات تسويق رقمي نخبوية وأنظمة برمجية مخصصة لتوسيع نطاق العلامات التجارية عالمياً. الشريك الرقمي المعتمد.",
    foot_subscribe_title: "طلب استراتيجية فوري",
    foot_subscribe_desc: "أدخل بريدك الإلكتروني للحصول على ملف أعمالنا ورابط الحجز مباشرة:",
    foot_subscribe_placeholder: "أدخل البريد الإلكتروني للشركة...",
    foot_subscribe_success: "شكراً لك! لقد أرسلنا ملف الأعمال إلى بريدك الوارد.",
    foot_nav: "روابط سريعة",
    foot_services: "الخدمات",
    foot_hq: "المقر الرئيسي",
    foot_accreditation: "الاعتمادات والشراكات",
    foot_rights: "أركان ديجيتال. جميع الحقوق محفوظة. مسجلة تحت وزارة التجارة والصناعة.",
    foot_privacy: "سياسة الخصوصية",
    foot_terms: "شروط الخدمة",
    foot_lang: "اللغة",

    // Home Page
    hero_badge: "وكالة تسويق وحلول برمجية عالية الأداء",
    hero_title_1: "نبني العلامات التجارية.",
    hero_title_2: "ونقود النمو.",
    hero_subtext: "نصمم أنظمة تسويق رقمي ممتازة وحلول برمجية فائقة السرعة تحول الزوار إلى عملاء فعليين والنقرات إلى أرباح.",
    hero_cta_project: "ابدأ مشروعك الآن",
    hero_cta_whatsapp: "تواصل عبر واتساب",
    stats_impressions: "الظهور الإعلاني المدار",
    stats_projects: "المشاريع الناجحة",
    stats_roas: "متوسط العائد الإعلاني ROAS",
    stats_retention: "نسبة الاحتفاظ بالعملاء",
    services_tag: "ما نتميز به",
    services_title: "حلول رقمية متكاملة",
    services_desc: "مجموعة شاملة من الخدمات المصممة لزيادة المبيعات والحصة السوقية لعلامتك التجارية.",
    services_cta_view_all: "عرض جميع الخدمات",
    why_tag: "لماذا أركان ديجيتال",
    why_title: "تسويق قائم على البيانات ومصمم للعائد الاستثماري",
    why_desc: "خلافاً لشركات الإعلانات التقليدية، نركز كلياً على لغة الأرقام والربحية. نراقب المبيعات وتكلفة الاستحواذ لنبني برامج نمو مستدامة.",
    why_feat1_title: "استراتيجيات قائمة على البيانات",
    why_feat1_desc: "قرارات مدروسة بناءً على تحليلات دقيقة وليس الحدس.",
    why_feat2_title: "حملات ذات عائد استثماري عالٍ",
    why_feat2_desc: "استقطاب مكثف للعملاء مع تحسين كامل لمعدل التحويل.",
    why_feat3_title: "تسويق متكامل القنوات",
    why_feat3_desc: "دمج استراتيجيات استقطاب العملاء والاحتفاظ بهم في نظام واحد.",
    why_feat4_title: "تقارير شفافة بالكامل",
    why_feat4_desc: "لوحات تحكم مباشرة للمبيعات والأرقام بدون بيانات مخفية.",
    why_quote: "مهمتنا الأساسية هي تحويل النقرات إلى أرباح حقيقية. نتعامل مع ميزانية عملائنا كأنها ميزانيتنا الخاصة.",
    why_quote_author: "مجلس إدارة أركان ديجيتال",
    why_quote_loc: "فلسطين",
    portfolio_tag: "سجل نجاحاتنا",
    portfolio_title: "دراسات حالة وأرقام حقيقية للعملاء",
    portfolio_desc: "نتائج موثقة ومثبتة. اقرأ كيف قمنا بتوسيع وتطوير أعمال شركائنا في مختلف القطاعات.",
    portfolio_cta_view_all: "تصفح جميع دراسات الحالة",
    final_cta_title: "هل أنت مستعد لمضاعفة نمو علامتك التجارية؟",
    final_cta_desc: "لا تترك مبيعاتك للصدفة. دعنا نضع إطار عمل مخصص لجذب وتحويل والاحتفاظ بالعملاء ذوي القيمة العالية.",
    final_cta_whatsapp: "ابدأ المحادثة عبر واتساب",
    final_cta_consult: "اطلب استشارة مجانية",

    // Pricing Page
    pricing_tag: "باقات النمو والتشغيل",
    pricing_title: "باقات تناسب جميع مراحل شركتك",
    pricing_desc: "اختر الباقة المناسبة لأهدافك. تنفيذ عالي الأداء مع شفافية مطلقة وتقارير يومية.",
    pricing_notice_title: "تنبيه هام بخصوص ميزانية الإعلانات",
    pricing_notice_desc: "يرجى العلم: ميزانيات الإنفاق الإعلاني غير مشمولة في باقات إدارة الوكالة لدينا. يتم دفع ميزانية الإعلانات مباشرة للمنصات (ميتا، جوجل، تيك توك، إلخ).",
    calc_tag: "حاسبة التكلفة والعملاء",
    calc_title: "الحاسبة التفاعلية لتقدير النتائج",
    calc_label_budget: "ميزانية الإعلانات الشهرية المخطط لها (بالدولار)",
    calc_label_industry: "مجال عمل شركتك",
    calc_recommended_plan: "الباقة الموصى بها",
    calc_retainer: "تكلفة إدارة الوكالة",
    calc_est_leads: "العملاء المحتملين المتوقعين",
    calc_avg_roas: "متوسط العائد المتوقع ROAS",
    calc_cta: "تحقق من التوقعات عبر واتساب",
    faq_title: "الأسئلة الشائعة",

    // Contact Page
    contact_tag: "تواصل معنا",
    contact_title: "ابدأ رحلة النمو اليوم",
    contact_desc: "تواصل مع خبرائنا الآن. دعنا نناقش أهدافك التسويقية ونضع خارطة طريق واضحة لتطوير أعمالك.",
    contact_hq_title: "معلومات الاتصال بالوكالة",
    contact_email_us: "راسلنا عبر البريد",
    contact_call_us: "اتصل بنا هاتفياً",
    contact_headquarters: "المقر الرئيسي",
    contact_hours: "ساعات العمل الرسمية",
    contact_wa_desc: "تفضل الدردشة الفورية؟ تواصل معنا مباشرة عبر واتساب للحصول على رد سريع من فريقنا.",
    contact_wa_cta: "ابدأ محادثة واتساب فورية",
    contact_form_title: "أرسل لنا رسالة",
    contact_form_success_title: "تم استلام رسالتك بنجاح!",
    contact_form_success_desc: "نشكرك على تواصلك مع أركان ديجيتال. سيقوم أحد مستشاري النمو لدينا بمراجعة طلبك والتواصل معك خلال 24 ساعة.",
    contact_form_success_again: "إرسال رسالة أخرى",
    contact_label_name: "الاسم الكامل *",
    contact_label_email: "البريد الإلكتروني *",
    contact_label_phone: "رقم الجوال (اختياري)",
    contact_label_service: "الخدمة المطلوبة",
    contact_label_msg: "اشرح لنا باختصار أهداف مشروعك *",
    contact_placeholder_name: "مثال: أحمد علي",
    contact_placeholder_email: "مثال: name@company.com",
    contact_placeholder_phone: "مثال: 0599299812",
    contact_placeholder_msg: "شاركنا بالتحديات التسويقية الحالية، تفاصيل منتجك، والميزانية المقدرة...",
    contact_btn_send: "أرسل طلب النمو",
    contact_btn_sending: "جاري إرسال الطلب...",

    // Service Detail dynamic page
    service_detail_badge: "حلول تسويقية وبرمجية متكاملة",
    service_detail_metrics_title: "مؤشرات أداء موثقة",
    service_detail_workflow_tag: "كيف نعمل",
    service_detail_workflow_title: "إطار عمل التنفيذ",
    service_detail_workflow_desc: "نتبع إطار عمل صارم من 4 خطوات لضمان الدقة والسرعة وتحقيق النتائج المطلوبة.",
    service_detail_get_title: "ما الذي ستحصل عليه",
    service_detail_get_desc: "تقدم أركان ديجيتال مخرجات متكاملة وعالية الجودة. نحن لا نستخدم قوالب جاهزة. كل سطر برمجيات أو خطة تسويقية مخصصة بالكامل لعملك.",
    service_detail_cta_title: "طور علامتك التجارية",
    service_detail_cta_desc: "دعنا نبني نظام تحويل مخصص لمضاعفة مبيعاتك ورفع قيمة العائد الاستثماري لإعلاناتك.",
    service_detail_cta_whatsapp: "تحدث مع مستشار النمو لدينا",
    service_detail_cta_contact: "تواصل مع مجلس الإدارة",

    // Portfolio Page
    portfolio_wins: "جميع المشاريع",
    portfolio_wins_ads: "الإعلانات المدفوعة وCRO",
    portfolio_wins_web: "تطوير المواقع والمنصات",
    portfolio_wins_seo: "SEO وتحسين محركات البحث",
    portfolio_card_challenge: "التحدي الرئيسي",
    portfolio_card_solution: "الاستراتيجية المطبقة",
    portfolio_card_results: "مؤشرات النمو المحققة",
    portfolio_card_cta_rep: "كرر هذه الاستراتيجية",
    portfolio_card_cta_dis: "ناقش الاستراتيجية معي",
    portfolio_nda: "التزام كامل باتفاقية حفظ السرية NDA",
    portfolio_nda_desc: "نعمل تحت اتفاقيات صارمة لحفظ سرية بيانات عملائنا من الشركات والمؤسسات. يتم تعديل أو تعميم بعض الأرقام والبيانات في العرض للحفاظ على الخصوصية.",

    // About Page
    about_timeline_title: "مسيرتنا وأبرز محطاتنا",
    about_timeline_desc: "كيف قمنا بتطوير وتوسيع نطاق عملياتنا.",
    about_operating_title: "قيمنا المهنية",
    about_operating_desc: "مبادئ العمل والتنفيذ التي تحكم برمجياتنا وإدارتنا للحملات الإعلانية يومياً.",
    about_strategy_brief: "هل ترغب في تحديد موعد لمراجعة استراتيجيتك؟",
    about_strategy_brief_desc: "دعنا نقيم قنوات مبيعاتك ونرى ما إذا كانت نماذج التشغيل لدينا تتوافق مع أهداف نمو شركتك الحالية.",
    about_strategy_brief_cta: "تواصل مع فريق الاستراتيجية لدينا"
  }
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("ar");
  const [mounted, setMounted] = useState(false);

  // Detect language ONCE on client mount — avoids hydration mismatch
  useEffect(() => {
    let resolvedLang: Language = "ar"; // default

    const savedLang = localStorage.getItem("arkan_lang") as Language;
    if (savedLang === "ar" || savedLang === "en") {
      resolvedLang = savedLang;
    } else {
      // Auto-detect from browser/device language
      const browserLang = navigator.language.split("-")[0];
      resolvedLang = browserLang === "ar" ? "ar" : "en";
    }

    setLanguageState(resolvedLang);
    setMounted(true);
  }, []);

  // Update DOM attributes whenever language changes (client only)
  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem("arkan_lang", language);
    const html = document.documentElement;
    html.lang = language;
    html.dir = language === "ar" ? "rtl" : "ltr";
    if (language === "ar") {
      html.classList.add("font-cairo");
      html.classList.remove("font-poppins");
    } else {
      html.classList.add("font-poppins");
      html.classList.remove("font-cairo");
    }
  }, [language, mounted]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = (key: string): string => {
    return dictionary[language][key] || dictionary["en"][key] || key;
  };

  const isRtl = language === "ar";

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRtl }}>
      <div
        dir={isRtl ? "rtl" : "ltr"}
        className="w-full h-full min-h-screen flex flex-col"
        suppressHydrationWarning
      >
        {children}
      </div>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
