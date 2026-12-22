"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export type AccordionTone =
  | "peach"
  | "lavender"
  | "mint"
  | "sky"
  | "rose"
  | "butter";

const toneStyles: Record<AccordionTone, { badge: string; open: string }> = {
  peach: {
    badge: "bg-[var(--color-pastel-peach)] text-[var(--color-primary-dark)]",
    open: "bg-[var(--color-primary)] text-white",
  },
  lavender: {
    badge: "bg-[var(--color-pastel-lavender)] text-[#5c4bc4]",
    open: "bg-[#8d7bec] text-white",
  },
  mint: {
    badge: "bg-[var(--color-pastel-mint)] text-[var(--color-success)]",
    open: "bg-[#35bf8f] text-white",
  },
  sky: {
    badge: "bg-[var(--color-pastel-sky)] text-[#2b74a8]",
    open: "bg-[#4fa3dc] text-white",
  },
  rose: {
    badge: "bg-[var(--color-pastel-rose)] text-[#b64968]",
    open: "bg-[#e0708f] text-white",
  },
  butter: {
    badge: "bg-[var(--color-pastel-butter)] text-[#a27114]",
    open: "bg-[#e3b341] text-white",
  },
};

interface AccordionProps {
  question: string;
  answer: string;
  index?: number;
  tone?: AccordionTone;
}

export default function Accordion({
  question,
  answer,
  index,
  tone = "peach",
}: AccordionProps) {
  const [isOpen, setIsOpen] = useState(false);
  const colors = toneStyles[tone];

  return (
    <div
      className={`group rounded-2xl border backdrop-blur-sm transition-all duration-300 ${
        isOpen
          ? "border-[var(--color-primary)]/20 bg-white/95 shadow-[0_18px_40px_-28px_rgba(52,45,74,0.35)]"
          : "border-white/80 bg-white/70 hover:border-[var(--color-primary)]/15 hover:bg-white/90"
      }`}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3.5 sm:px-6 sm:py-4 flex items-center gap-3 sm:gap-4 text-left rounded-2xl"
        aria-expanded={isOpen}
      >
        {index !== undefined && (
          <span
            className={`hidden sm:inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold tabular-nums ${colors.badge}`}
            aria-hidden="true"
          >
            {String(index + 1).padStart(2, "0")}
          </span>
        )}
        <span className="flex-1 font-semibold text-[var(--color-text)] text-sm sm:text-base pr-2">
          {question}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${
            isOpen
              ? colors.open
              : "bg-[var(--color-bg-warm)] text-[var(--color-text-muted)] group-hover:text-[var(--color-text-secondary)]"
          }`}
        >
          <ChevronDown className="w-5 h-5" aria-hidden="true" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.26, ease: [0.23, 1, 0.32, 1] }}
            className="overflow-hidden"
          >
            <div className="mx-4 mb-4 sm:mx-6 sm:mb-5 rounded-xl bg-[var(--color-bg)]/85 p-4 text-[var(--color-text-secondary)] text-sm sm:text-[15px] leading-relaxed">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
