import React from "react";
import { getQaData } from "@/qa";
import { Metadata } from "next";
import Accordion, { type AccordionTone } from "@/components/ui/Accordion";
import { HelpCircle, Mail } from "lucide-react";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Frequently Asked Questions - FlipHTML5 Downloader",
  description:
    "Find answers to common questions about FlipHTML5 Downloader. Learn how to download flipbooks as PDF, troubleshoot issues, and more.",
  keywords: [
    "FAQ",
    "frequently asked questions",
    "fliphtml5 help",
    "download guide",
    "flipbook converter help",
  ],
  openGraph: {
    title: "Frequently Asked Questions - FlipHTML5 Downloader",
    description:
      "Find answers to common questions about FlipHTML5 Downloader. Learn how to download flipbooks as PDF, troubleshoot issues, and more.",
    type: "website",
  },
};

const tones: AccordionTone[] = [
  "peach",
  "lavender",
  "mint",
  "sky",
  "rose",
  "butter",
];

export default function QAPage() {
  const qaData = getQaData();
  // FAQ Schema for SEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: qaData.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      {/* FAQ Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="relative min-h-screen bg-[var(--color-bg)] py-10 sm:py-16 px-4 overflow-x-hidden">
        {/* Background gradient mesh */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden gradient-mesh" />
        <div
          aria-hidden="true"
          className="fixed inset-0 pointer-events-none overflow-hidden"
        >
          <div className="orb -left-24 top-24 h-64 w-64 bg-[var(--color-pastel-peach)]" />
          <div className="orb -right-24 top-48 h-72 w-72 bg-[var(--color-pastel-lavender)] animate-float-slower" />
          <div className="orb bottom-16 left-1/3 h-56 w-56 bg-[var(--color-pastel-mint)] opacity-40" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10 sm:mb-14">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/70 px-4 py-1.5 text-[11px] sm:text-xs font-semibold tracking-wide text-[var(--color-text-secondary)] shadow-sm backdrop-blur-sm mb-5">
              <HelpCircle
                className="h-3.5 w-3.5 text-[var(--color-primary)]"
                aria-hidden="true"
              />
              Help center
            </div>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[var(--color-text)] mb-4">
              Frequently Asked{" "}
              <span className="text-gradient">Questions</span>
            </h1>
            <p className="text-sm sm:text-base text-[var(--color-text-secondary)] font-light max-w-2xl mx-auto leading-relaxed">
              Everything you need to know about FlipHTML5 Downloader. Can&apos;t
              find what you&apos;re looking for? Reach us at{" "}
              <a
                href="mailto:yumo@ymspace.dev"
                className="text-[var(--color-primary)] font-medium hover:underline"
              >
                yumo@ymspace.dev
              </a>
              .
            </p>
          </div>

          {/* Q&A List */}
          <div className="space-y-3 sm:space-y-4">
            {qaData.map((item, index) => (
              <Accordion
                key={index}
                question={item.question}
                answer={item.answer}
                index={index}
                tone={tones[index % tones.length]}
              />
            ))}
          </div>

          {/* Contact CTA */}
          <div className="mt-10 sm:mt-14">
            <div className="relative overflow-hidden rounded-3xl border border-white/80 bg-gradient-to-br from-[var(--color-pastel-peach)] via-white to-[var(--color-pastel-lavender)] p-6 sm:p-9 text-center shadow-[0_18px_44px_-30px_rgba(52,45,74,0.4)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[var(--color-pastel-butter)] opacity-60 blur-2xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-12 -left-10 h-36 w-36 rounded-full bg-[var(--color-pastel-sky)] opacity-50 blur-2xl"
              />
              <div className="relative">
                <div className="mx-auto mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[var(--color-primary-dark)] shadow-sm">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="font-display text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-1.5">
                  Still have questions?
                </p>
                <p className="text-sm text-[var(--color-text-secondary)] mb-5">
                  Send us a note and we&apos;ll get back to you.
                </p>
                <a
                  href="mailto:yumo@ymspace.dev"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-dark)] text-white rounded-xl font-semibold text-sm shadow-[0_10px_22px_-10px_rgba(238,106,60,0.9)] transition-all duration-200 hover:brightness-105 active:scale-[0.97]"
                >
                  Email us at yumo@ymspace.dev
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
