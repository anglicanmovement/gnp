"use client";

import { motion, type Variants } from "framer-motion";
import {
  IconHomeMove,
  IconCompass,
  IconHandStop,
  IconCheck,
  IconArrowRight,
} from "@tabler/icons-react";

const ease = [0.16, 1, 0.3, 1] as const;

type Tier = {
  icon: typeof IconHomeMove;
  stripe: string;
  title: string;
  tagline: string;
  bullets: string[];
  cta: string;
  ctaHref: string;
  featured?: boolean;
  badge?: string;
};

const tiers: Tier[] = [
  {
    icon: IconHomeMove,
    stripe: "var(--color-secondary)",
    title: "Join your block",
    tagline: "Be one of the nine households at your first gathering.",
    bullets: [
      "Free to participate",
      "One short, in-person introduction",
      "Opt-in to the directory",
      "About two hours total in month one",
    ],
    cta: "Sign up to the pilot",
    ctaHref: "mailto:david@goodneighbour.nz?subject=Join%20the%20pilot",
  },
  {
    icon: IconCompass,
    stripe: "var(--color-primary)",
    title: "Host a cluster",
    tagline:
      "Be the person who organises the first gathering on your street — with full support.",
    bullets: [
      "Facilitation toolkit (printed map, conversation cards)",
      "1-to-1 onboarding with project lead",
      "Templates for invites and the directory",
      "Light touch; no public-speaking required",
    ],
    cta: "Become a host",
    ctaHref: "mailto:david@goodneighbour.nz?subject=Host%20a%20cluster",
    featured: true,
    badge: "Most useful",
  },
  {
    icon: IconHandStop,
    stripe: "var(--color-info)",
    title: "Support the work",
    tagline:
      "You don’t have to host to help. Champion the project, donate, or share.",
    bullets: [
      "Introduce GNP to your local council ward",
      "One-off or recurring donation",
      "Share the project with your network",
      "Volunteer at city-wide rollout",
    ],
    cta: "Get in touch",
    ctaHref: "mailto:david@goodneighbour.nz?subject=Support%20the%20work",
  },
];

const cardVariant: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease },
  }),
};

export function WaysToGetInvolved() {
  return (
    <section
      id="get-involved"
      className="bg-(--color-white) py-20 md:py-28"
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
            Get involved
          </p>
          <h2 className="font-display text-[32px] leading-[1.15] text-(--color-ink) md:text-[44px]">
            Three ways in.{" "}
            <span className="text-(--color-stone)">Pick the one that fits.</span>
          </h2>
          <p className="mt-4 text-[17px] leading-[1.65] text-(--color-stone)">
            The pilot launches in Wellington in 2026. Whether you want to
            participate, host the introduction on your block, or quietly back
            the work, there&apos;s a way in for you.
          </p>
        </motion.div>

        <div id="pilot" className="mt-12 grid gap-6 md:grid-cols-3">
          {tiers.map((t, i) => {
            const Icon = t.icon;
            const isFeatured = t.featured === true;
            return (
              <motion.article
                key={t.title}
                custom={i}
                variants={cardVariant}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-10% 0px" }}
                whileHover={{ y: -4 }}
                transition={{ type: "tween", duration: 0.2, ease: "easeOut" }}
                className={
                  "relative flex flex-col overflow-hidden rounded-(--radius-lg) bg-(--color-white) " +
                  (isFeatured
                    ? "border-[1.5px] border-(--color-primary)"
                    : "border-[0.5px] border-(--color-smoke)")
                }
              >
                <div
                  className="h-[6px]"
                  style={{ backgroundColor: t.stripe }}
                  aria-hidden
                />
                {t.badge && (
                  <span className="absolute top-5 right-5 inline-flex items-center rounded-(--radius-pill) bg-(--color-primary-subtle) px-3 py-1 text-[11px] font-semibold tracking-[0.06em] text-(--color-primary-dark) uppercase">
                    {t.badge}
                  </span>
                )}
                <div className="flex flex-1 flex-col p-6">
                  <div
                    className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-(--radius-md)"
                    style={{
                      backgroundColor: isFeatured
                        ? "var(--color-primary-subtle)"
                        : t.stripe === "var(--color-secondary)"
                          ? "var(--color-secondary-subtle)"
                          : "var(--color-info-subtle)",
                    }}
                    aria-hidden
                  >
                    <Icon
                      size={24}
                      style={{
                        color: isFeatured
                          ? "var(--color-primary-dark)"
                          : t.stripe === "var(--color-secondary)"
                            ? "var(--color-secondary-dark)"
                            : "var(--color-info-dark)",
                      }}
                    />
                  </div>
                  <h3 className="text-[20px] font-semibold leading-[1.3] text-(--color-ink)">
                    {t.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-(--color-stone)">
                    {t.tagline}
                  </p>
                  <ul className="my-6 flex flex-col gap-3">
                    {t.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2 text-[14px] leading-[1.5] text-(--color-ink)"
                      >
                        <IconCheck
                          size={18}
                          className="mt-0.5 flex-shrink-0 text-(--color-secondary)"
                          aria-hidden
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <motion.a
                    href={t.ctaHref}
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.15 }}
                    className={
                      "mt-auto inline-flex items-center justify-center gap-2 rounded-(--radius-md) px-5 py-3 text-[14px] font-semibold transition-colors duration-150 " +
                      (isFeatured
                        ? "bg-(--color-primary) text-white hover:bg-(--color-primary-dark)"
                        : "border-[1.5px] border-(--color-primary) text-(--color-primary) hover:bg-(--color-primary-subtle)")
                    }
                  >
                    {t.cta}
                    <IconArrowRight size={16} aria-hidden />
                  </motion.a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
