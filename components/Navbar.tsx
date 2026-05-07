"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { IconMenu2, IconX } from "@tabler/icons-react";
import { useState } from "react";

const NAV_LINKS = [
  { href: "#how", label: "How it works" },
  { href: "#why", label: "Why it matters" },
  { href: "#pilot", label: "The pilot" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 8);
  });

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div
        className="transition-[background-color,border-color,backdrop-filter] duration-300"
        style={{
          backgroundColor: scrolled ? "rgba(240, 237, 230, 0.85)" : "transparent",
          backdropFilter: scrolled ? "saturate(140%) blur(10px)" : "none",
          WebkitBackdropFilter: scrolled ? "saturate(140%) blur(10px)" : "none",
          borderBottom: scrolled
            ? "0.5px solid var(--color-smoke)"
            : "0.5px solid transparent",
        }}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex max-w-(--container-content) items-center justify-between px-6 py-4 md:px-8"
        >
          <a
            href="#top"
            className="font-display text-[20px] leading-none text-(--color-ink) hover:text-(--color-primary-dark)"
          >
            Good Neighbour
            <span className="ml-1 text-(--color-primary)">.</span>
          </a>

          <ul className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-[14px] font-medium text-(--color-ink) transition-colors duration-150 hover:text-(--color-primary-dark)"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#get-involved"
            className="hidden items-center gap-1 rounded-(--radius-md) bg-(--color-primary) px-5 py-2.5 text-[14px] font-medium text-white transition-colors duration-150 hover:bg-(--color-primary-dark) md:inline-flex"
          >
            Get involved
          </a>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-(--radius-md) text-(--color-ink) hover:bg-(--color-primary-subtle) md:hidden"
          >
            {open ? <IconX size={20} /> : <IconMenu2 size={20} />}
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="md:hidden"
            style={{
              backgroundColor: "rgba(240, 237, 230, 0.98)",
              backdropFilter: "saturate(140%) blur(10px)",
              WebkitBackdropFilter: "saturate(140%) blur(10px)",
              borderBottom: "0.5px solid var(--color-smoke)",
            }}
          >
            <ul className="mx-auto flex max-w-(--container-content) flex-col gap-1 px-6 py-4">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-(--radius-md) px-3 py-3 text-[15px] font-medium text-(--color-ink) hover:bg-(--color-primary-subtle)"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href="#get-involved"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center rounded-(--radius-md) bg-(--color-primary) px-5 py-3 text-[15px] font-medium text-white"
                >
                  Get involved
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
