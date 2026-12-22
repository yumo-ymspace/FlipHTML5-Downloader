"use client";

import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function LayoutShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main className="pt-16 sm:pt-20 md:pt-24 flex-grow mobile-safe-bottom">
        {children}
      </main>
      <Footer />
    </>
  );
}
