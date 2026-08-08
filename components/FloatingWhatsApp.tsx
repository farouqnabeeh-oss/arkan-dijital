"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import { CONTACT_INFO } from "@/lib/data";
import { useLanguage } from "./LanguageProvider";

export default function FloatingWhatsApp() {
  const { language, isRtl } = useLanguage();
  const [open, setOpen] = React.useState(false);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const message =
    language === "ar"
      ? "مرحباً أركان ديجيتال، أريد الاستفسار عن خدماتكم."
      : "Hello Arkan Digital, I'd like to ask about your services.";

  const href = `https://wa.me/${CONTACT_INFO.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;

  return (
    <div className={`fixed bottom-6 z-[60] ${isRtl ? "left-6" : "right-6"}`}>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className={`absolute bottom-16 ${isRtl ? "left-0" : "right-0"} w-64 bg-[#0a0f1e] border border-white/10 rounded-2xl shadow-2xl p-4 mb-1`}
          >
            <p className={`text-slate-200 text-sm font-medium mb-3 ${isRtl ? "text-right" : "text-left"}`}>
              {language === "ar"
                ? "أهلاً 👋 كيف نقدر نساعدك اليوم؟"
                : "Hi 👋 How can we help you today?"}
            </p>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full bg-[#25D366] text-white font-bold text-sm py-2.5 rounded-xl hover:brightness-110 transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              {language === "ar" ? "ابدأ محادثة واتساب" : "Start WhatsApp Chat"}
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setOpen((o) => !o)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        aria-label="WhatsApp"
        className="w-14 h-14 rounded-full bg-[#25D366] shadow-[0_4px_20px_rgba(37,211,102,0.4)] flex items-center justify-center text-white relative"
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20" />
        <AnimatePresence mode="wait">
          {open ? (
            <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X className="w-6 h-6" />
            </motion.span>
          ) : (
            <motion.span key="chat" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
              <MessageCircle className="w-6 h-6 fill-white/10" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
