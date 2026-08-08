"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface CTAButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "whatsapp";
  icon?: LucideIcon;
  iconPosition?: "left" | "right";
  className?: string;
  external?: boolean;
}

export default function CTAButton({
  children,
  href,
  onClick,
  variant = "primary",
  icon: Icon,
  iconPosition = "right",
  className = "",
  external = false,
}: CTAButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center px-6 py-3.5 rounded-full font-semibold text-sm transition-all duration-300 cursor-pointer select-none tracking-wide focus:outline-none focus:ring-2 focus:ring-accent/50";
  
  const variants = {
    primary:
      "bg-gold-gradient text-[#090D1A] shadow-gold hover:shadow-gold-lg border border-transparent font-bold",
    secondary:
      "bg-transparent text-accent border border-accent/40 hover:border-accent hover:bg-accent/5",
    whatsapp:
      "bg-[#25D366] text-white hover:bg-[#20ba5a] shadow-[0_4px_15px_rgba(37,211,102,0.3)] hover:shadow-[0_8px_25px_rgba(37,211,102,0.5)] font-bold",
  };

  const buttonContent = (
    <>
      {Icon && iconPosition === "left" && (
        <Icon className={`w-4 h-4 mr-2 ${variant === "primary" ? "text-[#090D1A]" : ""}`} />
      )}
      <span>{children}</span>
      {Icon && iconPosition === "right" && (
        <Icon className={`w-4 h-4 ml-2 ${variant === "primary" ? "text-[#090D1A]" : ""}`} />
      )}
    </>
  );

  const containerClasses = `${baseClasses} ${variants[variant]} ${className}`;

  if (href) {
    if (external) {
      return (
        <motion.a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={containerClasses}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
        >
          {buttonContent}
        </motion.a>
      );
    }

    return (
      <motion.div
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        className="inline-block"
      >
        <Link href={href} className={containerClasses}>
          {buttonContent}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      onClick={onClick}
      className={containerClasses}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      type="button"
    >
      {buttonContent}
    </motion.button>
  );
}
