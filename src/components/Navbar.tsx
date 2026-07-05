"use client";

import {
  AnimatePresence,
  LazyMotion,
  domAnimation,
  m,
} from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { navLinks, site, waLink } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

function BrandMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <polygon
        points="24,3 42,13.5 42,34.5 24,45 6,34.5 6,13.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
      />
      <path
        d="M24 14c-4 5.5-6.5 9-6.5 12.5a6.5 6.5 0 0 0 13 0C30.5 23 28 19.5 24 14Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (open) {
        setHidden(false);
      } else if (y > 160 && y > lastY + 6) {
        setHidden(true);
      } else if (y < lastY - 6 || y <= 160) {
        setHidden(false);
      }
      lastY = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  return (
    <LazyMotion features={domAnimation} strict>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          hidden ? "-translate-y-full" : "translate-y-0"
        } ${
          scrolled || open
            ? "glass-nav shadow-card"
            : "bg-transparent"
        }`}
      >
        <nav
          aria-label="التنقل الرئيسي"
          className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8"
        >
          <Link
            href="#top"
            className={`flex items-center gap-3 transition-colors ${
              scrolled || open ? "text-honey-deep" : "text-amber-glow"
            }`}
          >
            <BrandMark />
            <span className="leading-tight">
              <span className="block font-display text-xl font-bold">
                Miel Naturel
              </span>
              <span
                className={`block text-xs tracking-wide ${
                  scrolled || open ? "text-bark" : "text-cream/80"
                }`}
              >
                ݣنون — عسل أصلي من مناحلنا
              </span>
            </span>
          </Link>

          <ul className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`nav-link text-sm font-semibold transition-colors hover:text-honey ${
                    scrolled ? "text-cocoa" : "text-cream"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <m.a
              whileTap={{ scale: 0.94 }}
              whileHover={{ y: -2 }}
              href={waLink("السلام عليكم، أود طلب عسل من متجركم 🍯")}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full bg-honey px-5 py-2.5 text-sm font-bold text-night shadow-gold transition-colors hover:bg-honey-light sm:flex"
            >
              <WhatsAppIcon className="h-4 w-4" />
              اطلب الآن
            </m.a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
              className={`flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full lg:hidden ${
                scrolled || open ? "text-cocoa" : "text-cream"
              }`}
            >
              <span
                className={`h-0.5 w-6 rounded bg-current transition-transform ${
                  open ? "translate-y-2 rotate-45" : ""
                }`}
              />
              <span
                className={`h-0.5 w-6 rounded bg-current transition-opacity ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`h-0.5 w-6 rounded bg-current transition-transform ${
                  open ? "-translate-y-2 -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </nav>

        <AnimatePresence initial={false}>
          {open ? (
            <m.div
              id="mobile-menu"
              key="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-sand lg:hidden"
            >
              <ul className="space-y-1 bg-cream/95 px-5 py-4 backdrop-blur-md">
                {navLinks.map((link, i) => (
                  <m.li
                    key={link.href}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i, duration: 0.3 }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="block rounded-xl px-4 py-3 font-semibold text-cocoa transition-colors hover:bg-parchment hover:text-honey-deep"
                    >
                      {link.label}
                    </a>
                  </m.li>
                ))}
                <li>
                  <a
                    href={waLink("السلام عليكم، أود طلب عسل من متجركم 🍯")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-honey px-4 py-3 font-bold text-night"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    {site.phoneDisplay}
                  </a>
                </li>
              </ul>
            </m.div>
          ) : null}
        </AnimatePresence>
      </header>
    </LazyMotion>
  );
}
