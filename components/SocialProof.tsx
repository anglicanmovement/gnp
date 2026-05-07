"use client";

import { motion, type Variants } from "framer-motion";
import { IconHome, IconHomeHeart } from "@tabler/icons-react";
import { CountUp } from "./CountUp";

const ease = [0.16, 1, 0.3, 1] as const;

const stats = [
  { to: 9, suffix: "", label: "households surround every home" },
  { to: 50, suffix: "%", label: "lower mortality risk with strong social ties" },
  { to: 5, suffix: "+", label: "neighbours known correlates with markedly higher life satisfaction" },
  { to: 1, suffix: "", label: "extra known neighbour is enough to begin the chain reaction" },
];

// Grid cell metadata. Center is "you"; surrounding 8 are neighbours.
// Delay map: center first, cardinals second, diagonals last — radial reveal.
type Cell = {
  label: string;
  isYou?: boolean;
  delay: number;
};

const row1: Cell[] = [
  { label: "Across", delay: 0.45 },
  { label: "Across", delay: 0.3 },
  { label: "Across", delay: 0.45 },
];
const row2: Cell[] = [
  { label: "Left", delay: 0.3 },
  { label: "You", isYou: true, delay: 0.1 },
  { label: "Right", delay: 0.3 },
];
const row3: Cell[] = [
  { label: "Behind", delay: 0.45 },
  { label: "Behind", delay: 0.3 },
  { label: "Behind", delay: 0.45 },
];

const cellVariant: Variants = {
  hidden: { opacity: 0, scale: 0.85 },
  show: (delay: number) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, delay, ease },
  }),
};

function HouseCell({ cell }: { cell: Cell }) {
  return (
    <motion.div
      custom={cell.delay}
      variants={cellVariant}
      whileHover={{ scale: 1.04 }}
      transition={{ type: "tween", duration: 0.15 }}
      className={
        cell.isYou
          ? "flex aspect-square flex-col items-center justify-center gap-1 rounded-(--radius-md) bg-(--color-primary) px-2 text-center text-[10px] font-semibold text-white"
          : "flex aspect-square flex-col items-center justify-center gap-1 rounded-(--radius-md) border-[1.5px] border-(--color-secondary-subtle) bg-(--color-secondary-subtle)/60 px-2 text-center text-[10px] font-medium text-(--color-secondary-dark)"
      }
    >
      {cell.isYou ? (
        <IconHomeHeart size={28} aria-hidden />
      ) : (
        <IconHome size={26} aria-hidden />
      )}
      <span>{cell.label}</span>
    </motion.div>
  );
}

function Divider({ label }: { label: string }) {
  return (
    <div className="my-2 flex items-center gap-3" aria-hidden>
      <div className="h-0 flex-1 border-t-[1.5px] border-dashed border-(--color-smoke)" />
      <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-(--color-stone)">
        {label}
      </span>
      <div className="h-0 flex-1 border-t-[1.5px] border-dashed border-(--color-smoke)" />
    </div>
  );
}

export function SocialProof() {
  return (
    <section
      id="why"
      className="bg-(--color-surface) py-20 md:py-28"
      style={{ borderTop: "0.5px solid var(--color-smoke)" }}
    >
      <div className="mx-auto max-w-(--container-content) px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 0.6, ease }}
          className="max-w-2xl"
        >
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.07em] text-(--color-secondary-dark)">
            Why it matters
          </p>
          <h2 className="font-display text-[32px] leading-[1.15] text-(--color-ink) md:text-[44px]">
            Backed by science.{" "}
            <span className="text-(--color-stone)">Proven by neighbours.</span>
          </h2>
          <p className="mt-4 text-[17px] leading-[1.65] text-(--color-stone)">
            Knowing your neighbours isn&apos;t just pleasant — it&apos;s
            protective. The connection between neighbourly relationships and
            health, safety, and disaster resilience is one of the most
            replicated findings in public health research.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.55, delay: i * 0.08, ease }}
              className="rounded-(--radius-lg) border-[0.5px] border-(--color-smoke) bg-(--color-white) p-5 md:p-6"
            >
              <p className="font-display text-[36px] leading-none text-(--color-primary-dark) md:text-[44px]">
                <CountUp to={s.to} suffix={s.suffix} />
              </p>
              <p className="mt-3 text-[13px] leading-[1.5] text-(--color-stone)">
                {s.label}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-[1fr_auto] md:items-center md:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6, ease }}
          >
            <h3 className="font-display text-[26px] leading-[1.2] text-(--color-ink) md:text-[32px]">
              The nine-household model.
            </h3>
            <p className="mt-3 text-[16px] leading-[1.65] text-(--color-stone)">
              Every home has nine households immediately surrounding it. These
              are the people closest to you in an emergency, closest to you in
              daily life, and the most natural starting point for meaningful
              connection.
            </p>
            <p className="mt-3 text-[16px] leading-[1.65] text-(--color-stone)">
              The model is deliberately modest. It doesn&apos;t ask you to
              befriend the entire suburb — just the people right next to you.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-10% 0px" }}
            className="mx-auto w-full max-w-[360px] rounded-(--radius-lg) border-[0.5px] border-(--color-smoke) bg-(--color-white) p-5"
          >
            <div className="grid grid-cols-3 gap-2">
              {row1.map((c, i) => (
                <HouseCell key={`r1-${i}`} cell={c} />
              ))}
            </div>
            <Divider label="The road" />
            <div className="grid grid-cols-3 gap-2">
              {row2.map((c, i) => (
                <HouseCell key={`r2-${i}`} cell={c} />
              ))}
            </div>
            <Divider label="Back fence" />
            <div className="grid grid-cols-3 gap-2">
              {row3.map((c, i) => (
                <HouseCell key={`r3-${i}`} cell={c} />
              ))}
            </div>

            <div className="mt-5 flex items-center justify-center gap-5 text-[12px] text-(--color-stone)">
              <span className="inline-flex items-center gap-2">
                <span
                  aria-hidden
                  className="inline-block h-3 w-3 rounded-(--radius-sm) bg-(--color-primary)"
                />
                Your home
              </span>
              <span className="inline-flex items-center gap-2">
                <span
                  aria-hidden
                  className="inline-block h-3 w-3 rounded-(--radius-sm) border-[1.5px] border-(--color-secondary-subtle) bg-(--color-secondary-subtle)"
                />
                Your nine
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
