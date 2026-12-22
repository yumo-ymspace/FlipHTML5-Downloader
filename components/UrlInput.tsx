"use client";

import React from "react";
import { BookOpen, ArrowRight } from "lucide-react";
interface UrlInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
}

const EXAMPLE_URL =
  "https://fliphtml5.com/REZIDE/The-Glasshouse_merged/The_Glasshouse/";

export default function UrlInput({ value, onChange, onSubmit }: UrlInputProps) {
  const hasValue = value.trim().length > 0;

  return (
    <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-white/85 backdrop-blur-xl border border-white/80 shadow-[0_18px_40px_-24px_rgba(52,45,74,0.28)] p-3 sm:p-4 md:p-5 transition-shadow duration-300 focus-within:shadow-[0_24px_54px_-22px_rgba(238,106,60,0.35)]">
      {/* Pastel gradient hairline */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#ffb38a] via-[#c9b8ff] to-[#9fe3d0]"
      />
      {/* Soft corner wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[var(--color-pastel-lavender)] opacity-55 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -left-16 h-40 w-40 rounded-full bg-[var(--color-pastel-mint)] opacity-45 blur-2xl"
      />

      <div className="relative flex items-center gap-1.5 sm:gap-2 rounded-xl sm:rounded-2xl bg-[var(--color-bg)]/85 border-2 border-[var(--color-border-light)] focus-within:bg-white focus-within:border-[var(--color-primary)]/35 transition-colors duration-200">
        <div className="pl-2.5 sm:pl-4">
          <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-[var(--color-pastel-peach)] text-[var(--color-primary-dark)]">
            <BookOpen className="h-4 w-4 sm:h-[18px] sm:w-[18px]" aria-hidden="true" />
          </div>
        </div>
        <input
          type="text"
          placeholder="Paste FlipHTML5 book URL here..."
          aria-label="FlipHTML5 book URL"
          className="flex-1 min-w-0 bg-transparent py-4 sm:py-5 pr-1 text-sm sm:text-base md:text-lg font-body text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] outline-none border-none focus:outline-none"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onSubmit()}
        />
        <button
          onClick={onSubmit}
          disabled={!hasValue}
          aria-label="Convert to PDF"
          className="group/btn relative mr-2 sm:mr-3 flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-dark)] text-white shadow-[0_8px_20px_-8px_rgba(238,106,60,0.8)] transition-all duration-200 hover:brightness-105 active:scale-95 disabled:opacity-35 disabled:grayscale disabled:shadow-none disabled:active:scale-100"
        >
          <ArrowRight
            className="h-4 w-4 sm:h-5 sm:w-5 transition-transform duration-200 group-hover/btn:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      </div>

      <p className="relative mt-2.5 sm:mt-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[10px] sm:text-xs text-[var(--color-text-muted)] text-center px-2">
        <span>Try an example:</span>
        <button
          type="button"
          onClick={() => onChange(EXAMPLE_URL)}
          className="max-w-full truncate rounded-full bg-[var(--color-pastel-butter)]/70 px-2.5 py-1 sm:py-0.5 text-[var(--color-primary-dark)] hover:bg-[var(--color-pastel-butter)] transition-colors cursor-pointer font-medium"
        >
          {EXAMPLE_URL}
        </button>
      </p>
    </div>
  );
}
