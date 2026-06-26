import React from "react";
import { motion } from "framer-motion";
import CTAButton from "@/components/CTAButton";
import { CheckCircle } from "lucide-react";

type GlassCardProps = {
  service?: {
    id: string;
    title: string;
    arabicTitle: string;
    shortDesc: string;
    iconName: string;
    benefits: string[];
    kpis?: { label: string; value: string }[];
  };
  language: "en" | "ar";
  isRtl: boolean;
  waLink: string;
  href: string;
  children?: React.ReactNode;
  className?: string;
};

export default function GlassCard({
  service,
  language = "en",
  isRtl = false,
  waLink = "#",
  href = "#",
  children,
  className,
}: GlassCardProps) {
  const Icon = service?.iconName ? (require("lucide-react")[service.iconName] as any) : require("lucide-react").Briefcase;
  const combinedClass = `relative group overflow-hidden rounded-[2.5rem] bg-[#090D1A]/60 backdrop-blur-xl p-8 lg:p-10 border border-white/5 hover:border-accent/40 transition-all duration-500 shadow-2xl ${className ?? ''}`;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 40 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      className={combinedClass}
    >
      {/* Glow */}
      <div className="absolute top-0 right-0 w-40 h-40 bg-accent/5 rounded-full blur-[60px] pointer-events-none group-hover:bg-accent/15 transition-colors duration-700" />

      <div className="relative z-10 space-y-8 flex flex-col flex-1">
        {children ? (
          children
        ) : (
          <>
            <div className={`flex justify-between items-start ${isRtl ? "flex-row-reverse" : ""}`}>
              <div className="w-16 h-16 rounded-[1.25rem] bg-gradient-to-br from-[#040814] to-[#0A101E] border border-accent/20 flex items-center justify-center text-accent shadow-inner group-hover:scale-110 transition-transform duration-500">
                <Icon className="w-8 h-8 drop-shadow-[0_0_10px_rgba(212,175,55,0.5)]" />
              </div>
              {service?.kpis?.[0] && (
                <span className="text-xs font-black tracking-widest uppercase text-white bg-accent/10 border border-accent/20 px-4 py-2 rounded-full backdrop-blur-md shadow-[0_0_15px_rgba(212,175,55,0.1)]">
                  {service.kpis[0].value} {service.kpis[0].label}
                </span>
              )}
            </div>
            <div className={isRtl ? "text-right" : "text-left"}>
              <h3 className="text-2xl sm:text-3xl font-black text-white group-hover:text-gold-gradient transition-colors duration-500">
                {language === "ar" ? service?.arabicTitle : service?.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mt-4 font-light">
                {service?.shortDesc}
              </p>
            </div>
            <ul className={`space-y-3 mt-auto ${isRtl ? "text-right" : "text-left"}`}>
              {service?.benefits?.slice(0, 3).map((benefit, idx) => (
                <li key={idx} className={`flex items-start gap-3 ${isRtl ? "flex-row-reverse" : ""}`}>
                  <CheckCircle className="w-5 h-5 text-emerald-400/80 shrink-0 mt-0.5" />
                  <span className="text-slate-300 text-sm font-medium">{benefit}</span>
                </li>
              ))}
            </ul>
            <div className={`flex flex-wrap items-center gap-4 ${isRtl ? "justify-end" : "justify-start"}`}>
              <CTAButton href={href} variant="primary" className="text-xs sm:text-sm py-3 px-6 font-bold uppercase tracking-widest">
                {language === "ar" ? "التفاصيل" : "View Details"}
              </CTAButton>
              <CTAButton href={waLink} variant="whatsapp" external className="text-xs sm:text-sm py-3 px-6 font-bold uppercase tracking-widest bg-[#128C7E]/10 border-[#128C7E]/30 text-[#25D366] hover:bg-[#128C7E]/20">
                {language === "ar" ? "طلب استشارة" : "Inquire Now"}
              </CTAButton>
            </div>
          </>
        )}
      </div>
    </motion.div>
  );
}
