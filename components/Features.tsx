"use client";

import { motion, type Variants } from "framer-motion";
import {
  IconMapPin,
  IconUsersGroup,
  IconHeartHandshake,
} from "@tabler/icons-react";

const ease = [0.16, 1, 0.3, 1] as const;

const features = [
  {
    icon: IconMapPin,
    stripe: "var(--color-primary)",
    iconBg: "var(--color-primary-subtle)",
    iconColor: "var(--color-primary-dark)",
    title: "Map your nine",
    body: "Identify the nine households closest to your front door — three across the road, one each side, three behind. Your natural community cluster, no signup required.",
  },
  {
    icon: IconUsersGroup,
    stripe: "var(--color-secondary)",
    iconBg: "var(--color-secondary-subtle)",
    iconColor: "var(--color-secondary-dark)",
    title: "Meet your neighbours",
    body: "A facilitated, low-key gathering brings everyone together in person. Tea, biscuits, names, and a quiet moment to actually be introduced.",
  },
  {
    icon: IconHeartHandshake,
    stripe: "var(--color-info)",
    iconBg: "var(--color-info-subtle)",
    iconColor: "var(--color-info-dark)",
    title: "Stay connected",
    body: "An opt-in directory keeps contact details, needs, and offers within your cluster — and light-touch emergency prompts so you're ready before anything goes wrong.",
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

export function Features() {
  return (
    <section
      id="how"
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
            How it works
          </p>
          <h2 className="font-display text-[32px] leading-[1.15] text-(--color-ink) md:text-[44px]">
            Three simple steps.{" "}
            <span className="text-(--color-stone)">No app required.</span>
          </h2>
          <p className="mt-4 text-[17px] leading-[1.65] text-(--color-stone)">
            The Good Neighbour Project is low-barrier and human-centred. It
            runs on goodwill, curiosity, and the universal want to be known by
            name.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {features.map((f, i) => (
            <motion.article
              key={f.title}
              custom={i}
              variants={cardVariant}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-10% 0px" }}
              whileHover={{ y: -4 }}
              transition={{ type: "tween", duration: 0.2, ease: "easeOut" }}
              className="overflow-hidden rounded-(--radius-lg) border-[0.5px] border-(--color-smoke) bg-(--color-white)"
            >
              <div
                className="h-[6px]"
                style={{ backgroundColor: f.stripe }}
                aria-hidden
              />
              <div className="p-6">
                <div
                  className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-(--radius-md)"
                  style={{ backgroundColor: f.iconBg }}
                  aria-hidden
                >
                  <f.icon size={24} style={{ color: f.iconColor }} />
                </div>
                <h3 className="text-[18px] font-semibold leading-[1.4] text-(--color-ink)">
                  {f.title}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.65] text-(--color-stone)">
                  {f.body}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
