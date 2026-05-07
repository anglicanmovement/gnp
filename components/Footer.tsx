"use client";

import { motion } from "framer-motion";
import { IconMail, IconArrowUpRight } from "@tabler/icons-react";

const ease = [0.16, 1, 0.3, 1] as const;

const navColumns = [
  {
    heading: "The project",
    links: [
      { label: "How it works", href: "#how" },
      { label: "Why it matters", href: "#why" },
      { label: "The pilot", href: "#pilot" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    heading: "Get involved",
    links: [
      { label: "Join your block", href: "#get-involved" },
      { label: "Host a cluster", href: "#get-involved" },
      { label: "Support the work", href: "#get-involved" },
    ],
  },
];

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.6, ease }}
      className="bg-(--color-secondary-dark) text-white"
    >
      <div className="mx-auto max-w-(--container-content) px-6 py-16 md:px-8 md:py-20">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="font-display text-[22px] leading-none text-white">
              Good Neighbour
              <span className="ml-1 text-(--color-accent)">.</span>
            </p>
            <p className="mt-4 max-w-xs text-[14px] leading-[1.65] text-white/75">
              Strengthening Wellington, one neighbour at a time. A community
              resilience project starting on a single block — and growing from
              there.
            </p>
            <a
              href="mailto:david@goodneighbour.nz"
              className="mt-6 inline-flex items-center gap-2 text-[14px] font-medium text-white underline underline-offset-4 hover:text-(--color-accent)"
            >
              <IconMail size={16} aria-hidden />
              david@goodneighbour.nz
            </a>
          </div>

          {navColumns.map((col) => (
            <div key={col.heading}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.07em] text-(--color-accent)">
                {col.heading}
              </p>
              <ul className="mt-4 flex flex-col gap-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-[14px] text-white/80 transition-colors duration-150 hover:text-white"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.07em] text-(--color-accent)">
              Project lead
            </p>
            <p className="mt-4 text-[14px] leading-[1.6] text-white/80">
              David Cross
              <br />
              Wellington City, Aotearoa
            </p>
            <a
              href="mailto:david@goodneighbour.nz?subject=Good%20Neighbour%20Project"
              className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-white/90 underline underline-offset-4 hover:text-(--color-accent)"
            >
              Get in touch
              <IconArrowUpRight size={14} aria-hidden />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-[12px] text-white/60 md:flex-row md:items-center">
          <p>
            © {new Date().getFullYear()} The Good Neighbour Project · Wellington,
            Aotearoa New Zealand
          </p>
          <p>Built locally. Pilot launching 2026.</p>
        </div>
      </div>
    </motion.footer>
  );
}
