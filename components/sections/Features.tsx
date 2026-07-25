"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Smartphone,
  Users,
  Lock,
  FolderOpen,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

/* ── Animation Variants ── */
const ease = [0.21, 0.47, 0.32, 0.98] as const;

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease },
  },
};

/* ── Feature Data ── */
interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: ShieldCheck,
    title: "One Secure Vault",
    description:
      "Prescriptions, lab reports, medical bills, discharge summaries, vaccination records — everything stored securely together.",
  },
  {
    icon: Smartphone,
    title: "Access From Anywhere",
    description:
      "Pull up any record in seconds, from any device. No more digging through drawers or old emails.",
  },
  {
    icon: Users,
    title: "Your Family Covered",
    description:
      "Manage health records for your parents, children, and everyone you care for. One account, entire family.",
  },
  {
    icon: Lock,
    title: "Private by Design",
    description:
      "Your health data stays encrypted and secure. We never access, share, or sell your information. Ever.",
  },
  {
    icon: FolderOpen,
    title: "Effortlessly Organized",
    description:
      "Documents neatly categorized and easy to search. Finding what you need takes seconds, not hours.",
  },
  {
    icon: Sparkles,
    title: "AI-Powered · Coming Soon",
    description:
      "Smart search, report explanations, personal health timelines, and doctor visit prep — all on the way.",
  },
];

/* ── Component ── */
export default function Features() {
  return (
    <section className="relative py-24 md:py-32" aria-labelledby="features-heading">
      <div className="mx-auto max-w-5xl px-6">
        {/* ── Section Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease }}
          className="mx-auto max-w-xl text-center"
        >
          <p className="text-[13px] font-medium uppercase tracking-[0.15em] text-accent">
            Features
          </p>
          <h2
            id="features-heading"
            className="mt-3 text-[clamp(1.75rem,4vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-neutral-900"
          >
            Everything in one place
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-neutral-500">
            No more lost prescriptions, scattered files, or frantic searches.
            NIRVAA keeps every health document organized and accessible.
          </p>
        </motion.div>

        {/* ── Feature Grid ── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((feature) => (
            <FeatureCard key={feature.title} feature={feature} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ── Feature Card ── */
function FeatureCard({ feature }: { feature: Feature }) {
  const Icon = feature.icon;

  return (
    <motion.article
      variants={itemVariants}
      className="group rounded-2xl border border-neutral-100 bg-white p-7 transition-shadow duration-300 hover:shadow-[0_2px_12px_rgba(0,0,0,0.04)]"
    >
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-accent/[0.07]">
        <Icon size={20} className="text-accent" strokeWidth={1.8} />
      </div>
      <h3 className="text-[15px] font-semibold text-neutral-900">
        {feature.title}
      </h3>
      <p className="mt-2 text-[14px] leading-relaxed text-neutral-500">
        {feature.description}
      </p>
    </motion.article>
  );
}
