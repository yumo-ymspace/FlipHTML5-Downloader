import Link from "next/link";

const linkClass =
  "text-white/70 hover:text-[var(--color-pastel-peach)] transition-colors duration-200";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-[#2f3559] via-[#343b66] to-[#3f3568] text-white mt-auto">
      {/* Soft pastel glows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-[#ff9a6c] opacity-20 blur-3xl" />
        <div className="absolute right-0 -bottom-28 h-72 w-72 rounded-full bg-[#b8a4ff] opacity-20 blur-3xl" />
        <div className="absolute left-1/2 top-0 h-48 w-48 rounded-full bg-[#8fe0c5] opacity-10 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Developer Info */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <img
                src="/icon-512.png"
                alt=""
                aria-hidden="true"
                className="h-8 w-8 rounded-lg"
              />
              <span className="font-display text-lg font-bold tracking-tight">
                FlipHTML5{" "}
                <span className="text-[var(--color-pastel-peach)]">
                  Downloader
                </span>
              </span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              This project is developed by{" "}
              <a
                href="https://ymspace.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--color-pastel-peach)] hover:text-white transition-colors"
              >
                ymspace.dev
              </a>
            </p>
            <p className="text-white/70 text-sm mt-2">
              Contact:{" "}
              <a
                href="mailto:yumo@ymspace.dev"
                className="text-[var(--color-pastel-peach)] hover:text-white transition-colors"
              >
                yumo@ymspace.dev
              </a>
            </p>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-white/45 mb-4">
              Quick Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className={linkClass}>
                  Home
                </Link>
              </li>
              <li>
                <Link href="/qa" className={linkClass}>
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/policy" className={linkClass}>
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" className={linkClass}>
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <a
                  href="https://github.com/yumo-ymspace/FlipHTML5-Downloader"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  GitHub
                </a>
              </li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-white/45 mb-4">
              Community
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="mailto:yumo@ymspace.dev" className={linkClass}>
                  Contact Support
                </a>
              </li>
              <li>
                <Link href="/qa" className={linkClass}>
                  Help &amp; troubleshooting
                </Link>
              </li>
            </ul>
          </div>

          {/* Copyright Info */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-white/45 mb-4">
              Copyright
            </h3>
            <p className="text-white/70 text-sm">
              © {currentYear} ymspace.dev. All rights reserved.
            </p>
            <p className="text-white/45 text-xs mt-2 leading-relaxed">
              Reproduction or use of this project code without permission is
              prohibited.
            </p>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/55">
          <p>
            © {currentYear}{" "}
            <a
              href="https://ymspace.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              ymspace.dev
            </a>
            . All rights reserved.
          </p>
          <p className="text-white/40">
            Made for readers who like their books offline.
          </p>
        </div>
      </div>
    </footer>
  );
}
