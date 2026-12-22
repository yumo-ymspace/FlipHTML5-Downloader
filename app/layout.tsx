import type { Metadata, Viewport } from "next";
import { Playfair_Display, Source_Sans_3, JetBrains_Mono } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css"; // Global styles
import LayoutShell from "@/components/LayoutShell";

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-source-sans",
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: {
    default:
      "FlipHTML5 Downloader - Download Flipbook as PDF | FlipBook Converter",
    template: "%s | FlipHTML5 Downloader",
  },
  description:
    "Download FlipHTML5 flipbooks as high-quality PDF files instantly. Free online flipbook converter and reader. Extract, convert, and save your favorite flipbooks in seconds.",
  keywords: [
    "fliphtml5 downloader",
    "flipbook converter",
    "flipbook to pdf",
    "download flipbook",
    "fliphtml5 pdf converter",
    "online flipbook reader",
    "flipbook extractor",
  ],
  authors: [{ name: "FlipBook Downloader Team" }],
  creator: "FlipBook Downloader",
  publisher: "FlipBook Downloader",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: process.env.NEXT_PUBLIC_BASE_URL || "https://ymspace.dev",
    siteName: "FlipHTML5 Downloader",
    title: "FlipHTML5 Downloader - Convert Flipbooks to PDF",
    description:
      "Download FlipHTML5 flipbooks as high-quality PDF files instantly. Free online flipbook converter and reader.",
    images: [
      {
        url: `${process.env.NEXT_PUBLIC_BASE_URL || "https://ymspace.dev"}/icon-512.png`,
        width: 51,
        height: 512,
        alt: "FlipHTML5 Downloader - Convert Flipbooks to PDF",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FlipHTML5 Downloader - Convert Flipbooks to PDF",
    description:
      "Download FlipHTML5 flipbooks as high-quality PDF files instantly. Free online flipbook converter and reader.",
    images: [
      `${process.env.NEXT_PUBLIC_BASE_URL || "https://ymspace.dev"}/icon-512.png`,
    ],
  },
  alternates: {
    canonical: process.env.NEXT_PUBLIC_BASE_URL || "https://ymspace.dev",
  },
  category: "Technology",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#ee6a3c",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${playfair.variable} ${sourceSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <meta
          name="google-site-verification"
          content="QCsWKNVR3PEe7cNdqsmrhRw0uV7shSJD0zD6GffGgTs"
        />
        <meta name="yandex-verification" content="e647953438a9f448" />
        <meta name="msvalidate.01" content="36F36D784E65ACD735FA9D567AF15F1D" />
        <meta
          name="impact-site-verification"
          content="2c7610d2-20d5-4076-a41b-53e2718927f6"
        />
      </head>
      <body
        suppressHydrationWarning
        className="bg-[var(--color-bg)] font-body antialiased flex flex-col min-h-screen"
      >
        <LayoutShell>{children}</LayoutShell>
        <Toaster
          position="top-center"
          richColors
          toastOptions={{
            style: {
              borderRadius: "16px",
              border: "1px solid var(--color-border)",
              boxShadow: "var(--shadow-lg)",
            },
          }}
        />
      </body>
    </html>
  );
}
