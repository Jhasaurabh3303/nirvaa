"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, Loader2 } from "lucide-react";

const ease = [0.21, 0.47, 0.32, 0.98] as const;

type Status = "idle" | "loading" | "success" | "error";

export default function Hero() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;

    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed }),
      });

      let data;
      try {
        data = await res.json();
      } catch {
        throw new Error("Something went wrong on the server.");
      }

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <section className="relative overflow-hidden">
      {/* ── Background Decoration ── */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-1/2 top-[8%] h-[480px] w-[min(680px,100vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(124,106,239,0.07)_0%,rgba(93,229,213,0.04)_40%,transparent_70%)] blur-[80px]" />
      </div>

      <div className="relative mx-auto max-w-5xl px-6 pb-24 pt-36 md:pb-32 md:pt-48">
        <div className="flex flex-col items-center text-center">
          {/* ── Badge ── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.1 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/15 bg-accent-light/60 px-4 py-1.5 text-[13px] font-medium text-accent">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
              Early Access · Now Open
            </span>
          </motion.div>

          {/* ── Headline ── */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.2 }}
            className="mt-8 text-[clamp(2.25rem,5.5vw,4.25rem)] font-semibold leading-[1.08] tracking-[-0.03em]"
          >
            <span className="text-neutral-900">Your health records.</span>
            <br />
            <span className="text-neutral-400">Organized. Secure.</span>
            <br />
            <span className="text-neutral-400">Always with you.</span>
          </motion.h1>

          {/* ── Description ── */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.3 }}
            className="mt-6 max-w-lg text-[17px] leading-relaxed text-neutral-500"
          >
            A secure digital vault for all your medical documents.
            Prescriptions, lab reports, bills, and more — organized and
            always accessible.
          </motion.p>

          {/* ── Email Form ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.4 }}
            className="mt-10 w-full max-w-md"
            id="waitlist"
          >
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, ease }}
                  className="flex flex-col items-center gap-2 py-2"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-emerald-200/60 bg-emerald-50">
                    <Check size={18} className="text-emerald-600" />
                  </div>
                  <p className="mt-1 text-[15px] font-medium text-neutral-900">
                    You&apos;re on the list
                  </p>
                  <p className="text-sm text-neutral-500">
                    We&apos;ll reach out when it&apos;s your turn.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col gap-3 sm:flex-row"
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === "error") setStatus("idle");
                    }}
                    placeholder="Enter your email"
                    required
                    autoComplete="email"
                    aria-label="Email address"
                    className="h-12 flex-1 rounded-xl border border-neutral-200 bg-white px-4 text-[15px] text-neutral-900 outline-none transition-all duration-200 placeholder:text-neutral-400 focus:border-accent/40 focus:ring-2 focus:ring-accent/10"
                  />
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-accent px-6 text-[15px] font-medium text-white transition-colors duration-200 hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === "loading" ? (
                      <Loader2 size={16} className="animate-spin" />
                    ) : (
                      <>
                        Join Waitlist
                        <ArrowRight size={15} />
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>

            {/* Error message */}
            <AnimatePresence>
              {status === "error" && errorMsg && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-3 text-sm text-red-500"
                  role="alert"
                >
                  {errorMsg}
                </motion.p>
              )}
            </AnimatePresence>

            {/* Trust line */}
            {status !== "success" && (
              <p className="mt-4 text-[13px] text-neutral-400">
                Free during early access · No credit card required
              </p>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}