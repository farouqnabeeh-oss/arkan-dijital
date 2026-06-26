"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import { CONTACT_INFO } from "@/lib/data";

export default function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  // Auto-show a tooltip after 4 seconds to prompt conversion
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  const handleOpenChat = () => {
    const message = encodeURIComponent("Hello Arkan Digital, I am visiting your website and would like to inquire about your services.");
    window.open(`${CONTACT_INFO.whatsapp}?text=${message}`, "_blank");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Tooltip Popup */}
      <AnimatePresence>
        {showTooltip && !isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className="mb-3 mr-1 bg-[#0F172A] border border-accent/25 text-slate-100 p-3.5 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.5)] max-w-xs text-sm relative glass-panel"
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowTooltip(false);
              }}
              className="absolute top-2 right-2 text-slate-400 hover:text-accent transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
            <div className="pr-4">
              <span className="font-semibold text-accent block mb-0.5">Need instant growth?</span>
              <p className="text-slate-300 text-xs">Chat with our digital strategy advisor on WhatsApp now!</p>
            </div>
            {/* Soft triangle */}
            <div className="absolute right-6 bottom-[-6px] w-3 h-3 bg-[#0F172A] border-r border-b border-accent/25 transform rotate-45"></div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main WhatsApp Button */}
      <motion.button
        onClick={handleOpenChat}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-14 h-14 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-full flex items-center justify-center shadow-[0_10px_25px_rgba(37,211,102,0.4)] cursor-pointer relative group border border-[#25D366]/20"
        title="Chat on WhatsApp"
      >
        {/* Pulsing Outer Rings */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-40 animate-ping -z-10"></span>
        <span className="absolute inset-[-4px] rounded-full border border-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 animate-pulse"></span>
        
        <MessageCircle className="w-7 h-7 fill-white stroke-none" />
      </motion.button>
    </div>
  );
}
