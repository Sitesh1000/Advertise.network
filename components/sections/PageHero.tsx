"use client";

import Link from "next/link";
import clsx from "clsx";
import { motion } from "framer-motion";
import { Icon } from "@/components/ui/Icon";

type Crumb = { label: string; href?: string };
type IconName = React.ComponentProps<typeof Icon>["name"];

const toneAccentMap = {
  brand: "rgba(234,88,12,0.55)",
  warm: "rgba(251,146,60,0.55)",
  mint: "rgba(16,185,129,0.45)",
  sky: "rgba(59,130,246,0.45)",
  lilac: "rgba(139,92,246,0.50)",
} as const;

export function PageHero({
  eyebrow,
  title,
  titleAccent,
  description,
  primaryCta,
  secondaryCta,
  breadcrumbs,
  tone = "brand",
  searchPlaceholder,
  quickTags,
  image = "/figma/hero-bg.png",
}: {
  eyebrow?: string;
  title: string;
  titleAccent?: string;
  description?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  breadcrumbs?: Crumb[];
  tone?: "brand" | "warm" | "mint" | "sky" | "lilac";
  searchPlaceholder?: string;
  quickTags?: string[];
  image?: string;
}) {
  const accent = toneAccentMap[tone];

  return (
    <section className="relative overflow-hidden isolate">
      <div aria-hidden className="absolute inset-0 -z-10">
        <img
          src={image}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/60 to-ink/95" />
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(900px 380px at 50% 0%, ${accent}, transparent 65%), radial-gradient(700px 400px at 15% 100%, rgba(20,87,98,0.28), transparent 60%)`,
          }}
        />
        <div className="absolute inset-0 bg-grid-lines bg-grid-lg opacity-[0.08] [mask-image:radial-gradient(70%_60%_at_50%_0%,black,transparent)]" />
      </div>

      <div className="relative container-page pt-24 pb-16 md:pt-28 md:pb-20 text-center">
        {breadcrumbs && (
          <nav className="mb-5 flex items-center justify-center gap-2 text-xs text-white/60">
            {breadcrumbs.map((c, i) => (
              <span key={i} className="flex items-center gap-2">
                {c.href ? (
                  <Link href={c.href} className="hover:text-white transition-colors">
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-white/80">{c.label}</span>
                )}
                {i < breadcrumbs.length - 1 && (
                  <Icon name="chevron-right" className="h-3 w-3 text-white/30" />
                )}
              </span>
            ))}
          </nav>
        )}

        {eyebrow && (
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 px-4 py-1.5 text-[11px] uppercase tracking-[0.14em] font-semibold text-white/90"
          >
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-brand animate-pulse" />
            {eyebrow}
          </motion.span>
        )}

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className={clsx(
            "mt-5 mx-auto text-[clamp(1.75rem,4vw,3.25rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-white text-balance",
            "max-w-4xl"
          )}
        >
          {title}
          {titleAccent && (
            <>
              {" "}
              <span className="font-display italic font-normal bg-gradient-to-r from-brand-300 via-white to-brand-200 bg-clip-text text-transparent">
                {titleAccent}
              </span>
            </>
          )}
        </motion.h1>

        {description && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-5 max-w-2xl text-base md:text-lg text-white/80 leading-relaxed"
          >
            {description}
          </motion.p>
        )}

        {searchPlaceholder && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-8 w-full max-w-2xl"
          >
            <div className="flex items-center gap-1.5 rounded-full bg-white shadow-pop p-1.5 pl-5 focus-within:shadow-focus-brand transition">
              <Icon name="search" className="h-5 w-5 text-ink/40" />
              <input
                type="text"
                placeholder={searchPlaceholder}
                className="flex-1 bg-transparent text-sm placeholder:text-ink/40 focus:outline-none py-3 text-ink"
              />
              <button className="btn-brand text-sm hidden sm:inline-flex">
                Search
                <Icon name="arrow-right" className="h-4 w-4" />
              </button>
              <button className="btn-brand text-sm sm:hidden !p-3" aria-label="Search">
                <Icon name="search" className="h-4 w-4" />
              </button>
            </div>
            {quickTags && quickTags.length > 0 && (
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {quickTags.map((t) => (
                  <button
                    key={t}
                    className="rounded-full bg-white/10 border border-white/15 text-white/85 hover:bg-white/20 px-3 py-1.5 text-xs font-medium backdrop-blur-sm transition-colors"
                  >
                    {t}
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        )}

        {(primaryCta || secondaryCta) && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap justify-center gap-3"
          >
            {primaryCta && (
              <Link
                href={primaryCta.href}
                className="btn bg-white text-ink px-5 py-3 text-sm hover:bg-brand hover:text-white hover:shadow-pop"
              >
                {primaryCta.label}
                <Icon name="arrow-right" className="h-4 w-4" />
              </Link>
            )}
            {secondaryCta && (
              <Link
                href={secondaryCta.href}
                className="btn text-white border border-white/25 px-5 py-3 text-sm hover:bg-white/10"
              >
                {secondaryCta.label}
              </Link>
            )}
          </motion.div>
        )}
      </div>
    </section>
  );
}
