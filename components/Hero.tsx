"use client";

import { motion, type Variants } from "framer-motion";
import { IconArrowRight, IconCheck } from "@tabler/icons-react";

const ease = [0.16, 1, 0.3, 1] as const;

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

const eyebrow: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
};

export function Hero() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ backgroundColor: "var(--color-surface)" }}
    >
      <div className="mx-auto max-w-(--container-content) px-6 pt-32 pb-20 md:px-8 md:pt-44 md:pb-32">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-3xl"
        >
          <motion.p
            variants={eyebrow}
            className="mb-6 inline-flex items-center gap-2 rounded-(--radius-pill) bg-(--color-secondary-subtle) px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.07em] text-(--color-secondary-dark)"
          >
            <span
              aria-hidden
              className="inline-block h-1.5 w-1.5 rounded-full bg-(--color-secondary)"
            />
            Wellington · Aotearoa New Zealand
          </motion.p>

          <h1 className="font-display text-(--color-ink)">
            <motion.span
              variants={item}
              className="block text-[40px] leading-[1.05] tracking-[-0.01em] md:text-[64px]"
            >
              Get to know
            </motion.span>
            <motion.span
              variants={item}
              className="block text-[40px] leading-[1.05] tracking-[-0.01em] md:text-[64px]"
            >
              the{" "}
              <span className="relative inline-block">
                nine households
                <motion.span
                  aria-hidden
                  initial={{ scaleX: 0, originX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.7, delay: 1.1, ease }}
                  className="absolute right-0 -bottom-1 left-0 block h-[6px] origin-left rounded-(--radius-pill) bg-(--color-primary)"
                />
              </span>
            </motion.span>
            <motion.span
              variants={item}
              className="block text-[40px] leading-[1.05] tracking-[-0.01em] text-(--color-stone) md:text-[64px]"
            >
              right next door.
            </motion.span>
          </h1>

          <motion.p
            variants={item}
            className="mt-8 max-w-2xl text-[17px] leading-[1.65] text-(--color-stone) md:text-[18px]"
          >
            Modern life moves fast. The connections that once wove
            neighbourhoods together have quietly come undone — but rebuilding
            them is simpler than you think. The Good Neighbour Project starts
            with the nine households closest to your front door.
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap gap-3">
            <motion.a
              href="#get-involved"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
              className="inline-flex items-center gap-2 rounded-(--radius-md) bg-(--color-primary) px-6 py-3 text-[15px] font-semibold text-white transition-colors duration-150 hover:bg-(--color-primary-dark)"
            >
              Join the Wellington pilot
              <IconArrowRight size={18} aria-hidden />
            </motion.a>
            <motion.a
              href="#how"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
              className="inline-flex items-center gap-2 rounded-(--radius-md) border-[1.5px] border-(--color-primary) bg-transparent px-6 py-3 text-[15px] font-semibold text-(--color-primary) transition-colors duration-150 hover:bg-(--color-primary-subtle)"
            >
              How it works
            </motion.a>
          </motion.div>

          <motion.ul
            variants={item}
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-(--color-stone)"
          >
            <li className="inline-flex items-center gap-1.5">
              <IconCheck
                size={16}
                className="text-(--color-secondary)"
                aria-hidden
              />
              Free to join
            </li>
            <li className="inline-flex items-center gap-1.5">
              <IconCheck
                size={16}
                className="text-(--color-secondary)"
                aria-hidden
              />
              Pilot launching 2026
            </li>
            <li className="inline-flex items-center gap-1.5">
              <IconCheck
                size={16}
                className="text-(--color-secondary)"
                aria-hidden
              />
              Built for one block at a time
            </li>
          </motion.ul>
        </motion.div>
      </div>
    </section>
  );
}
