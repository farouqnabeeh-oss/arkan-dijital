"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquare, X, Send, Bot, Sparkles, CheckCircle2, ArrowRight, Zap
} from "lucide-react";
import { CONTACT_INFO, PRICING_CATEGORIES, PricingCategoryId } from "@/lib/data";

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Types
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
type Message = {
  id: string;
  sender: "bot" | "user";
  text: string;
  options?: string[];
};

type Profile = {
  name: string;
  businessType: string;
  service: string;
  goal: string;
  challenge: string;
  budget: string;
  timeline: string;
  phone: string;
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Real Pricing Lookup — pulls live numbers from lib/data.ts
// so the bot never quotes stale/fake prices.
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function getCategoryPriceRange(catId: PricingCategoryId): string {
  const pkgs = PRICING_CATEGORIES[catId];
  if (!pkgs || pkgs.length === 0) return "";
  const first = pkgs[0];
  const last = pkgs[pkgs.length - 1];
  return `${first.priceGaza}–${last.priceGaza} (داخل غزة) أو ${first.priceIntl}–${last.priceIntl} (دولياً)`;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Smart NLU — Keyword Detection
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function detectIntent(text: string): string | null {
  const t = text.toLowerCase();

  // Greeting
  if (/^(هلا|هلاو|سلام|السلام|مرحبا|مرحبً|أهلاً|اهلاً|هاي|hey|hi|hello|كيف حالك|مساء الخير|صباح الخير)/.test(t)) return "greet";

  // Budget patterns
  if (/(\d+)\s*(دولار|\$|dollar|usd|ريال|جنيه|دينار|شيكل|₪)/.test(t)) return "budget_custom";
  if (/(ميزان|ميزانية|بجت|budget|كم.*تكلف|كم سعر|سعر|price|كلفة|أسعار|تكلف|بكام|قديش)/.test(t)) return "budget";

  // Services (mapped to real PRICING_CATEGORIES keys where relevant)
  if (/(اعلان|إعلان|ads|ميتا|meta|facebook|فيسبوك|انستا|instagram|تيك توك|tiktok|جوجل ادز|google ads)/.test(t)) return "service_ads";
  if (/(seo|سيو|بحث في جوجل|ظهور في جوجل|ترتيب|رانك)/.test(t)) return "service_seo";
  if (/(موقع|ويب|website|web dev|برمجة موقع|تطبيق ويب)/.test(t)) return "service_web";
  if (/(سوشيال|social media|ادارة حسابات|انستقرام|تيك توك محتوى|محتوى|كونتنت|content)/.test(t)) return "service_social";
  if (/(هوية بصرية|brand identity|براند|هوية)/.test(t)) return "service_identity";
  if (/(لوغو|logo|شعار)/.test(t)) return "service_logo";
  if (/(تصميم جرافيك|graphic design|بوست|منشور|كاروسيل|تصاميم)/.test(t)) return "service_graphic";
  if (/(فيديو|ريلز|reel|مونتاج|video production|انتاج فيديو)/.test(t)) return "service_video";
  if (/(استشارة|مشورة|نصيحة|consult|خطة تسويقية|strategy)/.test(t)) return "service_consult";
  if (/(خدمة فردية|بالقطعة|طلب واحد|خدمة وحدة)/.test(t)) return "service_individual";

  // Goals
  if (/(مبيعات|بيع|بيعات|sales|ايراد|ربح|profit|دخل)/.test(t)) return "goal_sales";
  if (/(عملاء جدد|عميل|زبائن|leads|جمهور مستهدف|متابعين|followers)/.test(t)) return "goal_leads";
  if (/(منافس|منافسة|compete|تفوق|أفضل من)/.test(t)) return "goal_compete";
  if (/(حضور رقمي|presence|ظهور|معروف اكتر|brand awareness)/.test(t)) return "goal_awareness";

  // Business type
  if (/(متجر|store|تجارة الكترونية|ecom|shop|بيع اون لاين)/.test(t)) return "biz_ecom";
  if (/(شركة|مؤسسة|company|business|corporation)/.test(t)) return "biz_company";
  if (/(عقار|عقارات|real estate|شقة للبيع|أرض للبيع|property)/.test(t)) return "biz_realestate";
  if (/(مطعم|كافيه|coffee shop|restaurant|cafe|أكل|food)/.test(t)) return "biz_food";
  if (/(تطبيق|saas|mobile app|software|برنامج)/.test(t)) return "biz_saas";

  // Timeline
  if (/(الآن|فوري|asap|اليوم|حالاً|عاجل|اسرع وقت|مستعجل)/.test(t)) return "timeline_now";
  if (/(خلال اسبوع|خلال أسبوع|this week)/.test(t)) return "timeline_week";
  if (/(خلال شهر|this month)/.test(t)) return "timeline_month";
  if (/(بدرس الموضوع|لسا بفكر|لاحقاً|later|مش متأكد لسا|مو متأكد لسا)/.test(t)) return "timeline_later";

  // Contact / WhatsApp
  if (/(واتس|whatsapp|تواصل معكم|اتصلوا فيني|احجز موعد|call me)/.test(t)) return "want_contact";

  // Confirmation
  if (/^(نعم|أكيد|طبعاً|موافق|yes|ok|اوكي|تمام|صح|ابعث|ارسل|proceed)\b/.test(t)) return "confirm";

  // Negative — narrowed to avoid matching common words like "ما" mid-sentence
  if (/^(لا|لأ|no|مش موافق|مو هيك)\b/.test(t)) return "deny";

  return null;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Conversation Steps
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const STEPS: {
  field: keyof Profile;
  botMsg: (p: Profile) => string;
  options: string[] | null;
}[] = [
  {
    field: "name",
    botMsg: () => `أهلاً بك في أركان ديجيتال! 👋\nأنا مساعدك الذكي وسأساعدك في إيجاد الحل الأمثل لمشروعك.\n\nما اسمك؟`,
    options: null,
  },
  {
    field: "businessType",
    botMsg: (p) => `يشرّفنا ${p.name}! 😊\nنوع مشروعك؟`,
    options: ["🛍️ متجر إلكتروني","🏢 شركة أو مؤسسة","🏠 عقارات","🍽️ مطعم أو كافيه","💼 خدمات مهنية","📱 تطبيق أو SaaS","🚀 مشروع جديد","📦 غير ذلك"],
  },
  {
    field: "service",
    botMsg: (p) => `ممتاز! ${p.businessType} 🔥\nما الخدمة التي تحتاجها أكثر الآن؟`,
    options: ["📣 تسويق رقمي","💰 إعلانات مدفوعة (ميتا / غوغل)","🔍 تحسين بحث (SEO)","💻 موقع إلكتروني","🎨 هوية بصرية","📊 استشارة استراتيجية","📦 كل شيء (باقة متكاملة)"],
  },
  {
    field: "goal",
    botMsg: (p) => `${p.service} من أقوى خدماتنا ⚡\n\nما هدفك الرئيسي من هذا الاستثمار؟`,
    options: ["📈 زيادة المبيعات","👥 استقطاب عملاء جدد","🌐 بناء حضور رقمي","🏆 التفوق على المنافسين","🔄 إعادة بناء الهوية","🚀 إطلاق مشروع"],
  },
  {
    field: "challenge",
    botMsg: (p) => `هدف قوي ✅ "${p.goal}" هو ما نتخصص فيه!\n\nما أكبر تحدٍّ يواجهك حالياً؟`,
    options: ["😞 قلة العملاء والمبيعات","💸 إعلانات مكلفة ونتائج ضعيفة","📉 ضعف الظهور في البحث","🌐 موقع ضعيف أو غائب","🎯 هوية غير واضحة","📊 غياب الاستراتيجية"],
  },
  {
    field: "budget",
    botMsg: () => `واضح تماماً 🎯 — وهذا ما نحله يومياً.\n\nما ميزانيتك الشهرية التقريبية؟`,
    options: ["💵 أقل من $200","💵 $200 – $500","💰 $500 – $1,000","💰 $1,000 – $3,000","🏆 أكثر من $3,000","📞 أريد استشارة أولاً"],
  },
  {
    field: "timeline",
    botMsg: (p) => `شكراً! ميزانية ${p.budget} يمكننا العمل بها 💪\n\nمتى تريد البدء؟`,
    options: ["⚡ الآن فوراً","📅 خلال أسبوع","📅 خلال شهر","🤔 ما زلت أدرس"],
  },
  {
    field: "phone",
    botMsg: () => `ممتاز! آخر خطوة — ما رقم جوالك لنتواصل معك مباشرة؟ 📱\n(يمكنك تخطي هذه الخطوة بكتابة "تخطي")`,
    options: null,
  },
];

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Smart Bot Reply (handles free text at ANY step)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function buildSmartReply(text: string, step: number, profile: Profile): string | null {
  const intent = detectIntent(text);
  if (!intent) return null;

  // If user is in the middle of steps — give contextual acknowledgement
  const inFlow = step > 0 && step < STEPS.length;

  switch (intent) {
    case "greet":
      return `أهلاً بك من جديد 😊 — أنا هنا لمساعدتك! تابع الأسئلة أو اكتب ما تريد معرفته.`;
    case "budget_custom": {
      const match = text.match(/(\d[\d,\.]*)/);
      const amount = match ? match[0] : text;
      return `فاهم! ميزانيتك حوالي ${amount} — هذا يساعدنا نختار أفضل باقة تناسبك 👍\nتابع للأمام وسنصمم لك خطة مخصصة.`;
    }
    case "budget":
      return `الميزانية مهمة جداً لتحديد الباقة المناسبة. اختر من الخيارات أعلاه، أو قلي أي خدمة تهمك وبعطيك نطاق السعر الحقيقي مباشرة 💰`;
    case "service_ads":
      return `باقات الإعلانات الممولة (رسوم الإدارة، بدون ميزانية الإعلان نفسها): ${getCategoryPriceRange("ads")} 📢${inFlow ? "\nسنضيفها لخطتك — تابع للأمام." : ""}`;
    case "service_seo":
      return `تحسين محركات البحث (SEO) مشمول ضمن باقات المواقع الاحترافية: ${getCategoryPriceRange("web")} 🔍`;
    case "service_web":
      return `باقات المواقع الإلكترونية: ${getCategoryPriceRange("web")} 💻${inFlow ? "\nتابع لإكمال بياناتك." : ""}`;
    case "service_social":
      return `باقات إدارة السوشيال ميديا الشهرية: ${getCategoryPriceRange("social")} 📱${inFlow ? "\nسنضيفها لخطتك." : ""}`;
    case "service_identity":
      return `باقات الهوية البصرية الكاملة: ${getCategoryPriceRange("identity")} 🎨`;
    case "service_logo":
      return `تصميم شعار احترافي وحده يبدأ من: ${getCategoryPriceRange("identity")} 🖌️ (باقة Logo هي الأرخص بهالنطاق)`;
    case "service_graphic":
      return `باقات التصميم الجرافيكي (عدد تصاميم شهرياً): ${getCategoryPriceRange("graphic")} 🖼️`;
    case "service_video":
      return `باقات إنتاج فيديو Reels احترافية: ${getCategoryPriceRange("video")} 🎬`;
    case "service_consult":
      return `الاستشارة الاستراتيجية هي نقطة البداية المثالية 📊 — سنحدد معك كل شيء من الصفر، وممكن نربطها بأي باقة تختارها.`;
    case "service_individual":
      return `نقدر نساعدك بخدمة وحدة بالقطعة (تصميم منشور، ستوري، إدارة إعلان، وغيرها) بدل الاشتراك بباقة كاملة — قلي أي خدمة بالتحديد وبعطيك السعر مباشرة، أو تواصل معنا عبر واتساب لقائمة كاملة 📋`;
    case "goal_sales":
      return inFlow ? `زيادة المبيعات هدف رائع! نحن متخصصون في تحويل الزوار لعملاء فعليين 📈` : null;
    case "goal_leads":
      return inFlow ? `استقطاب عملاء جدد هو قلب عملنا 🎯 — لدينا استراتيجيات مجربة لكل قطاع.` : null;
    case "goal_compete":
      return inFlow ? `التفوق على المنافسين يحتاج خطة دقيقة ومدروسة 🏆 — هذا تخصصنا!` : null;
    case "goal_awareness":
      return inFlow ? `بناء الوعي بالعلامة يفتح أبواباً لا تتخيلها 🌐 — تابع لنبني خطتك.` : null;
    case "biz_ecom":
      return inFlow ? `التجارة الإلكترونية من أقوى القطاعات 🛍️ — لدينا تجربة واسعة فيها.` : null;
    case "biz_realestate":
      return inFlow ? `سوق العقارات يعتمد على جودة العملاء المحتملين 🏠 — نتخصص في توليد Leads عقارية.` : null;
    case "biz_food":
      return inFlow ? `قطاع المطاعم يعتمد كثيراً على السوشيال والجوجل ماب 🍽️ — لدينا خطط مخصصة.` : null;
    case "biz_saas":
      return inFlow ? `SaaS يحتاج استراتيجية B2B متخصصة 📱 — تابع لنكمل بياناتك.` : null;
    case "timeline_now":
      return `ممتاز! سرعة التنفيذ من أولوياتنا ⚡ — سيتواصل معك الفريق خلال ساعات بعد الإرسال.`;
    case "want_contact":
      return `يمكنك الضغط على زر واتساب في أسفل النافذة للتواصل المباشر، أو أكمل الاستبيان وسيتواصل معك فريقنا 📞`;
    case "confirm":
      return step >= STEPS.length - 1 ? `ممتاز! سيظهر ملخصك في أسفل المحادثة ✅` : null;
    default:
      return null;
  }
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Component
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [step, setStep] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [profile, setProfile] = useState<Profile>({
    name: "", businessType: "", service: "", goal: "",
    challenge: "", budget: "", timeline: "", phone: ""
  });
  const [showNotif, setShowNotif] = useState(true);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-open after 18 seconds
  useEffect(() => {
    const t = setTimeout(() => {
      if (!hasOpened) { setIsOpen(true); setHasOpened(true); }
    }, 18000);
    return () => clearTimeout(t);
  }, [hasOpened]);

  // Initial greeting
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setShowNotif(false);
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        setMessages([{
          id: "init",
          sender: "bot",
          text: STEPS[0].botMsg(profile),
          options: STEPS[0].options ?? undefined,
        }]);
      }, 900);
    }
  }, [isOpen]);

  // Auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping, showSummary]);

  const sendBot = (text: string, options?: string[], delay = 950) => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, {
        id: Date.now().toString() + Math.random(),
        sender: "bot",
        text,
        options,
      }]);
    }, delay + Math.random() * 300);
  };

  const handleUserInput = (value: string) => {
    const trimmed = value.trim();
    if (!trimmed) return;
    setInputValue("");

    const userMsg: Message = { id: Date.now().toString(), sender: "user", text: trimmed };
    setMessages(prev => [...prev, userMsg]);

    // Check for smart intent first (for free-text enrichment)
    const smartReply = buildSmartReply(trimmed, step, profile);

    if (step >= STEPS.length) {
      // After all steps: just chat naturally
      if (smartReply) {
        sendBot(smartReply);
      } else {
        sendBot(`شكراً! لقد انتهينا من جمع بياناتك ✅\nأرسل الملخص للفريق عبر زر الواتساب أدناه وسيتواصلون معك قريباً.`);
      }
      return;
    }

    const currentStep = STEPS[step];
    const updatedProfile = { ...profile, [currentStep.field]: trimmed };
    setProfile(updatedProfile);
    const nextStep = step + 1;

    if (smartReply) {
      // Send smart contextual reply, then continue flow after brief pause
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        setMessages(prev => [...prev, {
          id: Date.now().toString() + "s",
          sender: "bot",
          text: smartReply,
        }]);

        // Continue flow after the smart reply
        if (nextStep < STEPS.length) {
          const nextData = STEPS[nextStep];
          setTimeout(() => {
            sendBot(nextData.botMsg(updatedProfile), nextData.options ?? undefined, 700);
            setStep(nextStep);
          }, 1200);
        } else {
          triggerSummary(updatedProfile, nextStep);
        }
      }, 800);
    } else {
      // Normal flow
      if (nextStep < STEPS.length) {
        const nextData = STEPS[nextStep];
        sendBot(nextData.botMsg(updatedProfile), nextData.options ?? undefined);
        setStep(nextStep);
      } else {
        triggerSummary(updatedProfile, nextStep);
      }
    }
  };

  const triggerSummary = (finalProfile: Profile, finalStep: number) => {
    setStep(finalStep);
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, {
        id: "sum-intro",
        sender: "bot",
        text: `🎉 ممتاز ${finalProfile.name}! جمعت كل المعلومات.\n\nإليك ملخص استشارتك — تحقق منها ثم أرسلها لفريقنا:`,
      }]);
      setTimeout(() => setShowSummary(true), 500);
    }, 900);
  };

  const buildWAMessage = () => encodeURIComponent(
    `السلام عليكم فريق أركان ديجيتال 👋\n\n` +
    `📋 *ملخص استشارتي من البوت الذكي:*\n\n` +
    `👤 الاسم: ${profile.name}\n` +
    `🏢 نوع المشروع: ${profile.businessType}\n` +
    `⚙️ الخدمة المطلوبة: ${profile.service}\n` +
    `🎯 الهدف: ${profile.goal}\n` +
    `🔥 أكبر تحدٍّ: ${profile.challenge}\n` +
    `💰 الميزانية: ${profile.budget}\n` +
    `⏱️ موعد البدء: ${profile.timeline}\n` +
    (profile.phone && profile.phone !== "تخطي" ? `📱 الجوال: ${profile.phone}\n` : "") +
    `\nأرجو التواصل لمناقشة التفاصيل. شكراً! 🙏`
  );

  const waLink = `${CONTACT_INFO.whatsapp}?text=${buildWAMessage()}`;
  const progress = Math.min((step / STEPS.length) * 100, 100);

  // Last message options for showing chips
  const lastBotMsgWithOptions = [...messages].reverse().find(m => m.sender === "bot" && m.options?.length);

  return (
    <>
      {/* Floating Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="fixed bottom-6 right-6 lg:bottom-10 lg:right-10 z-50 flex flex-col items-end gap-3"
          >
            {/* Notification bubble */}
            {showNotif && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.85 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                className="bg-[#040814] border border-accent/30 text-white text-xs rounded-2xl rounded-br-sm px-4 py-2.5 shadow-[0_0_20px_rgba(212,175,55,0.2)] max-w-[200px] text-right"
                dir="rtl"
              >
                <p className="font-bold text-accent text-[11px]">مساعد أركان الذكي 🤖</p>
                <p className="text-slate-300 text-[10px] mt-0.5">أهلاً! كيف يمكنني مساعدتك اليوم؟</p>
                <button onClick={() => setShowNotif(false)} className="absolute top-1 left-2 text-slate-600 hover:text-white text-xs">✕</button>
              </motion.div>
            )}

            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => { setIsOpen(true); setHasOpened(true); setShowNotif(false); }}
              className="relative w-16 h-16 bg-gradient-to-br from-[#D4AF37] to-[#C9A227] rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(212,175,55,0.45)] focus:outline-none"
            >
              <MessageSquare className="w-7 h-7 text-[#090D1A]" strokeWidth={2.5} />
              <span className="absolute inset-0 rounded-2xl border-2 border-[#D4AF37]/40 animate-ping" />
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 text-white text-[9px] font-black rounded-full flex items-center justify-center border-2 border-[#020509]">1</span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.92 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-6 right-6 lg:bottom-10 lg:right-10 z-50 w-[95vw] sm:w-[430px] h-[640px] max-h-[88vh] flex flex-col rounded-[2rem] overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.65),0_0_40px_rgba(212,175,55,0.08)] border border-white/10 bg-[#090D1A]"
            dir="rtl"
          >
            {/* Top accent line */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent z-10" />

            {/* ── Header ── */}
            <div className="relative flex items-center justify-between px-5 py-4 bg-[#040814]/95 border-b border-white/[0.07] flex-shrink-0 backdrop-blur-xl">
              <div className="absolute inset-0 bg-gradient-to-l from-accent/5 to-transparent pointer-events-none" />
              <div className="flex items-center gap-3 relative z-10">
                <div className="relative">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-accent/25 to-accent/5 border border-accent/30 flex items-center justify-center text-accent shadow-[0_0_15px_rgba(212,175,55,0.2)]">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 border-2 border-[#040814] rounded-full" />
                </div>
                <div className="text-right">
                  <h3 className="text-white font-black text-sm tracking-wide">أركان AI</h3>
                  <p className="text-emerald-400 text-[10px] font-medium flex items-center gap-1 justify-end">
                    <Zap className="w-3 h-3" />
                    متصل • يرد خلال ثوانٍ
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="relative z-10 w-8 h-8 bg-white/5 hover:bg-red-500/20 hover:border-red-500/30 border border-white/10 text-slate-400 hover:text-red-400 rounded-full flex items-center justify-center transition-all duration-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* ── Progress Bar ── */}
            {step < STEPS.length && (
              <div className="h-1 bg-white/[0.04] flex-shrink-0">
                <motion.div
                  className="h-full bg-gradient-to-r from-accent/80 via-accent to-[#F5D78E]"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                />
              </div>
            )}

            {/* ── Messages ── */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">

              {messages.map((msg, idx) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 14, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.22, delay: 0 }}
                >
                  {msg.sender === "bot" ? (
                    <div className="flex items-end gap-2 justify-end">
                      <div className="max-w-[85%] bg-[#0C1220] border border-white/[0.07] rounded-2xl rounded-br-sm p-4 text-right">
                        <p className="text-slate-100 text-sm leading-relaxed whitespace-pre-line">{msg.text}</p>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-accent/15 border border-accent/30 flex items-center justify-center text-accent shrink-0 mb-1">
                        <Bot className="w-4 h-4" />
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-end gap-2 justify-start">
                      <div className="max-w-[78%] bg-gradient-to-br from-accent to-[#C9A227] text-[#090D1A] rounded-2xl rounded-bl-sm px-4 py-3 text-right shadow-[0_4px_15px_rgba(212,175,55,0.25)]">
                        <p className="font-bold text-sm">{msg.text}</p>
                      </div>
                    </div>
                  )}

                  {/* Quick-reply chips — only show for the LATEST bot message that has options and we haven't passed that step */}
                  {msg.sender === "bot" && msg.options && msg.id === lastBotMsgWithOptions?.id && step < STEPS.length && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.15 }}
                      className="mt-2.5 flex flex-wrap gap-2 justify-end"
                    >
                      {msg.options.map((opt, i) => (
                        <motion.button
                          key={i}
                          initial={{ opacity: 0, scale: 0.88 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.05 + i * 0.04 }}
                          onClick={() => handleUserInput(opt)}
                          className="text-xs bg-white/[0.05] hover:bg-accent/20 border border-white/[0.08] hover:border-accent/50 text-slate-300 hover:text-white px-3.5 py-2 rounded-xl transition-all duration-200 font-medium"
                        >
                          {opt}
                        </motion.button>
                      ))}
                    </motion.div>
                  )}
                </motion.div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-end gap-2 justify-end"
                >
                  <div className="bg-[#0C1220] border border-white/[0.07] rounded-2xl rounded-br-sm px-4 py-3 flex gap-1.5 items-center">
                    {[0, 1, 2].map(i => (
                      <motion.span
                        key={i}
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.12 }}
                        className="w-2 h-2 rounded-full bg-accent/70"
                      />
                    ))}
                  </div>
                  <div className="w-8 h-8 rounded-full bg-accent/15 border border-accent/30 flex items-center justify-center text-accent shrink-0">
                    <Bot className="w-4 h-4" />
                  </div>
                </motion.div>
              )}

              {/* Summary Card */}
              {showSummary && !isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0.2, duration: 0.4 }}
                  className="bg-[#040814] border border-accent/30 rounded-2xl p-5 space-y-4 shadow-[0_0_30px_rgba(212,175,55,0.1)]"
                >
                  {/* Title */}
                  <div className="flex items-center gap-2 justify-end">
                    <span className="text-accent font-black text-sm">ملخص استشارتك الشخصية</span>
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  </div>

                  {/* Fields */}
                  <div className="space-y-2 text-right">
                    {[
                      { label: "الاسم", value: profile.name, emoji: "👤" },
                      { label: "نوع المشروع", value: profile.businessType, emoji: "🏢" },
                      { label: "الخدمة", value: profile.service, emoji: "⚙️" },
                      { label: "الهدف", value: profile.goal, emoji: "🎯" },
                      { label: "التحدي", value: profile.challenge, emoji: "🔥" },
                      { label: "الميزانية", value: profile.budget, emoji: "💰" },
                      { label: "موعد البدء", value: profile.timeline, emoji: "⏱️" },
                      { label: "الجوال", value: profile.phone && profile.phone !== "تخطي" ? profile.phone : "", emoji: "📱" },
                    ].filter(item => item.value).map((item, i) => (
                      <div key={i} className="flex items-center justify-between gap-2 text-xs border-b border-white/[0.05] pb-1.5">
                        <span className="text-slate-200 font-medium">{item.value}</span>
                        <span className="text-slate-500 shrink-0">{item.emoji} {item.label}</span>
                      </div>
                    ))}
                  </div>

                  {/* WhatsApp CTA */}
                  <motion.a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className="flex items-center justify-center gap-3 w-full bg-[#25D366] hover:bg-[#20bc5a] text-white py-4 rounded-xl font-black text-sm shadow-[0_0_20px_rgba(37,211,102,0.3)] transition-all duration-300"
                  >
                    <span>إرسال التفاصيل للفريق عبر واتساب</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.a>

                  <p className="text-slate-500 text-[10px] text-center">
                    سيتواصل معك خبير من فريقنا خلال ساعات قليلة 🕐
                  </p>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* ── Input Bar ── */}
            <div className="bg-[#040814]/95 border-t border-white/[0.07] p-3 flex-shrink-0 backdrop-blur-xl">
              {showSummary ? (
                <p className="text-slate-500 text-xs text-center py-1">
                  ✅ اضغط على الزر أعلاه لإرسال بياناتك للفريق
                </p>
              ) : (
                <div className="flex items-center gap-2" dir="rtl">
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputValue}
                    onChange={e => setInputValue(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && !isTyping && handleUserInput(inputValue)}
                    placeholder="اكتب ردك هنا أو اختر من الأزرار..."
                    disabled={isTyping}
                    className="flex-1 bg-white/[0.05] border border-white/[0.08] focus:border-accent/50 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none transition-all duration-200 text-right disabled:opacity-50"
                  />
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => !isTyping && handleUserInput(inputValue)}
                    disabled={!inputValue.trim() || isTyping}
                    className="w-11 h-11 bg-accent/20 hover:bg-accent disabled:opacity-30 disabled:cursor-not-allowed text-accent hover:text-[#090D1A] rounded-xl flex items-center justify-center transition-all duration-200 shrink-0"
                  >
                    <Send className="w-4 h-4 rotate-180" />
                  </motion.button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
