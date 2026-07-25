"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled
          ? "bg-surface/80 backdrop-blur-2xl border-b border-neutral-200/60 shadow-[0_1px_3px_rgba(0,0,0,0.02)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        {/* Wordmark */}
        <a
          href="/"
          aria-label="NIRVAA Home"
          className="select-none text-[15px] font-semibold tracking-[0.18em] text-neutral-900"
        >
          NIRVAA
        </a>

        {/* CTA */}
        <a
          href="#waitlist"
          className="inline-flex items-center rounded-full border border-neutral-200/80 px-4 py-2 text-[13px] font-medium text-neutral-700 transition-all duration-200 hover:border-neutral-300 hover:bg-white/60 hover:text-neutral-900"
        >
          Join Waitlist
        </a>
      </nav>
    </motion.header>
  );
}
