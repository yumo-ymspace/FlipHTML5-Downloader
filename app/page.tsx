import React, { Suspense } from "react";
import { Metadata } from "next";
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

export default function FlipDownloader() {
  return (
    <div
      className="min-h-screen bg-[var(--color-bg)] font-body overflow-x-hidden"
      suppressHydrationWarning
    >
      {/* Background gradient mesh */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden gradient-mesh" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16">
        {/* Hero Section */}
        <div className="mb-8 sm:mb-12 md:mb-16 text-center max-w-4xl mx-auto">
          <h1
            className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--color-text)] mb-3 sm:mb-4 leading-[1.1] text-balance"
            suppressHydrationWarning
          >
            Transform Fliphtml5 to
            <span className="block text-gradient mt-1 sm:mt-2">
              Beautiful PDFs
            </span>
          </h1>
          <p
            className="text-sm sm:text-base md:text-lg text-[var(--color-text-secondary)] font-light leading-relaxed max-w-2xl mx-auto px-2"
            suppressHydrationWarning
          >
            Extract high-quality PDFs from FlipHTML5 publications in seconds.
          </p>
        </div>

        {/* Client logic for downloader */}
        <div id="downloader-section" className="mb-10 sm:mb-16">
          <Suspense
            fallback={
              <div className="p-4 sm:p-6 bg-white/50 rounded-2xl sm:rounded-3xl min-h-[100px] sm:min-h-[120px] animate-pulse border border-[var(--color-border-light)]" />
            }
          >
            <FlipDownloaderClient />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
