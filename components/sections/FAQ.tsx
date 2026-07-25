"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

/* ── Animation ── */
const ease = [0.21, 0.47, 0.32, 0.98] as const;

/* ── FAQ Data ── */
interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "What exactly is NIRVAA?",
    answer:
      "NIRVAA is a secure digital vault for your health records. Think of it as a safe, organized home for every medical document you and your family have — prescriptions, lab reports, bills, insurance papers, and more.",
  },
  {
    question: "Is my data safe?",
    answer:
      "Your documents are encrypted and stored securely. We don't access your health records, and we never share or sell your data to anyone. Your privacy is non-negotiable.",
  },
  {
    question: "What types of documents can I store?",
    answer:
      "Prescriptions, lab reports, medical bills, discharge summaries, vaccination records, health insurance documents, and imaging reports. If it's a health document, NIRVAA can store it.",
  },
  {
    question: "Is it free?",
    answer:
      "NIRVAA is completely free during early access. When we introduce paid plans later, early access users will always receive special benefits.",
  },
  {
    question: "Can I manage records for my family?",
    answer:
      "Absolutely. You can store and organize health records for your entire family — parents, children, spouse — all under one account.",
  },
  {
    question: "What features are coming next?",
    answer:
      "We're building AI-powered features including intelligent document search, easy-to-understand report explanations, a personal health timeline, and tools to help you prepare for doctor visits.",
  },
];

/* ── Component ── */
export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  function toggle(index: number) {
    setOpenIndex((prev) => (prev === index ? null : index));
  }

  return (
    <section className="py-24 md:py-32" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-2xl px-6">
        {/* ── Section Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease }}
          className="text-center"
        >
          <p className="text-[13px] font-medium uppercase tracking-[0.15em] text-accent">
            FAQ
          </p>
          <h2
            id="faq-heading"
            className="mt-3 text-[clamp(1.75rem,4vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-neutral-900"
          >
            Common questions
          </h2>
        </motion.div>

        {/* ── Accordion ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease, delay: 0.1 }}
          className="mt-12 divide-y divide-neutral-100"
          role="list"
        >
          {faqs.map((faq, index) => (
            <AccordionItem
              key={faq.question}
              faq={faq}
              isOpen={openIndex === index}
              onToggle={() => toggle(index)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ── Accordion Item ── */
function AccordionItem({
  faq,
  isOpen,
  onToggle,
}: {
  faq: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div role="listitem">
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors duration-150"
      >
        <span className="text-[15px] font-medium text-neutral-900">
          {faq.question}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.2, ease }}
          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-neutral-400"
        >
          <Plus size={16} strokeWidth={2} />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease }}
            className="overflow-hidden"
          >
            <p className="pb-5 pr-10 text-[14px] leading-relaxed text-neutral-500">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
