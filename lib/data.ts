export interface PricingPackage {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  isPopular?: boolean;
  ctaText: string;
  whatsappMessage: string;
}

export const ARABIC_PACKAGES: Record<string, {
  name: string;
  description: string;
  features: string[];
  ctaText?: string;
}> = {
  // Ads Category
  "Starter Ads": {
    name: "باقة البداية للإعلانات",
    description: "مناسبة للمشاريع الصغيرة والراغبين في تجربة الإعلانات الممولة.",
    features: [
      "إنشاء وإعداد الحملة الإعلانية بالكامل",
      "تصميم إعلان احترافي واحد",
      "كتابة محتوى تسويقي إعلاني جذاب ومؤثر",
      "استهداف دقيق جداً (المدينة، الدولة، العمر، الجنس، الاهتمامات)",
      "متابعة مستمرة لأداء الحملة الإعلانية",
      "تقرير ملخص ومختصر للنتائج بعد انتهاء الإعلان"
    ],
    ctaText: "ابدأ بباقة البداية"
  },
  "Growth Ads": {
    name: "باقة النمو للإعلانات",
    description: "لزيادة الوصول وتحقيق تفاعل أكبر مع الجمهور المستهدف وتوسيع المبيعات.",
    features: [
      "إدارة احترافية للحملة الإعلانية بالكامل",
      "تصميم إعلان احترافي مبتكر وجذاب",
      "كتابة نسخة إعلانية تسويقية احترافية",
      "استهداف دقيق ومتقدم للجمهور المهتم فعلياً",
      "تحسين أداء الحملة الإعلانية أثناء التشغيل لتقليل التكلفة",
      "متابعة مستمرة للنتائج بشكل دوري",
      "تقرير أداء تفصيلي مع توصيات علمية للتحسين"
    ],
    ctaText: "اختر باقة النمو"
  },
  "Pro Ads": {
    name: "باقة الاحتراف للإعلانات",
    description: "للشركات والمتاجر التي تبحث عن نتائج أفضل وتحقيق مبيعات وزيادة عملاء.",
    features: [
      "إدارة حملة إعلانية احترافية متكاملة طوال فترة الحملة",
      "تصاميم إعلانية مميزة تناسب علامتك التجارية",
      "كتابة محتوى تسويقي احترافي لحث الجمهور على الشراء",
      "استهداف متقدم وشامل حسب الاهتمامات والسلوكيات الرقمية",
      "إعادة استهداف العملاء المحتملين الذين تفاعلوا سابقاً (Retargeting)",
      "تحسين الحملة الإعلانية ومراقبتها بشكل يومي ومستمر",
      "تحليل دقيق ومفصل للنتائج ومؤشرات الأداء",
      "تقرير احترافي متكامل مع نصائح تطويرية"
    ],
    ctaText: "اختر باقة الاحتراف"
  },
  "Gold Ads": {
    name: "الباقة الذهبية للإعلانات",
    description: "حل متكامل لإدارة الحملات الإعلانية المتعددة وتحقيق أفضل أداء وعائد استثماري.",
    features: [
      "إدارة كاملة واحترافية للحملة الإعلانية والإنفاق",
      "إنشاء أكثر من إعلان واختبار الأداء والمقارنة بينها (A/B Testing)",
      "تصميمات احترافية متعددة ومبتكرة للإعلانات",
      "كتابة محتوى تسويقي وإعلاني عالي التأثير",
      "استهداف احترافي ومتقدم للغاية للجماهير",
      "اختبار جماهير مستهدفة متعددة للوصول للفئة الأفضل",
      "تحسين ومراقبة يومية مستمرة للحملات لتقليل سعر النقرة",
      "تحليل النتائج وأداء المنافسين في السوق للتميز",
      "تقرير تفصيلي شامل للأداء مع توصيات استراتيجية"
    ],
    ctaText: "احصل على الباقة الذهبية"
  },
  "Corporate Ads": {
    name: "باقة الشركات للإعلانات",
    description: "مخصصة للشركات والعلامات التجارية التي تحتاج إلى إدارة إعلانية متقدمة ومستمرة لنمو ضخم.",
    features: [
      "إدارة احترافية متكاملة لجميع الحملات الإعلانية والميزانيات",
      "استراتيجية إعلانية مخصصة متكاملة متوافقة مع أهداف الشركة",
      "إنشاء وإدارة عدة حملات إعلانية متزامنة على منصات مختلفة",
      "اختبار مستمر وتطوير دائم للإعلانات والجماهير (A/B Testing)",
      "نظام متقدم لإعادة استهداف العملاء وبناء جمهور مخصص",
      "تحسين ومراقبة يومية لحظية للحملات لتحقيق أعلى كفاءة",
      "تحليل تفصيلي للمنافسين وحركة السوق والاتجاهات",
      "تقارير أسبوعية تفصيلية واضحة ومباشرة",
      "جلسات استشارية تسويقية مستمرة طوال فترة الحملة",
      "متابعة وتحليل دائم لتحقيق أعلى عائد على الإنفاق الإعلاني (ROAS)"
    ],
    ctaText: "اطلب باقة الشركات"
  },
  // Social Category
  "Starter Social": {
    name: "الباقة الشهرية للسوشيال ميديا",
    description: "مناسبة للمشاريع الناشئة التي ترغب في بناء حضور احترافي على منصات التواصل الاجتماعي.",
    features: [
      "صناعة وإنتاج 15 فيديو ريلز (Reels) احترافي",
      "تصميم 30 منشوراً (Posts) بتصاميم إبداعية مميزة",
      "إعداد وتصميم 20 ستوري (Stories) تفاعلية ونشطة",
      "كتابة محتوى تسويقي جذاب واحترافي لكافة المنشورات",
      "تصاميم متناسقة تماماً مع الهوية البصرية للعلامة التجارية",
      "إدارة وإطلاق إعلان ممول واحد وتحديد الجمهور المستهدف",
      "متابعة الحساب والرد على الرسائل والتعليقات والتقارير الشهيرة"
    ],
    ctaText: "ابدأ بالباقة الشهرية"
  },
  "Growth Social": {
    name: "باقة النمو للسوشيال ميديا",
    description: "للشركات التي ترغب في زيادة الوصول والتفاعل وتحقيق نتائج مبيعات أفضل.",
    features: [
      "صناعة وإنتاج 20 فيديو ريلز (Reels) احترافي ومميز",
      "تصميم 40 منشوراً (Posts) إبداعياً للمنصات",
      "إعداد وتصميم 30 ستوري (Stories) تفاعلية شهرياً",
      "كتابة محتوى تسويقي واحترافي بأسلوب مقنع وجميل",
      "تصاميم احترافية متسقة تماماً مع الهوية البصرية للبراند",
      "إعداد خطة وجدول محتوى شهري منظم مسبقاً",
      "إدارة وإطلاق إعلانين ممولين وتحسين استهداف الجمهور",
      "متابعة دورية مستمرة للحساب مع تقرير تحليلي شهري شامل وتوصيات"
    ],
    ctaText: "اختر باقة النمو"
  },
  "Pro Social": {
    name: "باقة الاحتراف للسوشيال ميديا",
    description: "الخيار المثالي للعلامات التجارية التي تحتاج حضوراً قوياً واستراتيجية تسويق متكاملة.",
    features: [
      "صناعة وإنتاج 30 فيديو ريلز (Reels) احترافي عالي الجودة",
      "تصميم 60 منشوراً (Posts) مبتكراً وإبداعياً شهرياً",
      "إعداد وتصميم 45 ستوري (Stories) تفاعلية وجذابة للجمهور",
      "كتابة محتوى إبداعي وتسويقي احترافي متقدم للغاية",
      "تصاميم حصرية مبهرة وهوية بصرية موحدة متطورة",
      "وضع خطة محتوى تفصيلية واستراتيجية نشر يومية مدروسة",
      "إدارة وإطلاق 4 حملات إعلانية ممولة متكاملة وتحسين مستمر للنتائج",
      "متابعة لحظية ومستمرة للحسابات مع تقارير أسبوعية تفصيلية واستشارة تسويقية"
    ],
    ctaText: "احصل على باقة الاحتراف"
  },
  "Elite Social": {
    name: "الباقة المتكاملة للسوشيال ميديا",
    description: "حل متكامل لإدارة العلامة التجارية بالكامل وتحقيق أعلى مستويات الانتشار والمبيعات.",
    features: [
      "صناعة وإنتاج 40 فيديو ريلز (Reels) استثنائي بجودة فائقة",
      "تصميم 80 منشوراً (Posts) إبداعياً مبتكراً شهرياً",
      "إعداد وتصميم 60 ستوري (Stories) تفاعلية يومية",
      "كتابة محتوى تسويقي ونصوص إبداعية بأسلوب قصصي وتفاعلي عالي الجودة",
      "تصاميم متقدمة وحصرية جداً تسهم في تطوير الهوية البصرية وترقيتها",
      "خطة تسويق ومحتوى شهرية متكاملة مبنية على تحليل أداء السوق",
      "إدارة الحملات الإعلانية الممولة طوال الشهر مع اختبار وتحسين مستمر",
      "متابعة يومية لحظية للحسابات والرسائل والتعليقات والرد على العملاء",
      "تقارير أسبوعية وشهرية مفصلة واجتماعات دورية لتطوير الأداء"
    ],
    ctaText: "اطلب الباقة المتكاملة"
  },
  // Web Category
  "Starter Web": {
    name: "باقة البداية للمواقع",
    description: "خيارك الأفضل لتبدأ عملك وتثبت وجودك على شبكة الإنترنت بصفحة هبوط احترافية وسريعة.",
    features: [
      "تصميم صفحة هبوط واحدة (Landing Page) متكاملة ومحفزة للشراء",
      "تصميم متجاوب ومتسق تماماً مع الجوال والأجهزة اللوحية والكمبيوتر",
      "عرض خدماتك أو منتجاتك بشكل احترافي وجذاب ومنظم",
      "نموذج تواصل مباشر وبسيط لسهولة استقبال طلبات الزوار",
      "سرعة تحميل ممتازة لضمان أفضل تجربة للمستخدم وعدم خسارة الزوار",
      "ربط مباشر وسريع بحسابات التواصل الاجتماعي ورقم الواتساب الخاص بك",
      "تسليم سريع ومضمون للموقع خلال أيام قليلة فقط"
    ],
    ctaText: "اطلب موقع البداية"
  },
  "Growth Web": {
    name: "باقة النمو للمواقع",
    description: "للمشاريع الناشئة والشركات التي تبحث عن موقع تعريفي متكامل ومتعدد الصفحات.",
    features: [
      "موقع متكامل يصل إلى 5 صفحات رئيسية وفرعية",
      "تصميم عصري وجذاب ومخصص لخدماتك",
      "تحسين تجربة وواجهة المستخدم لسهولة التصفح",
      "نموذج اتصال متطور لجمع بيانات العملاء",
      "تهيئة أساسية لمحركات البحث (SEO)",
      "ربط كامل لمنصات التواصل الاجتماعي بالصفحات",
      "أداء قوي وسرعة استجابة عالية للموقع"
    ],
    ctaText: "اطلب موقع النمو"
  },
  "Business Web": {
    name: "باقة الأعمال للمواقع",
    description: "الموقع الأنسب للمتاجر الإلكترونية والشركات المتوسطة لزيادة المبيعات.",
    features: [
      "تصميم وتطوير موقع متكامل يصل إلى 10 صفحات",
      "تصميم مخصص بالكامل يعكس الهوية البصرية لعلامتك التجارية",
      "لوحة تحكم مبسطة لإدارة وإضافة المحتوى والخدمات",
      "صفحات تفصيلية منسقة لكل خدمة تقدمها",
      "تهيئة متطورة لمحركات البحث للظهور في النتائج الأولى",
      "ربط إحصائيات جوجل ومراقبة سلوك الزوار",
      "حماية أساسية للموقع وتأمين البيانات",
      "أداء فائق وسرعة تشغيل قياسية"
    ],
    ctaText: "اطلب موقع الأعمال"
  },
  "Pro Web": {
    name: "باقة الاحتراف للمواقع",
    description: "للشركات الكبرى والمشاريع المعقدة التي تحتاج لوظائف مخصصة ولوحة تحكم متكاملة.",
    features: [
      "موقع متكامل ومترابط احترافي بالكامل",
      "تصميم UI/UX حصري ومبتكر غير مكرر",
      "نظام إدارة محتوى كامل لإدارة كل أجزاء الموقع",
      "عدد صفحات غير محدود لتغطية كافة الأقسام",
      "تهيئة احترافية كاملة لمحركات البحث وكتابة أكواد متوافقة",
      "تأمين وحماية قوية للموقع ضد الثغرات والقرصنة",
      "تحسين شامل وسرعة فائقة تحت أحمال الزوار الكبيرة",
      "دعم فني وصيانة مجانية لمدة شهر بعد التسليم"
    ],
    ctaText: "اطلب موقع الاحتراف"
  },
  "Elite Web": {
    name: "الباقة النخبوية للمواقع",
    description: "الحل الرقمي الأقوى والأشمل للشركات الكبرى والعلامات التجارية الرائدة.",
    features: [
      "موقع إلكتروني أو متجر رقمي متكامل ومتقدم",
      "تصميم وتطوير برمجي خاص ومبتكر (Bespoke Development)",
      "لوحة تحكم متطورة ومخصصة لإدارة العمليات والمحتوى",
      "تفعيل متجر إلكتروني شامل مع سلة شراء متطورة",
      "نظام إدارة وتسيير متكامل للموقع والطلبات",
      "أقوى استراتيجيات التهيئة والتحسين لمحركات البحث",
      "ربط وتكامل بوابات الدفع الإلكتروني المتنوعة",
      "دعم فني وصيانة برمجية شاملة لمدة شهر كامل",
      "جلسات استشارية لتطوير وتوسيع المشروع باستمرار"
    ],
    ctaText: "اطلب الموقع النخبوي"
  }
};

export interface ServiceDetail {
  id: string;
  title: string;
  arabicTitle: string;
  shortDesc: string;
  fullDesc: string;
  benefits: string[];
  iconName: string;
  kpis: { value: string; label: string }[];
  methodology: { step: string; title: string; desc: string }[];
  faqs: { q: string; a: string }[];
}

export interface CaseStudy {
  id: string;
  title: string;
  category: string;
  client: string;
  challenge: string;
  solution: string;
  results: {
    label: string;
    value: string;
  }[];
  imagePrompt: string;
}

export const SERVICES: ServiceDetail[] = [
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    arabicTitle: "التسويق الرقمي",
    shortDesc: "Comprehensive digital growth campaigns that expand your brand reach and engage target audiences.",
    fullDesc: "We build tailored digital marketing campaigns designed to connect your brand with the right audience. Through continuous optimization, creative content creation, and data analytics, we ensure every marketing dollar contributes to your bottom line.",
    benefits: [
      "Targeted audience segmentation",
      "Multi-channel content strategies",
      "Conversion rate optimization (CRO)",
      "Detailed monthly analytics & reporting"
    ],
    iconName: "Megaphone",
    kpis: [
      { value: "+210%", label: "Conversion Rate" },
      { value: "-35%", label: "Cost Per Lead" },
      { value: "4.5x", label: "Average ROI" }
    ],
    methodology: [
      { step: "01", title: "Market Audit", desc: "We review your competitors, target personas, and current funnel leaks." },
      { step: "02", title: "Funnel Setup", desc: "Build landing pages, pixel integrations, and customer email drip-flows." },
      { step: "03", title: "Campaign Launch", desc: "Deploy optimized ad structures across platforms targeting high-intent leads." },
      { step: "04", title: "Data Scaling", desc: "Reallocate budgets toward highest-performing audience demographics." }
    ],
    faqs: [
      { q: "How long until we see marketing results?", a: "Most digital marketing campaigns begin gathering actionable conversion data within the first 14 days, with compounding results after 30-60 days." },
      { q: "Do you create all copy and creatives?", a: "Yes, our team drafts all marketing copies, graphics, video outlines, and landing pages for complete alignment." },
      { q: "Which platforms do you recommend?", a: "This depends entirely on your product. Meta works best for B2C, while Google Search & LinkedIn are optimal for B2B." }
    ]
  },
  {
    id: "paid-ads",
    title: "Paid Advertising",
    arabicTitle: "الإعلانات المدفوعة",
    shortDesc: "High-ROI paid campaigns across Google, Meta, Snapchat, and TikTok to drive instant leads.",
    fullDesc: "Maximize your advertising budget with hyper-targeted paid ads. We construct full-funnel acquisition campaigns, design high-converting ad creatives, and perform continuous A/B testing to lower customer acquisition costs.",
    benefits: [
      "Google Search & Display Ads",
      "Social Media Ads (Meta, TikTok, Snapchat)",
      "Retargeting and lookalike campaigns",
      "Direct lead generation and sales tracking"
    ],
    iconName: "TrendingUp",
    kpis: [
      { value: "5.4x", label: "Average ROAS" },
      { value: "-45%", label: "Customer Acquisition Cost" },
      { value: "12M+", label: "Leads Generated" }
    ],
    methodology: [
      { step: "01", title: "Account Audits", desc: "Audit past ad structures and tracking pixel integrations to identify wasted spend." },
      { step: "02", title: "Creative Setup", desc: "Produce high-converting video and image ad assets tailored to MENA audiences." },
      { step: "03", title: "Audience Target", desc: "Configure custom retargeting lists and high-intent lookalike audiences." },
      { step: "04", title: "Scaling Retainers", desc: "Scale successful ad-sets horizontally while keeping ad budgets efficient." }
    ],
    faqs: [
      { q: "What budget should we start with?", a: "We recommend starting with at least $1,500/month in ad spend to ensure platforms have enough data to optimize efficiently." },
      { q: "Is the ad budget included in your service fee?", a: "No, advertising budgets are billed directly to your corporate card by the ad platforms." },
      { q: "How often do we get reports?", a: "We provide live dashboards showing actual sales/leads in real-time, plus detailed weekly video reports." }
    ]
  },
  {
    id: "seo",
    title: "SEO Optimization",
    arabicTitle: "تحسين محركات البحث",
    shortDesc: "Dominate search engine results, drive organic traffic, and secure long-term digital growth.",
    fullDesc: "Get found by customers at the exact moment they search for your services. Our technical SEO audits, on-page optimization, and premium link-building strategies elevate your domain authority and organic rank.",
    benefits: [
      "In-depth keyword research",
      "Technical SEO & Core Web Vitals optimization",
      "High-quality content writing",
      "Local SEO & Google Maps optimization"
    ],
    iconName: "Search",
    kpis: [
      { value: "+340%", label: "Organic Visitors" },
      { value: "Top 3", label: "Google Rankings" },
      { value: "90+", label: "Lighthouse Performance" }
    ],
    methodology: [
      { step: "01", title: "Keywords Mapping", desc: "Find high-volume, low-difficulty search queries that your prospective clients use." },
      { step: "02", title: "Technical Fixes", desc: "Optimize site speeds, mobile responsiveness, and clean XML schema models." },
      { step: "03", title: "Content Engine", desc: "Deploy search-optimized blogs and service content targeting specific keywords." },
      { step: "04", title: "Domain Authority", desc: "Acquire high-quality backlinks from authoritative local websites to build ranking trust." }
    ],
    faqs: [
      { q: "How long does SEO take?", a: "SEO is a compounding long-term investment. Organic ranks usually improve significantly within 3 to 6 months." },
      { q: "Do you guarantee page 1 ranking?", a: "No ethical agency guarantees page 1 rankings due to Google algorithm updates, but our methodologies consistently deliver page 1 slots for target keywords." },
      { q: "Will we need to rewrite our pages?", a: "We handle all on-page optimizations and rewrite metadata/headings for you, requiring no dev effort from your team." }
    ]
  },
  {
    id: "web-development",
    title: "Web Development",
    arabicTitle: "تطوير المواقع والمنصات",
    shortDesc: "Premium, ultra-fast, and custom-designed Next.js websites built to convert visitors into clients.",
    fullDesc: "We build world-class web experiences using cutting-edge frameworks like Next.js and Tailwind CSS. Every website is engineered for speed, search-engine visibility, responsive design, and seamless user interaction.",
    benefits: [
      "Custom UI/UX designs (Stripe/HubSpot level)",
      "Next.js App Router & React high-performance architecture",
      "Mobile-first responsive layouts",
      "Secure backend integrations & CMS systems"
    ],
    iconName: "Code",
    kpis: [
      { value: "< 1.2s", label: "Page Load Time" },
      { value: "+85%", label: "Mobile Usability" },
      { value: "100%", label: "React Correctness" }
    ],
    methodology: [
      { step: "01", title: "UX Wireframes", desc: "Map navigation structures and user flows focusing entirely on conversions." },
      { step: "02", title: "Visual Mockup", desc: "Develop high-end, premium dark-mode graphic designs with gold accent colors." },
      { step: "03", title: "React Coding", desc: "Program responsive React structures utilizing Next.js, Typescript, and Tailwind CSS." },
      { step: "04", title: "Deployment", desc: "Publish to Vercel/AWS cloud instances with optimized content delivery network (CDN) nodes." }
    ],
    faqs: [
      { q: "Why do you use Next.js instead of WordPress?", a: "Next.js offers near-instant load speeds, exceptional SEO capabilities, custom UI control, and bulletproof security, unlike traditional WordPress templates." },
      { q: "Do you provide hosting?", a: "Yes, we set up secure, automated hosting on modern cloud structures like Vercel, AWS, or Netlify." },
      { q: "Can we edit website content ourselves?", a: "Absolutely. We integrate easy-to-use headless CMS tools (like Sanity/Prismic) so you can update blogs and portfolios without touching code." }
    ]
  },
  {
    id: "branding",
    title: "Branding & Identity",
    arabicTitle: "الهوية البصرية والبراندنج",
    shortDesc: "Craft a premium visual identity that commands trust, authority, and industry leadership.",
    fullDesc: "Your brand is more than a logo—it is the reputation of your business. We design elegant, cohesive visual identities, brand guidelines, and design systems that establish trust and leave a lasting impression.",
    benefits: [
      "Logo design & typography systems",
      "Color theory and brand styling books",
      "Corporate presentation & marketing templates",
      "Cohesive social media layout design"
    ],
    iconName: "Layers",
    kpis: [
      { value: "100%", label: "Brand Consistency" },
      { value: "Top 1%", label: "MENA Visuals" },
      { value: "Global", label: "Standard Identity" }
    ],
    methodology: [
      { step: "01", title: "Identity Research", desc: "Analyze competitor branding and map color psychology for your industry." },
      { step: "02", title: "Logo Concepts", desc: "Create multiple corporate logo marks focusing on symbolism and typography." },
      { step: "03", title: "Guidelines Deck", desc: "Compile full typography, grid, icon styling, and color codes into a brand book." },
      { step: "04", title: "Collateral Design", desc: "Produce visual assets for corporate documents, packaging, and social grids." }
    ],
    faqs: [
      { q: "What files do we receive?", a: "You receive all design files in print-ready and digital formats (Vector, SVG, PDF, PNG) along with font assets." },
      { q: "How long does branding take?", a: "A complete corporate identity package takes 3 to 5 weeks from research to final guidelines delivery." },
      { q: "Can we protect the logo legally?", a: "Yes, all our designs are 100% custom and original, allowing you to easily register trademark rights with the Ministry of Commerce." }
    ]
  },
  {
    id: "consulting",
    title: "Strategy Consulting",
    arabicTitle: "الاستشارات والاستراتيجية",
    shortDesc: "Data-driven marketing and technology roadmaps to scale your operations and double ROI.",
    fullDesc: "Navigate the digital space with clarity. We act as your fractional CMO, analyzing your market competitors, refining your sales funnels, and building a structured roadmap to accelerate business growth.",
    benefits: [
      "Market and competitor analysis",
      "Full-funnel marketing strategy development",
      "Marketing tech-stack integration",
      "Regular strategic alignment sessions"
    ],
    iconName: "Briefcase",
    kpis: [
      { value: "4.2x", label: "Average Growth Scale" },
      { value: "-25%", label: "Operations Cost" },
      { value: "24/7", label: "Strategic Advisory" }
    ],
    methodology: [
      { step: "01", title: "Business Audit", desc: "Inspect current sales figures, customer acquisition costs, and tech stacks." },
      { step: "02", title: "Competitor Intel", desc: "Reverse engineer your competitors' traffic sources and pricing grids." },
      { step: "03", title: "Funnel Planning", desc: "Map out ideal onboarding pipelines and CRM integrations to retain clients." },
      { step: "04", title: "Execution Map", desc: "Deliver a structured, weekly roadmap that your internal teams or we can execute." }
    ],
    faqs: [
      { q: "What does fractional CMO consulting mean?", a: "It means you gain access to an experienced Chief Marketing Officer to guide your team and marketing budgets without the cost of a full-time executive." },
      { q: "How are consultations conducted?", a: "We run strategy calls via Zoom or Google Meet, backed by detailed Notion sheets and whiteboard pipelines." },
      { q: "Is consulting a long term commitment?", a: "No, we offer quick 1-day workshops as well as rolling monthly advisory retainers." }
    ]
  }
];

export const PRICING_PACKAGES = {
  ads: [
    {
      name: "Starter Ads",
      price: "100 ₪",
      period: "",
      description: "Ideal for small businesses and first-time advertisers.",
      features: [
        "1 Ad Campaign Setup",
        "Professional Audience Targeting",
        "Ad Copy & Creative Concept Writing",
        "5-Day Campaign Monitoring",
        "Brief Performance Report"
      ],
      isPopular: false,
      ctaText: "Start with Starter Ads",
      whatsappMessage: "مرحباً أركان ديجيتال، أنا مهتم بـ 'باقة البداية للإعلانات' بـ 100 شيكل. أرجو التواصل معي."
    },
    {
      name: "Growth Ads",
      price: "200 ₪",
      period: "",
      description: "Grow your customer base with clear, measurable results.",
      features: [
        "Up to 2 Ad Campaigns",
        "Professional Audience Targeting",
        "Campaign Optimization During Runtime",
        "A/B Testing (Multiple Ad Versions)",
        "7-Day Follow-Up Monitoring",
        "Results Report & Recommendations"
      ],
      isPopular: false,
      ctaText: "Choose Growth Ads",
      whatsappMessage: "مرحباً أركان ديجيتال، أنا مهتم بـ 'باقة النمو للإعلانات' بـ 200 شيكل. أرجو التواصل معي."
    },
    {
      name: "Pro Ads",
      price: "350 ₪",
      period: "",
      description: "For businesses looking for better results and client acquisition.",
      features: [
        "Full Professional Campaign Management",
        "Creative Ad Designs",
        "Professional Marketing Copywriting",
        "Advanced Targeting (Interests & Behavior)",
        "Retargeting of Potential Customers",
        "Continuous Performance Optimization",
        "Detailed Performance Analysis & Reports"
      ],
      isPopular: true,
      ctaText: "Choose Pro Ads",
      whatsappMessage: "مرحباً أركان ديجيتال، أنا مهتم بـ 'باقة الاحتراف للإعلانات' بـ 350 شيكل. أرجو التواصل معي."
    },
    {
      name: "Gold Ads",
      price: "500 ₪",
      period: "",
      description: "Full management solution for advertising campaigns.",
      features: [
        "Complete Advertising Campaign Management",
        "Create Multiple Ads & Test Performance",
        "Multiple Professional Ad Designs",
        "Professional Marketing Copywriting",
        "Advanced Targeting & Multi-Audience Testing",
        "Daily Performance Optimization",
        "Competitor & Results Analysis",
        "Detailed Report with Recommendations"
      ],
      isPopular: false,
      ctaText: "Get Gold Ads",
      whatsappMessage: "مرحباً أركان ديجيتال، أنا مهتم بـ 'الباقة الذهبية للإعلانات' بـ 500 شيكل. أرجو التواصل معي."
    },
    {
      name: "Corporate Ads",
      price: "750 ₪",
      period: "",
      description: "For corporate brands needing advanced, continuous advertising.",
      features: [
        "Full Corporate Campaign Management",
        "Custom Advertising Strategy",
        "Manage Multiple Campaigns Simultaneously",
        "Continuous Ad & Audience Testing",
        "Advanced Retargeting & Optimization",
        "Competitor & Market Analysis",
        "Weekly Detailed Reports",
        "Consultations Throughout Campaign",
        "Maximized ROAS Optimization"
      ],
      isPopular: false,
      ctaText: "Get Corporate Ads",
      whatsappMessage: "مرحباً أركان ديجيتال، أنا مهتم بـ 'باقة الشركات للإعلانات' بـ 750 شيكل. أرجو التواصل معي."
    }
  ] as PricingPackage[],
  social: [
    {
      name: "Starter Social",
      price: "$225",
      period: "/month",
      description: "Ideal for startups building a professional presence.",
      features: [
        "15 Professional Reels",
        "30 Creative Designed Posts",
        "20 Interactive Stories",
        "Professional Marketing Copywriting",
        "Brand Identity Matching Layouts",
        "1 Paid Ad Campaign Management",
        "Weekly Account Monitoring & Monthly Report"
      ],
      isPopular: false,
      ctaText: "Get Starter Social",
      whatsappMessage: "مرحباً أركان ديجيتال، أنا مهتم بـ 'الباقة الشهرية لسوشيال ميديا' بـ 225$. أرجو التواصل معي."
    },
    {
      name: "Growth Social",
      price: "$325",
      period: "/month",
      description: "Boost reach, engagement, and conversion results.",
      features: [
        "20 Professional Reels",
        "40 Posts per Month",
        "30 Stories per Month",
        "Professional Marketing Copywriting",
        "Consistent Visual Brand Identity",
        "Monthly Content Plan",
        "2 Paid Ad Campaigns Management",
        "Periodic Account Monitoring & Monthly Report"
      ],
      isPopular: false,
      ctaText: "Choose Growth Social",
      whatsappMessage: "مرحباً أركان ديجيتال، أنا مهتم بـ 'باقة النمو لسوشيال ميديا' بـ 325$. أرجو التواصل معي."
    },
    {
      name: "Pro Social",
      price: "$450",
      period: "/month",
      description: "Ideal for brands wanting a powerful presence and strategy.",
      features: [
        "30 Professional Reels",
        "60 Posts per Month",
        "45 Stories per Month",
        "Professional Marketing Copywriting",
        "Creative Designs & Unified Identity",
        "Monthly Content Plan & Strategy",
        "4 Paid Ad Campaigns Management",
        "Constant Monitoring & Weekly Reports"
      ],
      isPopular: true,
      ctaText: "Get Pro Social",
      whatsappMessage: "مرحباً أركان ديجيتال، أنا مهتم بـ 'باقة الاحتراف لسوشيال ميديا' بـ 450$. أرجو التواصل معي."
    },
    {
      name: "Elite Social",
      price: "$650",
      period: "/month",
      description: "Complete brand management and ultimate growth.",
      features: [
        "40 Professional Reels",
        "80 Posts per Month",
        "60 Stories per Month",
        "Advanced Creative Designs",
        "Visual Brand Identity Building",
        "Complete Marketing & Content Strategy",
        "Continuous Paid Ads Management",
        "Daily Monitoring & Weekly Reports"
      ],
      isPopular: false,
      ctaText: "Get Elite Social",
      whatsappMessage: "مرحباً أركان ديجيتال، أنا مهتم بـ 'الباقة المتكاملة لسوشيال ميديا' بـ 650$. أرجو التواصل معي."
    }
  ] as PricingPackage[],
  web: [
    {
      name: "Starter Web",
      price: "$199",
      period: "One-time",
      description: "Ideal for individuals and small businesses getting online.",
      features: [
        "1-Page Landing Page Design",
        "Professional Responsive Design (Mobile + Desktop)",
        "Services or Product Showcase",
        "Simple Contact Form",
        "Fast Loading Speed",
        "WhatsApp & Social Media Integration",
        "Quick Delivery in a Few Days"
      ],
      isPopular: false,
      ctaText: "Order Starter Website",
      whatsappMessage: "مرحباً أركان ديجيتال، أنا مهتم بـ 'باقة البداية لتصميم المواقع' بـ 199$. أرجو التواصل معي."
    },
    {
      name: "Growth Web",
      price: "$349",
      period: "One-time",
      description: "For startups and small online stores.",
      features: [
        "Up to 5 Pages (Home, Services, About, Contact, Portfolio)",
        "Professional Full Design",
        "UI/UX Experience Optimization",
        "Advanced Contact Form",
        "Basic SEO Optimization",
        "Social Media Integration",
        "Enhanced Performance & Speed"
      ],
      isPopular: false,
      ctaText: "Order Growth Website",
      whatsappMessage: "مرحباً أركان ديجيتال، أنا مهتم بـ 'باقة النمو لتصميم المواقع' بـ 349$. أرجو التواصل معي."
    },
    {
      name: "Business Web",
      price: "$599",
      period: "One-time",
      description: "For e-commerce stores and mid-size businesses.",
      features: [
        "Up to 10 Pages",
        "Custom Design to Match Your Brand Identity",
        "Optional Simple Content Management Panel",
        "Detailed Service Pages",
        "Advanced SEO Optimization",
        "Google Analytics Integration",
        "Basic Website Security",
        "High Performance & Excellent Speed"
      ],
      isPopular: true,
      ctaText: "Order Business Website",
      whatsappMessage: "مرحباً أركان ديجيتال، أنا مهتم بـ 'باقة الأعمال لتصميم المواقع' بـ 599$. أرجو التواصل معي."
    },
    {
      name: "Pro Web",
      price: "$999",
      period: "One-time",
      description: "For large projects and professional companies.",
      features: [
        "Full Professional Integrated Website",
        "Fully Custom UI/UX Design",
        "Content Management System (CMS)",
        "Unlimited Pages (As Needed)",
        "Advanced Professional SEO",
        "Strong Website Security",
        "High Performance Optimization",
        "1 Month Technical Support"
      ],
      isPopular: false,
      ctaText: "Order Pro Website",
      whatsappMessage: "مرحباً أركان ديجيتال، أنا مهتم بـ 'باقة الاحتراف لتصميم المواقع' بـ 999$. أرجو التواصل معي."
    },
    {
      name: "Elite Web",
      price: "$1499",
      period: "One-time",
      description: "Complete digital solution for companies and brands.",
      features: [
        "Full Website (Commercial, Company, or Store)",
        "Fully Custom Design & Development",
        "Advanced Control Panel",
        "Optional E-Commerce Store",
        "Complete Management System",
        "Powerful Professional SEO",
        "Payment Gateway Integration (On Request)",
        "1 Month Full Support & Maintenance",
        "Project Development Consultations"
      ],
      isPopular: false,
      ctaText: "Order Elite Website",
      whatsappMessage: "مرحباً أركان ديجيتال، أنا مهتم بـ 'الباقة المتكاملة لتصميم المواقع' بـ 1499$. أرجو التواصل معي."
    }
  ] as PricingPackage[]
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "case-ecom",
    title: "How We Scaled a Premium Perfume Brand by 310% in 4 Months",
    category: "Paid Advertising & CRO",
    client: "Al-Ghalia Perfumes",
    challenge: "High cost-per-purchase on Meta ads and poor checkout flow conversion rates.",
    solution: "Re-structured the advertising funnel into cold/warm/hot segments, integrated Meta Pixel & Conversions API correctly, and designed a streamlined 1-page checkout experience in Next.js.",
    results: [
      { label: "Sales Increase", value: "+310%" },
      { label: "ROAS (Return on Ad Spend)", value: "5.4x" },
      { label: "Cost Per Acquisition", value: "-42%" }
    ],
    imagePrompt: "Luxury perfume bottle, dark background, premium lighting, gold particles around, elegant"
  },
  {
    id: "case-realestate",
    title: "Generating $15M in Qualified Real Estate Leads in Dubai",
    category: "Paid Advertising & SEO",
    client: "Arz Real Estate Group",
    challenge: "Flooded with low-quality leads from generic forms; ranking poorly on local searches.",
    solution: "Built a customized interactive property finder widget that filtered lead interest, paired with hyper-targeted Google Search Ads and local SEO optimization.",
    results: [
      { label: "Qualified Leads", value: "1,200+" },
      { label: "Closed Value", value: "$15M+" },
      { label: "Cost per Lead", value: "-28%" }
    ],
    imagePrompt: "Modern Dubai skyscraper, golden hour lighting, luxury real estate concept"
  },
  {
    id: "case-saas",
    title: "SEO Strategy that Propelled a FinTech SaaS to 100k Monthly Organic Visitors",
    category: "SEO & Content Marketing",
    client: "PayFlow Arabia",
    challenge: "Struggling to acquire clients organically in a crowded, high-CPC fintech sector.",
    solution: "Developed an authoritative hub-and-spoke content cluster in Arabic and English, targeting high-intent long-tail financial search queries.",
    results: [
      { label: "Organic Visitors", value: "100k/mo" },
      { label: "Domain Authority", value: "from 12 to 47" },
      { label: "Organic Signups", value: "+215%" }
    ],
    imagePrompt: "Futuristic digital tablet with financial analytics and graphs, sleek navy interface with gold highlights"
  }
];

export const AGENCY_STATS = [
  { value: "450M+", label: "Ad Impressions Managed" },
  { value: "150+", label: "Successful Projects" },
  { value: "3.8x", label: "Average Campaign ROAS" },
  { value: "98%", label: "Client Retention Rate" }
];

export const AGENCY_VALUES = [
  {
    title: "Professionalism",
    arabic: "المهنية والالتزام",
    desc: "We adhere to the highest industry standards, delivering punctually and communicating with absolute clarity."
  },
  {
    title: "Innovation",
    arabic: "الابتكار المستمر",
    desc: "We utilize advanced tech stacks (like Next.js) and proprietary marketing tools to stay ahead of the curve."
  },
  {
    title: "Transparency",
    arabic: "الشفافية الكاملة",
    desc: "Complete visibility into your ad accounts, direct dashboards, and raw data with zero hidden fees."
  },
  {
    title: "Quality",
    arabic: "الجودة الفائقة",
    desc: "Every design, line of code, and ad copy is crafted by top-tier talent matching international standards."
  },
  {
    title: "Results",
    arabic: "التركيز على النتائج",
    desc: "We measure success in revenue, sales, and ROI—not likes or cosmetic traffic statistics."
  },
  {
    title: "Long-term Partnerships",
    arabic: "شراكات طويلة الأجل",
    desc: "We build relationships that scale, acting as your integrated digital partner rather than a vendor."
  }
];

export const CONTACT_INFO = {
  whatsapp: "https://wa.me/972599299812",
  whatsappNumber: "+972 599 299 812",
  email: "arkan.dijital26@gmail.com",
  phone: "0599299812",
  address: "Palestine",
  workingHours: "Saturday - Thursday: 9:00 AM - 6:00 PM",
  web3formsKey: "8c4e58d3-9ad9-4c88-a54c-7ad944c7b106" // Put Web3Forms access key here to receive messages directly on Gmail
};
