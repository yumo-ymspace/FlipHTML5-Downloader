"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, HelpCircle } from "lucide-react";
import { motion } from "motion/react";

const navLinks = [
  { name: "FAQ", href: "/qa", icon: HelpCircle, external: false },
  {
    name: "FlipHtml5",
    href: "https://fliphtml5.com/exploring/",
    icon: BookOpen,
    external: true,
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "py-2 sm:py-2.5 glass shadow-[0_6px_24px_-14px_rgba(52,45,74,0.24)] border-b border-white/60"
          : "py-4 sm:py-6 bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 sm:gap-2.5 group">
          <img
            src="/icon-512.png"
            alt="Fliphtml5 Downloader"
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3"
          />
          <div className="flex items-baseline">
            <span className="font-display text-base sm:text-xl font-bold tracking-tight text-[var(--color-text)]">
              FlipHTML5
            </span>
            <span className="font-display text-base sm:text-xl font-semibold text-gradient ml-1">
              Downloader
            </span>
          </div>
        </Link>

        {/* Nav Links */}
        <div className="flex items-center gap-1 sm:gap-2">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                target={link.external ? "_blank" : "_self"}
                rel={link.external ? "noopener noreferrer" : undefined}
                className={`relative flex items-center gap-2 px-3 sm:px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors duration-200 ${
                  isActive
                    ? "text-[var(--color-primary-dark)]"
                    : "text-[var(--color-text-secondary)] hover:text-[var(--color-text)] hover:bg-white/55"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute inset-0 rounded-xl bg-gradient-to-br from-[var(--color-pastel-peach)] via-white to-[var(--color-pastel-lavender)] shadow-sm ring-1 ring-[var(--color-primary)]/10"
                    transition={{ type: "spring", bounce: 0.15, duration: 0.45 }}
                  />
                )}
                <link.icon className="w-4 h-4 relative z-10" aria-hidden="true" />
                <span className="relative z-10 hidden sm:inline">
                  {link.name}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
