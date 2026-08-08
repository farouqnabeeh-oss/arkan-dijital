export interface PricingPackage {
  key: string;
  name: { ar: string; en: string };
  badge?: string;
  description: { ar: string; en: string };
  features: { ar: string[]; en: string[] };
  priceGaza: string;
  priceIntl: string;
  isPopular: boolean;
}

export interface IndividualService {
  name: { ar: string; en: string };
  priceGaza: string;
  priceIntl: string;
}

export type PricingCategoryId = "social" | "ads" | "web" | "identity" | "graphic" | "video";

export const PRICING_CATEGORIES: Record<PricingCategoryId, PricingPackage[]> = {
  social: [
    {
      key: "Starter Social",
      name: { ar: "باقة الانطلاقة", en: "Starter Package" },
      badge: "🥉",
      description: { ar: "مناسبة للمشاريع الجديدة، المطاعم، الكافيهات، والمحلات الصغيرة.", en: "Best for new projects, restaurants, cafés, and small shops." },
      features: { ar: ["إدارة حسابين (Facebook + Instagram أو أي منصتين)", "12 تصميم احترافي", "4 فيديوهات Reels", "12 Story", "كتابة محتوى احترافي", "جدولة ونشر المحتوى", "تحسين الملف الشخصي", "تقرير أداء شهري"], en: ["Manage 2 accounts (Facebook + Instagram or any 2 platforms)", "12 professional designs", "4 Reels videos", "12 Stories", "Professional content writing", "Content scheduling & publishing", "Profile optimization", "Monthly performance report"] },
      priceGaza: "₪500",
      priceIntl: "$500",
      isPopular: false,
    },
    {
      key: "Growth Social",
      name: { ar: "باقة النمو", en: "Growth Package" },
      badge: "🥈 ⭐",
      description: { ar: "للشركات الناشئة، العيادات، المتاجر الإلكترونية، والمؤسسات.", en: "For startups, clinics, e-commerce stores, and institutions." },
      features: { ar: ["كل ما في باقة الانطلاقة، بالإضافة إلى:", "إدارة 3 منصات", "16 تصميم", "8 Reels", "20 Story", "خطة محتوى شهرية", "إدارة إعلان ممول واحد", "تحسين الجمهور المستهدف", "تقرير تحليلي", "استشارة شهرية"], en: ["Everything in Starter, plus:", "Manage 3 platforms", "16 designs", "8 Reels", "20 Stories", "Monthly content plan", "1 paid ad campaign management", "Target audience optimization", "Analytical report", "Monthly consultation"] },
      priceGaza: "₪876",
      priceIntl: "$876",
      isPopular: true,
    },
    {
      key: "Pro Social",
      name: { ar: "باقة الاحتراف", en: "Pro Package" },
      badge: "🥇",
      description: { ar: "الخيار المثالي للعلامات التجارية التي تحتاج حضوراً قوياً واستراتيجية متكاملة.", en: "The ideal choice for brands that need a strong presence and a complete strategy." },
      features: { ar: ["كل ما سبق، بالإضافة إلى:", "إدارة 4 منصات", "20 تصميم", "12 Reels", "30 Story", "خطة تسويق كاملة", "إدارة إعلانين", "إعادة استهداف", "تحليل المنافسين", "تقارير احترافية", "متابعة الرسائل (اختياري)"], en: ["Everything above, plus:", "Manage 4 platforms", "20 designs", "12 Reels", "30 Stories", "Full marketing plan", "2 ad campaigns management", "Retargeting", "Competitor analysis", "Professional reports", "Message follow-up (optional)"] },
      priceGaza: "₪1,252",
      priceIntl: "$1,503",
      isPopular: false,
    },
    {
      key: "Elite Social",
      name: { ar: "الباقة الملكية", en: "Royal Package" },
      badge: "💎",
      description: { ar: "حل متكامل لإدارة العلامة التجارية وتحقيق أعلى مستوى من النمو والانتشار.", en: "A complete solution for brand management and top-tier growth and reach." },
      features: { ar: ["تشمل جميع خدمات ARKAN DIGITAL", "إدارة كاملة للحسابات", "25 تصميم", "16 Reels", "40 Story", "إدارة الإعلانات طوال الشهر", "تحليل السوق", "تحليل المنافسين", "اجتماعين شهرياً", "مدير حساب خاص", "أولوية الدعم"], en: ["Includes all ARKAN DIGITAL services", "Full account management", "25 designs", "16 Reels", "40 Stories", "Ad management all month", "Market analysis", "Competitor analysis", "2 monthly meetings", "Dedicated account manager", "Priority support"] },
      priceGaza: "₪1,878",
      priceIntl: "$2,505",
      isPopular: false,
    },
  ],
  ads: [
    {
      key: "Starter Ads",
      name: { ar: "باقة البداية للإعلانات", en: "Starter Ads" },
      description: { ar: "مناسبة للمشاريع الصغيرة والراغبين في تجربة الإعلانات الممولة.", en: "Ideal for small projects and businesses starting with paid advertising." },
      features: { ar: ["إنشاء الحملة", "كتابة المحتوى", "تحديد الجمهور", "متابعة الأداء", "تقرير مختصر"], en: ["Campaign setup", "Content writing", "Audience targeting", "Performance tracking", "Brief report"] },
      priceGaza: "₪150",
      priceIntl: "$226",
      isPopular: false,
    },
    {
      key: "Growth Ads",
      name: { ar: "باقة النمو للإعلانات", en: "Growth Ads" },
      badge: "⭐",
      description: { ar: "لزيادة الوصول وتحقيق تفاعل أكبر مع الجمهور المستهدف.", en: "For expanding reach and driving stronger audience engagement." },
      features: { ar: ["كل ما في باقة البداية، بالإضافة إلى:", "تصميم إعلان احترافي", "تحسين الحملة", "متابعة يومية", "تقرير مفصل"], en: ["Everything in Starter, plus:", "Professional ad creative design", "Campaign optimization", "Daily monitoring", "Detailed report"] },
      priceGaza: "₪271",
      priceIntl: "$453",
      isPopular: true,
    },
    {
      key: "Pro Ads",
      name: { ar: "باقة الاحتراف للإعلانات", en: "Pro Ads" },
      description: { ar: "للشركات والمتاجر التي تبحث عن نتائج أفضل وزيادة العملاء.", en: "For businesses seeking stronger results and more customers." },
      features: { ar: ["عدة إعلانات", "A/B Testing", "إعادة استهداف", "تحسين مستمر", "تحليل النتائج"], en: ["Multiple ad variations", "A/B testing", "Retargeting", "Continuous optimization", "Results analysis"] },
      priceGaza: "₪453",
      priceIntl: "$756",
      isPopular: false,
    },
    {
      key: "Gold Ads",
      name: { ar: "الباقة الذهبية للإعلانات", en: "Gold Ads" },
      description: { ar: "حل متكامل لإدارة الحملات الإعلانية وتحقيق أفضل أداء.", en: "A complete solution for campaign management and peak performance." },
      features: { ar: ["إدارة كاملة", "عدة حملات", "تحليل المنافسين", "اختبار جماهير", "تحسين يومي", "تقرير أسبوعي"], en: ["Full campaign management", "Multiple campaigns", "Competitor analysis", "Audience testing", "Daily optimization", "Weekly report"] },
      priceGaza: "₪756",
      priceIntl: "$1,211",
      isPopular: false,
    },
  ],
  web: [
    {
      key: "Landing Web",
      name: { ar: "Landing Page", en: "Landing Page" },
      description: { ar: "صفحة هبوط احترافية لعرض خدمة أو منتج واحد بسرعة.", en: "A professional landing page to showcase a single service or product fast." },
      features: { ar: ["صفحة احترافية", "تصميم متجاوب (Responsive)", "سرعة تحميل عالية", "نموذج تواصل", "ربط WhatsApp"], en: ["Professional single page", "Fully responsive design", "High loading speed", "Contact form", "WhatsApp integration"] },
      priceGaza: "₪829",
      priceIntl: "$552",
      isPopular: false,
    },
    {
      key: "Growth Web",
      name: { ar: "موقع الشركات", en: "Company Website" },
      badge: "⭐",
      description: { ar: "حتى 5 صفحات — مناسب للشركات والمشاريع الناشئة.", en: "Up to 5 pages — ideal for companies and growing businesses." },
      features: { ar: ["تصميم احترافي", "لوحة تحكم", "تحسين SEO", "سرعة ممتازة", "ربط Google Maps", "نموذج تواصل"], en: ["Professional design", "Admin dashboard", "SEO optimization", "Excellent speed", "Google Maps integration", "Contact form"] },
      priceGaza: "₪1,660",
      priceIntl: "$1,106",
      isPopular: false,
    },
    {
      key: "Business Web",
      name: { ar: "Business Website", en: "Business Website" },
      description: { ar: "حتى 10 صفحات — للمتاجر والشركات المتوسطة.", en: "Up to 10 pages — for growing stores and mid-sized companies." },
      features: { ar: ["تصميم مخصص", "لوحة تحكم", "تحسين SEO", "ربط Google Analytics", "حماية للموقع", "تحسين السرعة"], en: ["Custom design", "Admin dashboard", "SEO optimization", "Google Analytics integration", "Security hardening", "Speed optimization"] },
      priceGaza: "₪2,767",
      priceIntl: "$2,075",
      isPopular: false,
    },
    {
      key: "Pro Web",
      name: { ar: "Professional Website", en: "Professional Website" },
      description: { ar: "عدد صفحات حسب الحاجة — للمشاريع الكبيرة والشركات.", en: "Pages as needed — for larger projects and companies." },
      features: { ar: ["صفحات حسب الحاجة", "نظام إدارة محتوى (CMS)", "تصميم UI/UX", "تحسين SEO متقدم", "دعم فني لمدة شهر"], en: ["Pages as needed", "Content management system (CMS)", "UI/UX design", "Advanced SEO", "1 month technical support"] },
      priceGaza: "₪4,566",
      priceIntl: "$4,151",
      isPopular: false,
    },
    {
      key: "Elite Web",
      name: { ar: "Enterprise", en: "Enterprise" },
      description: { ar: "حل رقمي كامل للشركات والعلامات التجارية الكبيرة.", en: "A complete digital solution for large companies and brands." },
      features: { ar: ["متجر إلكتروني", "أنظمة خاصة", "لوحة تحكم متقدمة", "بوابات دفع", "برمجة مخصصة"], en: ["E-commerce store", "Custom systems", "Advanced admin dashboard", "Payment gateway integration", "Custom development"] },
      priceGaza: "يبدأ من ₪6,919",
      priceIntl: "Starting from $8,303",
      isPopular: false,
    },
  ],
  identity: [
    {
      key: "Logo Identity",
      name: { ar: "Logo", en: "Logo" },
      description: { ar: "تصميم شعار احترافي لعلامتك التجارية.", en: "Professional logo design for your brand." },
      features: { ar: ["3 أفكار للشعار", "نسخ ملونة وأبيض وأسود", "ملف PNG", "ملف PDF", "ملف SVG"], en: ["3 logo concepts", "Color & black/white versions", "PNG file", "PDF file", "SVG file"] },
      priceGaza: "₪275",
      priceIntl: "$206",
      isPopular: false,
    },
    {
      key: "Brand Identity Pkg",
      name: { ar: "Brand Identity", en: "Brand Identity" },
      badge: "⭐",
      description: { ar: "هوية بصرية متكاملة لعلامتك التجارية.", en: "A complete visual identity for your brand." },
      features: { ar: ["Logo", "الألوان (Colors)", "الخطوط (Typography)", "بطاقة عمل (Business Card)", "حزمة تصاميم سوشيال ميديا"], en: ["Logo", "Color palette", "Typography", "Business card", "Social media kit"] },
      priceGaza: "₪968",
      priceIntl: "$691",
      isPopular: true,
    },
    {
      key: "Premium Identity Pkg",
      name: { ar: "Premium Identity", en: "Premium Identity" },
      description: { ar: "هوية بصرية شاملة مع كافة الملحقات الرسمية.", en: "A complete brand identity with all official collateral." },
      features: { ar: ["كل ما سبق، بالإضافة إلى:", "دليل الهوية البصرية (Brand Guidelines)", "بروفايل الشركة (Company Profile)", "ورق رسمي (Letterhead)", "ظرف رسمي (Envelope)", "Mockups"], en: ["Everything above, plus:", "Brand guidelines", "Company profile", "Letterhead", "Envelope", "Mockups"] },
      priceGaza: "₪2,075",
      priceIntl: "$1,660",
      isPopular: false,
    },
  ],
  graphic: [
    {
      key: "Graphic Starter",
      name: { ar: "Starter", en: "Starter" },
      description: { ar: "10 تصاميم احترافية.", en: "10 professional designs." },
      features: { ar: ["10 تصاميم"], en: ["10 designs"] },
      priceGaza: "₪345",
      priceIntl: "$248",
      isPopular: false,
    },
    {
      key: "Graphic Business",
      name: { ar: "Business", en: "Business" },
      badge: "⭐",
      description: { ar: "20 تصميماً احترافياً.", en: "20 professional designs." },
      features: { ar: ["20 تصميم"], en: ["20 designs"] },
      priceGaza: "₪621",
      priceIntl: "$483",
      isPopular: true,
    },
    {
      key: "Graphic Professional",
      name: { ar: "Professional", en: "Professional" },
      description: { ar: "40 تصميماً احترافياً.", en: "40 professional designs." },
      features: { ar: ["40 تصميم"], en: ["40 designs"] },
      priceGaza: "₪1,106",
      priceIntl: "$829",
      isPopular: false,
    },
  ],
  video: [
    {
      key: "Video Starter",
      name: { ar: "Starter", en: "Starter" },
      description: { ar: "4 فيديوهات Reels احترافية.", en: "4 professional Reels videos." },
      features: { ar: ["4 Reels"], en: ["4 Reels"] },
      priceGaza: "₪483",
      priceIntl: "$345",
      isPopular: false,
    },
    {
      key: "Video Growth",
      name: { ar: "Growth", en: "Growth" },
      badge: "⭐",
      description: { ar: "8 فيديوهات Reels احترافية.", en: "8 professional Reels videos." },
      features: { ar: ["8 Reels"], en: ["8 Reels"] },
      priceGaza: "₪898",
      priceIntl: "$621",
      isPopular: true,
    },
    {
      key: "Video Professional",
      name: { ar: "Professional", en: "Professional" },
      description: { ar: "16 فيديو Reels احترافي.", en: "16 professional Reels videos." },
      features: { ar: ["16 Reel"], en: ["16 Reels"] },
      priceGaza: "₪1,660",
      priceIntl: "$1,244",
      isPopular: false,
    },
  ],
};

export const INDIVIDUAL_SERVICES: IndividualService[] = [
  {
    name: { ar: "تصميم منشور", en: "Post Design" },
    priceGaza: "₪48",
    priceIntl: "$35",
  },
  {
    name: { ar: "تصميم كاروسيل", en: "Carousel Design" },
    priceGaza: "₪83",
    priceIntl: "$62",
  },
  {
    name: { ar: "تصميم ستوري", en: "Story Design" },
    priceGaza: "₪28",
    priceIntl: "$21",
  },
  {
    name: { ar: "مونتاج Reel", en: "Reel Editing" },
    priceGaza: "₪111",
    priceIntl: "$83",
  },
  {
    name: { ar: "كتابة محتوى", en: "Content Writing" },
    priceGaza: "₪35",
    priceIntl: "$28",
  },
  {
    name: { ar: "تصميم شعار", en: "Logo Design" },
    priceGaza: "₪275",
    priceIntl: "$206",
  },
  {
    name: { ar: "هوية بصرية", en: "Brand Identity" },
    priceGaza: "₪968",
    priceIntl: "$691",
  },
  {
    name: { ar: "صفحة هبوط", en: "Landing Page" },
    priceGaza: "₪829",
    priceIntl: "$552",
  },
  {
    name: { ar: "موقع تعريفي", en: "Company Website" },
    priceGaza: "₪1,660",
    priceIntl: "$1,106",
  },
  {
    name: { ar: "متجر إلكتروني", en: "E-Commerce Store" },
    priceGaza: "يبدأ من ₪6,919",
    priceIntl: "Starting from $8,303",
  },
  {
    name: { ar: "إدارة إعلان", en: "Ad Management" },
    priceGaza: "₪137",
    priceIntl: "$206",
  },
];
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
