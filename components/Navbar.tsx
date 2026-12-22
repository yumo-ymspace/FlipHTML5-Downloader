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
          ? "py-2 sm:py-3 glass shadow-sm"
          : "py-4 sm:py-6 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 sm:gap-3 group">
          <img
            src="/icon-512.png"
            alt="Fliphtml5 Downloader"
            className="w-9 h-9 sm:w-11 sm:h-11"
          />
          <div>
            <span className="font-display text-base sm:text-xl font-bold tracking-tight text-[var(--color-text)]">
              Fliphtml5
            </span>
            <span className="font-display text-base sm:text-xl font-light text-[var(--color-primary)] ml-1">
              Downloader
            </span>
          </div>
        </Link>

        {/* Nav Links */}
        <div className="flex items-center gap-2">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                target={link.external ? "_blank" : "_self"}
                rel={link.external ? "noopener noreferrer" : undefined}
                className={`relative flex items-center gap-2.5 px-3 sm:px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                  isActive
                    ? "text-[var(--color-primary)]"
                    : "text-[var(--color-text-secondary)] hover:text-[var(--color-text)]"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute inset-0 bg-[var(--color-primary)]/5 rounded-xl"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <link.icon className="w-4 h-4 relative z-10" />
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
