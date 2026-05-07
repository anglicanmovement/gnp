"use client";

import { AnimatePresence, motion } from "framer-motion";
import { IconPlus } from "@tabler/icons-react";
import { useState } from "react";

const ease = [0.16, 1, 0.3, 1] as const;

const faqs = [
  {
    q: "Do I have to host or organise anything?",
    a: "No. Most participants simply turn up to the gathering, exchange names, and stay in the directory. Hosts are optional and well-supported with a facilitation toolkit.",
  },
  {
    q: "What if my neighbours aren't interested?",
    a: "Most clusters see strong engagement once one neighbour starts the conversation. The households that don't participate aren't a failure — even one or two new connections measurably improves the resilience of the whole block.",
  },
  {
    q: "Is this an app or a club?",
    a: "Neither. It's a model and a small toolkit (printed map, conversation cards, optional opt-in directory). The technology is deliberately lightweight — most of the value lives in the in-person introduction, not in software.",
  },
  {
    q: "What's the time commitment?",
    a: "About two hours total in the first month — a one-hour gathering plus a few minutes filling in the directory. After that, occasional check-ins as you choose. There's no ongoing meeting schedule.",
  },
  {
    q: "Why specifically nine households?",
    a: "It's the natural cluster around any home: three across the road, one each side, three behind. Manageable to know by name, large enough to reach a meaningful slice of the street.",
  },
  {
    q: "Does it work in apartments and townhouses?",
    a: "Yes. We adapt the model to floors and stairwells — the nearest nine units instead of the nearest nine houses. The principle is the same: get to know the people directly around you.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="bg-(--color-surface) py-20 md:py-28"
      style={{ borderTop: "0.5px solid var(--color-smoke)" }}
    >
      <div className="mx-auto max-w-3xl px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 0.6, ease }}
        >
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.07em] text-(--color-secondary-dark)">
            Frequently asked
          </p>
          <h2 className="font-display text-[32px] leading-[1.15] text-(--color-ink) md:text-[44px]">
            The questions{" "}
            <span className="text-(--color-stone)">we hear most.</span>
          </h2>
        </motion.div>

        <ul className="mt-10 flex flex-col gap-3">
          {faqs.map((f, i) => {
            const isOpen = openIndex === i;
            return (
              <motion.li
                key={f.q}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-5% 0px" }}
                transition={{ duration: 0.45, delay: i * 0.05, ease }}
                className="overflow-hidden rounded-(--radius-lg) border-[0.5px] border-(--color-smoke) bg-(--color-white)"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[16px] font-semibold text-(--color-ink) hover:bg-(--color-primary-subtle)/30 md:px-6 md:py-5"
                >
                  <span>{f.q}</span>
                  <motion.span
                    aria-hidden
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.2, ease }}
                    className="flex-shrink-0 text-(--color-primary)"
                  >
                    <IconPlus size={20} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      id={`faq-panel-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease }}
                      style={{ overflow: "hidden" }}
                    >
                      <p className="px-5 pb-5 text-[15px] leading-[1.65] text-(--color-stone) md:px-6 md:pb-6">
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </ul>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10 text-center text-[14px] text-(--color-stone)"
        >
          Got a question that&apos;s not here?{" "}
          <a
            href="mailto:david@goodneighbour.nz"
            className="font-semibold text-(--color-primary) underline underline-offset-4 hover:text-(--color-primary-dark)"
          >
            Email David
          </a>
          .
        </motion.p>
      </div>
    </section>
  );
}
