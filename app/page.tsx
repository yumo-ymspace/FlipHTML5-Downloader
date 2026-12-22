import React, { Suspense } from "react";
import { Metadata } from "next";
import { Layers, Gem, ShieldCheck } from "lucide-react";
import FlipDownloaderClient from "@/components/FlipDownloaderClient";

export const metadata: Metadata = {
  title: "FlipHTML5 Downloader - Download Flipbook as PDF Instantly",
  description:
    "Convert and download FlipHTML5 flipbooks as high-quality PDF files. Free online flipbook converter with instant PDF extraction.",
  keywords: [
    "fliphtml5 downloader",
    "flipbook to pdf",
    "download fliphtml5",
    "flipbook converter",
    "free pdf converter",
    "online flipbook download",
  ],
  openGraph: {
    title: "FlipHTML5 Downloader - Download Flipbook as PDF Instantly",
    description:
      "Convert and download FlipHTML5 flipbooks as high-quality PDF files. Free online flipbook converter.",
    type: "website",
  },
};

const features = [
  {
    title: "Batch-ready",
    description:
      "Queue as many links as you like — each one converts independently with its own progress.",
    icon: Layers,
    iconBg: "bg-[var(--color-pastel-peach)]",
    iconColor: "text-[var(--color-primary-dark)]",
    glow: "bg-[var(--color-pastel-peach)]",
  },
  {
    title: "Original quality",
    description:
      "Pages keep their original dimensions and crisp 95% JPEG quality, ready to print or archive.",
    icon: Gem,
    iconBg: "bg-[var(--color-pastel-lavender)]",
    iconColor: "text-[#6d5bd0]",
    glow: "bg-[var(--color-pastel-lavender)]",
  },
  {
    title: "Private by design",
    description:
      "Pages are assembled into the PDF right in your browser — no account, nothing uploaded to us.",
    icon: ShieldCheck,
    iconBg: "bg-[var(--color-pastel-mint)]",
    iconColor: "text-[var(--color-success)]",
    glow: "bg-[var(--color-pastel-mint)]",
  },
];

export default function FlipDownloader() {
  return (
    <div
      className="relative min-h-screen bg-[var(--color-bg)] font-body overflow-x-hidden"
      suppressHydrationWarning
    >
      {/* Background gradient mesh */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden gradient-mesh" />

      {/* Soft drifting pastel orbs */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none overflow-hidden"
      >
        <div className="orb -left-24 top-20 h-72 w-72 bg-[var(--color-pastel-peach)]" />
        <div className="orb -right-24 top-36 h-80 w-80 bg-[var(--color-pastel-lavender)] animate-float-slower" />
        <div className="orb bottom-10 left-1/4 h-64 w-64 bg-[var(--color-pastel-mint)] opacity-40" />
        <div className="orb bottom-24 right-1/4 h-56 w-56 bg-[var(--color-pastel-sky)] opacity-35 animate-float-slower" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 md:py-10">
        {/* Hero Section */}
        <div className="mb-8 sm:mb-10 md:mb-12 text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/70 px-4 py-1.5 text-[11px] sm:text-xs font-semibold tracking-wide text-[var(--color-text-secondary)] shadow-sm backdrop-blur-sm mb-5 sm:mb-6">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#f0906a] opacity-70 [animation:soft-pulse_2.4s_ease-in-out_infinite]" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-primary)]" />
            </span>
            Free
            <span className="text-[var(--color-border)]">·</span>
            No sign-up
            <span className="text-[var(--color-border)]">·</span>
            Works in your browser
          </div>
          <h1
            className="font-display text-[2rem] leading-[1.08] sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--color-text)] mb-3 sm:mb-4 text-balance"
            suppressHydrationWarning
          >
            Transform FlipHTML5 into
            <span className="block text-gradient mt-1 sm:mt-2 pb-1">
              beautiful PDFs
            </span>
          </h1>
          <p
            className="text-sm sm:text-base md:text-lg text-[var(--color-text-secondary)] font-light leading-relaxed max-w-2xl mx-auto px-2"
            suppressHydrationWarning
          >
            Paste a flipbook link and get a print-ready PDF in seconds —
            original quality, no account needed.
          </p>
        </div>

        {/* Client logic for downloader */}
        <div id="downloader-section">
          <Suspense
            fallback={
              <div className="rounded-2xl sm:rounded-3xl border border-white/70 bg-white/70 p-4 sm:p-6 shadow-lg backdrop-blur-sm">
                <div className="h-[60px] sm:h-[76px] w-full rounded-xl sm:rounded-2xl skeleton" />
                <div className="mx-auto mt-4 h-3 w-56 rounded-full skeleton" />
              </div>
            }
          >
            <FlipDownloaderClient />
          </Suspense>
        </div>

        {/* Feature strip */}
        <div className="mt-12 sm:mt-16">
          <div className="grid gap-3 sm:gap-4 sm:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group relative overflow-hidden rounded-2xl border border-white/70 bg-white/65 p-4 sm:p-5 backdrop-blur-sm shadow-sm hover-lift"
              >
                <div
                  aria-hidden="true"
                  className={`absolute -right-8 -top-8 h-24 w-24 rounded-full ${feature.glow} opacity-70 blur-2xl transition-transform duration-500 group-hover:scale-125`}
                />
                <div
                  className={`relative inline-flex h-10 w-10 items-center justify-center rounded-xl ${feature.iconBg} ${feature.iconColor} shadow-sm`}
                >
                  <feature.icon className="h-[18px] w-[18px]" aria-hidden="true" />
                </div>
                <h2 className="relative mt-3 text-sm font-semibold text-[var(--color-text)]">
                  {feature.title}
                </h2>
                <p className="relative mt-1 text-xs sm:text-[13px] leading-relaxed text-[var(--color-text-secondary)]">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
