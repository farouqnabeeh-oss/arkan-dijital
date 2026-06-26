"use client";

import React, { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function PremiumEffectsProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isLoaded, setIsLoaded] = useState(false);
  const [progress, setProgress] = useState(0);

  // 1. Preloader simulation
  useEffect(() => {
    // Check if loaded in this session to prevent repetitive loaders
    const sessionLoaded = sessionStorage.getItem("arkan_preloaded");
    if (sessionLoaded) {
      setIsLoaded(true);
      return;
    }

    // Lock body scroll during preload
    document.body.style.overflow = "hidden";

    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.floor(Math.random() * 8) + 4;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        setTimeout(() => {
          setIsLoaded(true);
          sessionStorage.setItem("arkan_preloaded", "true");
          // Unlock body scroll
          document.body.style.overflow = "";
        }, 400); // Small delay for visual completion
      }
      setProgress(currentProgress);
    }, 60);

    return () => {
      clearInterval(interval);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <>
      {/* ═══════════ LUXURY PRELOADER ═══════════ */}
      <AnimatePresence>
        {!isLoaded && (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20, transition: { duration: 0.6, ease: "easeInOut" } }}
            className="fixed inset-0 z-[9999] bg-[#020509] flex flex-col items-center justify-center select-none"
          >
            {/* Ambient background glow behind logo */}
            <div className="absolute w-[500px] h-[500px] rounded-full bg-accent/5 blur-[120px] pointer-events-none" />

            <div className="relative flex flex-col items-center text-center max-w-xs px-4">
              {/* Pulsing Glowing Logo */}
              <motion.div
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{
                  scale: [0.95, 1.05, 0.95],
                  opacity: 1,
                }}
                transition={{
                  scale: { duration: 2.5, repeat: Infinity, ease: "easeInOut" },
                  opacity: { duration: 0.6 },
                }}
                className="relative w-40 h-40 flex items-center justify-center drop-shadow-[0_0_30px_rgba(212,175,55,0.25)] mb-8"
              >
                <Image
                  src="/arkan.png"
                  alt="Arkan Digital"
                  width={160}
                  height={160}
                  className="object-contain"
                  priority
                />
              </motion.div>

              {/* Progress Percentage */}
              <motion.span
                className="text-gold-gradient font-black text-xl tracking-widest mb-3 select-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {progress}%
              </motion.span>

              {/* Sleek Progress Bar Container */}
              <div className="w-48 h-[2px] bg-white/5 rounded-full overflow-hidden relative">
                {/* Active progress bar */}
                <motion.div
                  className="absolute inset-y-0 left-0 bg-gold-gradient rounded-full"
                  style={{ width: `${progress}%` }}
                  transition={{ ease: "easeOut" }}
                />
                {/* Glowing light sweep */}
                <motion.div
                  className="absolute inset-y-0 w-8 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                  animate={{ left: ["-20%", "120%"] }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
                />
              </div>

              {/* Minimal sub-text */}
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.25em] mt-6">
                Engineering Growth
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══════════ PAGE TRANSITIONS ═══════════ */}
      <AnimatePresence mode="wait">
        <motion.div
          key={pathname}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
          className="w-full min-h-full"
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </>
  );
}
