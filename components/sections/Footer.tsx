"use client";

import { motion } from "framer-motion";

const ease = [0.21, 0.47, 0.32, 0.98] as const;

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, ease }}
      className="bg-footer"
    >
      <div className="mx-auto max-w-5xl px-6 py-16 md:py-20">
        {/* ── Brand ── */}
        <div className="flex flex-col items-center text-center">
          <span className="text-[15px] font-semibold tracking-[0.18em] text-white">
            NIRVAA
          </span>
          <p className="mt-3 max-w-xs text-[14px] leading-relaxed text-neutral-500">
            A secure digital vault for your health records.
            Organized and always accessible.
          </p>
        </div>

        {/* ── Divider ── */}
        <div className="mx-auto my-10 h-px w-full max-w-xs bg-neutral-800" />

        {/* ── Bottom Row ── */}
        <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between">
          <p className="text-[13px] text-neutral-600">
            © {new Date().getFullYear()} NIRVAA. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-[13px] text-neutral-600 transition-colors duration-150 hover:text-neutral-400"
            >
              Privacy
            </a>
            <a
              href="#"
              className="text-[13px] text-neutral-600 transition-colors duration-150 hover:text-neutral-400"
            >
              Terms
            </a>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
