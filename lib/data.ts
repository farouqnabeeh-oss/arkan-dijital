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
      "إنشاء وإعداد الحملة الإعلانية",
      "تصميم إعلان احترافي",
      "كتابة محتوى إعلاني جذاب",
      "استهداف دقيق حسب: المدينة أو الدولة، العمر، الجنس، الاهتمامات",
      "متابعة أداء الحملة",
      "تقرير مختصر بعد انتهاء الإعلان"
    ],
    ctaText: "ابدأ بباقة البداية"
  },
  "Growth Ads": {
    name: "باقة النمو للإعلانات",
    description: "لزيادة الوصول وتحقيق تفاعل أكبر مع الجمهور المستهدف.",
    features: [
      "إدارة احترافية للحملة",
      "تصميم إعلان احترافي",
      "كتابة نسخة إعلانية احترافية",
      "استهداف دقيق ومتقدم",
      "تحسين الحملة أثناء التشغيل",
      "متابعة النتائج بشكل دوري",
      "تقرير أداء مع توصيات للتحسين"
    ],
    ctaText: "اختر باقة النمو"
  },
  "Pro Ads": {
    name: "باقة الاحتراف للإعلانات",
    description: "للشركات والمتاجر التي تبحث عن نتائج أفضل وزيادة العملاء.",
    features: [
      "إدارة حملة احترافية كاملة",
      "تصميمات إعلانية مميزة",
      "كتابة محتوى تسويقي احترافي",
      "استهداف متقدم حسب الاهتمامات والسلوك",
      "إعادة استهداف العملاء المحتملين (عند توفر البيانات)",
      "تحسين الحملة بشكل مستمر",
      "تحليل النتائج",
      "تقرير احترافي شامل"
    ],
    ctaText: "اختر باقة الاحتراف"
  },
  "Gold Ads": {
    name: "الباقة الذهبية للإعلانات",
    description: "حل متكامل لإدارة الحملات الإعلانية وتحقيق أفضل أداء.",
    features: [
      "إدارة كاملة للحملة الإعلانية",
      "إنشاء أكثر من إعلان واختبار الأداء",
      "تصميمات احترافية متعددة",
      "كتابة محتوى تسويقي احترافي",
      "استهداف احترافي ومتقدم",
      "اختبار عدة جماهير مستهدفة",
      "تحسين يومي للحملات",
      "تحليل النتائج والمنافسين",
      "تقرير تفصيلي مع توصيات"
    ],
    ctaText: "احصل على الباقة الذهبية"
  },
  "Corporate Ads": {
    name: "باقة الشركات للإعلانات",
    description: "مخصصة للشركات والعلامات التجارية التي تحتاج إلى إدارة إعلانية متقدمة ومستمرة.",
    features: [
      "إدارة احترافية متكاملة للحملات",
      "استراتيجية إعلانية مخصصة",
      "إنشاء وإدارة عدة حملات في الوقت نفسه",
      "اختبار مستمر للإعلانات والجماهير",
      "إعادة استهداف العملاء",
      "تحسين يومي لتحقيق أفضل النتائج",
      "تحليل المنافسين والسوق",
      "تقارير أسبوعية مفصلة",
      "استشارات تسويقية طوال فترة الحملة",
      "متابعة مستمرة لتحقيق أعلى عائد على الإنفاق الإعلاني (ROAS)"
    ],
    ctaText: "اطلب باقة الشركات"
  },
  // Social Category
  "Starter Social": {
    name: "الباقة الشهرية للسوشيال ميديا",
    description: "مناسبة للمشاريع الناشئة التي ترغب في بناء حضور احترافي على منصات التواصل الاجتماعي.",
    features: [
      "15 ريلز احترافي",
      "30 بوست بتصاميم إبداعية",
      "20 ستوري تفاعلية",
      "كتابة محتوى تسويقي احترافي",
      "تصميم متوافق مع هوية العلامة التجارية",
      "إدارة إعلان ممول واحد",
      "إعداد الحملة الإعلانية وتحديد الجمهور المستهدف",
      "متابعة الحساب وتقرير أداء شهري"
    ],
    ctaText: "ابدأ بالباقة الشهرية"
  },
  "Growth Social": {
    name: "باقة النمو للسوشيال ميديا",
    description: "للشركات التي ترغب في زيادة الوصول والتفاعل وتحقيق نتائج أفضل.",
    features: [
      "20 ريلز احترافي",
      "40 بوست",
      "30 ستوري",
      "كتابة محتوى تسويقي احترافي",
      "تصميمات متناسقة مع الهوية البصرية",
      "خطة محتوى شهرية",
      "إدارة إعلانين ممولين",
      "تحسين الجمهور المستهدف ومتابعة أداء الحملات",
      "متابعة دورية للحساب وتقرير تحليلي شهري مع توصيات"
    ],
    ctaText: "اختر باقة النمو"
  },
  "Pro Social": {
    name: "باقة الاحتراف للسوشيال ميديا",
    description: "الخيار المثالي للعلامات التجارية التي تحتاج إلى حضور قوي واستراتيجية تسويق متكاملة.",
    features: [
      "30 ريلز احترافي",
      "60 بوست",
      "45 ستوري",
      "كتابة محتوى احترافي",
      "تصميمات إبداعية وهوية بصرية موحدة",
      "خطة محتوى واستراتيجية نشر",
      "إدارة 4 حملات إعلانية",
      "تحسين الحملات بشكل مستمر وإعادة استهداف العملاء",
      "متابعة مستمرة وتقارير أسبوعية واستشارة تسويقية شهرية"
    ],
    ctaText: "احصل على باقة الاحتراف"
  },
  "Elite Social": {
    name: "الباقة المتكاملة للسوشيال ميديا",
    description: "حل متكامل لإدارة العلامة التجارية وتحقيق أعلى مستوى من النمو والانتشار.",
    features: [
      "40 ريلز احترافي",
      "80 بوست",
      "60 ستوري",
      "كتابة محتوى احترافي",
      "تصميمات إبداعية متقدمة وبناء الهوية البصرية",
      "خطة تسويق ومحتوى شهرية متكاملة",
      "إدارة الإعلانات الممولة طوال الشهر",
      "إنشاء واختبار عدة حملات وتحسين مستمر",
      "تحليل المنافسين وإعادة استهداف العملاء",
      "متابعة يومية وتقارير أسبوعية مفصلة",
      "اجتماعات واستشارات تسويقية شهرية"
    ],
    ctaText: "اطلب الباقة المتكاملة"
  },
  // Web Category
  "Starter Web": {
    name: "باقة البداية للمواقع",
    description: "مناسبة للأفراد والمشاريع الصغيرة.",
    features: [
      "تصميم صفحة واحدة (Landing Page)",
      "تصميم احترافي متجاوب (موبايل + كمبيوتر)",
      "عرض الخدمات أو المنتج",
      "نموذج تواصل بسيط",
      "سرعة تحميل جيدة",
      "ربط واتساب أو وسائل التواصل",
      "تسليم خلال أيام قليلة"
    ],
    ctaText: "اطلب موقع البداية"
  },
  "Growth Web": {
    name: "باقة النمو للمواقع",
    description: "للمشاريع الناشئة والمتاجر الصغيرة.",
    features: [
      "حتى 5 صفحات (الرئيسية – خدمات – من نحن – تواصل – معرض)",
      "تصميم احترافي كامل",
      "تحسين تجربة المستخدم (UI/UX)",
      "نموذج تواصل متقدم",
      "تحسين SEO أساسي",
      "ربط السوشيال ميديا",
      "سرعة أداء محسّنة"
    ],
    ctaText: "اطلب موقع النمو"
  },
  "Business Web": {
    name: "باقة الأعمال للمواقع",
    description: "للمتاجر والشركات المتوسطة.",
    features: [
      "حتى 10 صفحات",
      "تصميم مخصص حسب الهوية",
      "لوحة إدارة محتوى بسيطة (اختياري)",
      "صفحة خدمات مفصلة",
      "تحسين SEO متقدم",
      "ربط Google Analytics",
      "حماية أساسية للموقع",
      "أداء عالي وسرعة ممتازة"
    ],
    ctaText: "اطلب موقع الأعمال"
  },
  "Pro Web": {
    name: "باقة الاحتراف للمواقع",
    description: "للمشاريع الكبيرة والشركات.",
    features: [
      "موقع احترافي متكامل",
      "تصميم UI/UX مخصص بالكامل",
      "نظام إدارة محتوى (CMS)",
      "صفحات غير محدودة تقريباً حسب الحاجة",
      "SEO احترافي متقدم",
      "حماية قوية للموقع",
      "تحسين سرعة وأداء عالي جداً",
      "دعم فني لمدة شهر"
    ],
    ctaText: "اطلب موقع الاحتراف"
  },
  "Elite Web": {
    name: "الباقة المتكاملة للمواقع",
    description: "حل رقمي كامل للشركات والعلامات التجارية.",
    features: [
      "موقع متكامل (تجاري أو شركة أو متجر)",
      "تصميم وبرمجة مخصصة بالكامل",
      "لوحة تحكم متقدمة",
      "إمكانية إضافة متجر إلكتروني",
      "نظام إدارة كامل",
      "SEO احترافي قوي جداً",
      "ربط الدفع الإلكتروني (حسب الطلب)",
      "دعم وصيانة شهر كامل",
      "استشارات تطوير المشروع"
    ],
    ctaText: "اطلب الباقة المتكاملة"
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
        "Full Ad Campaign Setup & Launch",
        "Professional Ad Design",
        "Engaging Ad Copywriting",
        "Precise Targeting (City, Country, Age, Gender, Interests)",
        "Campaign Performance Monitoring",
        "Brief Summary Report After Campaign"
      ],
      isPopular: false,
      ctaText: "Start with Starter Ads",
      whatsappMessage: "مرحباً أركان ديجيتال، أنا مهتم بـ 'باقة البداية للإعلانات' بـ 100 شيكل. أرجو التواصل معي."
    },
    {
      name: "Growth Ads",
      price: "200 ₪",
      period: "",
      description: "Grow your reach and engagement with your target audience.",
      features: [
        "Professional Campaign Management",
        "Professional Ad Design",
        "Professional Ad Copywriting",
        "Advanced Precise Targeting",
        "Campaign Optimization During Runtime",
        "Periodic Results Monitoring",
        "Performance Report with Improvement Recommendations"
      ],
      isPopular: false,
      ctaText: "Choose Growth Ads",
      whatsappMessage: "مرحباً أركان ديجيتال، أنا مهتم بـ 'باقة النمو للإعلانات' بـ 200 شيكل. أرجو التواصل معي."
    },
    {
      name: "Pro Ads",
      price: "350 ₪",
      period: "",
      description: "For businesses looking for better results and more customers.",
      features: [
        "Full Professional Campaign Management",
        "Premium Ad Designs",
        "Professional Marketing Copywriting",
        "Advanced Targeting by Interests & Behavior",
        "Retargeting of Potential Customers (when data available)",
        "Continuous Campaign Optimization",
        "Results Analysis",
        "Comprehensive Professional Report"
      ],
      isPopular: true,
      ctaText: "Choose Pro Ads",
      whatsappMessage: "مرحباً أركان ديجيتال، أنا مهتم بـ 'باقة الاحتراف للإعلانات' بـ 350 شيكل. أرجو التواصل معي."
    },
    {
      name: "Gold Ads",
      price: "500 ₪",
      period: "",
      description: "Complete solution for managing campaigns and achieving best performance.",
      features: [
        "Complete Advertising Campaign Management",
        "Create Multiple Ads & Test Performance",
        "Multiple Professional Ad Designs",
        "Professional Marketing Copywriting",
        "Advanced Targeting & Multi-Audience Testing",
        "Daily Campaign Optimization",
        "Results & Competitor Analysis",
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
      description: "Dedicated to companies needing advanced and continuous ad management.",
      features: [
        "Full Integrated Campaign Management",
        "Custom Advertising Strategy",
        "Create & Manage Multiple Simultaneous Campaigns",
        "Continuous Ad & Audience Testing",
        "Customer Retargeting",
        "Daily Optimization for Best Results",
        "Competitor & Market Analysis",
        "Detailed Weekly Reports",
        "Marketing Consultations Throughout Campaign",
        "Continuous Monitoring for Highest ROAS"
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
      description: "Ideal for startups building a professional presence on social media.",
      features: [
        "15 Professional Reels",
        "30 Creative Designed Posts",
        "20 Interactive Stories",
        "Professional Marketing Copywriting",
        "Brand Identity Matching Designs",
        "1 Paid Ad Campaign Management",
        "Campaign Setup & Audience Targeting",
        "Account Monitoring & Monthly Performance Report"
      ],
      isPopular: false,
      ctaText: "Get Starter Social",
      whatsappMessage: "مرحباً أركان ديجيتال، أنا مهتم بـ 'الباقة الشهرية لسوشيال ميديا' بـ 225$. أرجو التواصل معي."
    },
    {
      name: "Growth Social",
      price: "$325",
      period: "/month",
      description: "For companies looking to increase reach, engagement, and better results.",
      features: [
        "20 Professional Reels",
        "40 Posts per Month",
        "30 Stories per Month",
        "Professional Marketing Copywriting",
        "Consistent Visual Brand Identity Designs",
        "Monthly Content Plan",
        "2 Paid Ad Campaigns Management",
        "Audience Targeting Optimization & Campaign Monitoring",
        "Periodic Account Monitoring & Monthly Analytical Report with Recommendations"
      ],
      isPopular: false,
      ctaText: "Choose Growth Social",
      whatsappMessage: "مرحباً أركان ديجيتال، أنا مهتم بـ 'باقة النمو لسوشيال ميديا' بـ 325$. أرجو التواصل معي."
    },
    {
      name: "Pro Social",
      price: "$450",
      period: "/month",
      description: "The ideal choice for brands needing a strong presence and integrated marketing strategy.",
      features: [
        "30 Professional Reels",
        "60 Posts per Month",
        "45 Stories per Month",
        "Professional Marketing Copywriting",
        "Creative Designs & Unified Visual Identity",
        "Content Plan & Publishing Strategy",
        "4 Paid Ad Campaigns Management",
        "Continuous Campaign Optimization & Customer Retargeting",
        "Constant Monitoring, Weekly Reports & Monthly Marketing Consultation"
      ],
      isPopular: true,
      ctaText: "Get Pro Social",
      whatsappMessage: "مرحباً أركان ديجيتال، أنا مهتم بـ 'باقة الاحتراف لسوشيال ميديا' بـ 450$. أرجو التواصل معي."
    },
    {
      name: "Elite Social",
      price: "$650",
      period: "/month",
      description: "Complete solution for brand management and highest level of growth.",
      features: [
        "40 Professional Reels",
        "80 Posts per Month",
        "60 Stories per Month",
        "Professional Marketing Copywriting",
        "Advanced Creative Designs & Visual Identity Building",
        "Complete Monthly Marketing & Content Plan",
        "Full-Month Paid Ads Management",
        "Create & Test Multiple Campaigns with Continuous Optimization",
        "Competitor Analysis & Customer Retargeting",
        "Daily Monitoring & Detailed Weekly Reports",
        "Monthly Meetings & Marketing Consultations"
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
      description: "Ideal for individuals and small businesses.",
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
      description: "For startups and small stores.",
      features: [
        "Up to 5 Pages (Home, Services, About, Contact, Portfolio)",
        "Full Professional Design",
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
        "High Speed & Performance Optimization",
        "1 Month Technical Support"
      ],
      isPopular: false,
      ctaText: "Order Pro Website",
      whatsappMessage: "مرحباً أركان ديجيتال، أنا مهتم بـ 'باقة الاحتراف لتصميم المواقع' بـ 999$. أرجو التواصل معي."
    },
    {
      name: "Elite Web",
      price: "$1,499",
      period: "One-time",
      description: "Complete digital solution for companies and brands.",
      features: [
        "Full Website (Commercial, Company, or Store)",
        "Fully Custom Design & Development",
        "Advanced Control Panel",
        "Optional E-Commerce Store Integration",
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
