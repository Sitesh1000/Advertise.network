"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";

type Module = {
  icon: string;
  label: string;
  title: string;
  body: string;
  href: string;
  bullets: string[];
  metric: { label: string; value: string };
  tone: "brand" | "mint" | "warm" | "lilac" | "sky" | "blush" | "indigo";
};

const modules: Module[] = [
  {
    icon: "megaphone",
    label: "Campaign Management",
    title: "From campaign planning to delivery",
    body: "Media plans, campaigns, line items, briefs, applications, assignments, approvals and analytics — connected end-to-end.",
    href: "/platform/campaign-management",
    bullets: ["Media plan builder", "Briefs & line items", "Assignments & approvals"],
    metric: { label: "Active campaigns", value: "182" },
    tone: "brand",
  },
  {
    icon: "search",
    label: "Creator Discovery",
    title: "Find the right creators for your audience",
    body: "Audience-first search across demographics, location, interests, engagement and lookalike similarity.",
    href: "/platform/creator-discovery",
    bullets: ["Audience filters", "Similarity search", "Shortlists & tags"],
    metric: { label: "Creators indexed", value: "1.2M" },
    tone: "mint",
  },
  {
    icon: "layers",
    label: "Marketplace",
    title: "Inventory ready to buy",
    body: "Listings, packages, creator & publisher inventory and vendor services — all in one browsable catalog.",
    href: "/platform/marketplace",
    bullets: ["Listings & packages", "Publisher inventory", "Vendor services"],
    metric: { label: "Listings live", value: "18,420" },
    tone: "warm",
  },
  {
    icon: "target",
    label: "Opportunities",
    title: "Turn availability into business",
    body: "Discover, Pipeline, Seasonal and My Bookings — never miss inbound work.",
    href: "/platform/opportunities",
    bullets: ["Discover feed", "Pipeline board", "Seasonal moments"],
    metric: { label: "Open opportunities", value: "3,204" },
    tone: "lilac",
  },
  {
    icon: "chart",
    label: "Analytics",
    title: "Know what campaigns are delivering",
    body: "Clicks, conversions, attribution, ROI, CPC, CPA, ROAS — by channel and creative.",
    href: "/platform/analytics",
    bullets: ["Cross-channel attribution", "ROAS by creative", "Cohort views"],
    metric: { label: "Tracked events / mo", value: "84M" },
    tone: "blush",
  },
  {
    icon: "palette",
    label: "Content & Creative",
    title: "Keep every asset connected to the work",
    body: "Brand kits, ad units, validation, moderation, usage rights and version control.",
    href: "/platform/content-creative",
    bullets: ["Brand kits", "Rights & versions", "Ad unit validation"],
    metric: { label: "Assets managed", value: "412K" },
    tone: "sky",
  },
  {
    icon: "file",
    label: "Contracts",
    title: "Templates & e-signature, done",
    body: "Generate, sign, track and export — with pending, active and expiring states across every deal.",
    href: "/platform/contracts",
    bullets: ["Template library", "E-signature", "Expiry tracking"],
    metric: { label: "Docs signed / mo", value: "9,600" },
    tone: "indigo",
  },
  {
    icon: "wallet",
    label: "Payments",
    title: "One ledger — invoices, wallet and payouts",
    body: "Every payment reconciles back to the deal it belongs to. Wallet, invoices and payouts in one flow.",
    href: "/platform/payments",
    bullets: ["Invoicing", "Wallet & escrow", "Automated payouts"],
    metric: { label: "Processed / mo", value: "$14.8M" },
    tone: "brand",
  },
  {
    icon: "handshake",
    label: "Collaboration",
    title: "Everyone on the same deal, in one place",
    body: "Assignments, messaging, submissions, revisions and dispute handling — no lost threads.",
    href: "/platform/collaboration",
    bullets: ["Deal-scoped messaging", "Submissions & revisions", "Dispute handling"],
    metric: { label: "Threads / mo", value: "62K" },
    tone: "mint",
  },
];

const toneMap: Record<
  Module["tone"],
  { bg: string; badge: string; accent: string; ring: string }
> = {
  brand: { bg: "bg-brand/10", badge: "bg-brand text-white", accent: "text-brand-700", ring: "ring-brand/30" },
  mint: { bg: "bg-surface-mint", badge: "bg-success text-white", accent: "text-success", ring: "ring-success/30" },
  warm: { bg: "bg-surface-warm", badge: "bg-accent text-white", accent: "text-accent-600", ring: "ring-accent/30" },
  lilac: { bg: "bg-surface-lilac", badge: "bg-brand-500 text-white", accent: "text-brand-700", ring: "ring-brand/30" },
  sky: { bg: "bg-surface-sky", badge: "bg-ink text-white", accent: "text-ink", ring: "ring-ink/20" },
  blush: { bg: "bg-surface-blush", badge: "bg-danger text-white", accent: "text-danger", ring: "ring-danger/30" },
  indigo: { bg: "bg-surface-indigo", badge: "bg-brand-700 text-white", accent: "text-brand-700", ring: "ring-brand/30" },
};

export function CapabilitiesBento() {
  const [active, setActive] = useState(0);
  const current = modules[active];
  const tone = toneMap[current.tone];

  return (
    <section className="bg-surface-indigo">
      <div className="container-page pt-6 md:pt-8 pb-12 md:pb-16">
        <Reveal className="text-center">
          <h2 className="text-[clamp(1.5rem,3.4vw,2.75rem)] font-semibold tracking-tight text-ink whitespace-nowrap">
            Built to run every part of a modern campaign.
          </h2>
        </Reveal>

        <div className="mt-8 grid grid-cols-12 gap-6">
          {/* Left rail — module navigator */}
          <div className="col-span-12 lg:col-span-5">
            <div className="text-[11px] uppercase tracking-widest font-semibold text-ink/50 px-1">
              Modules · {String(active + 1).padStart(2, "0")} / {modules.length}
            </div>
            <ul
              className="mt-3 space-y-1.5 max-h-[420px] overflow-y-auto pr-2 module-scroll"
              data-lenis-prevent
            >
              {modules.map((m, idx) => {
                const isActive = idx === active;
                const mTone = toneMap[m.tone];
                return (
                  <li key={m.label}>
                    <button
                      onClick={() => setActive(idx)}
                      onMouseEnter={() => setActive(idx)}
                      className={clsx(
                        "group w-full flex items-center gap-3 rounded-xl border pl-3 pr-4 py-3 text-left transition-all duration-300",
                        isActive
                          ? "bg-white border-line shadow-card-lg scale-[1.01]"
                          : "bg-white/40 border-white hover:bg-white/70"
                      )}
                    >
                        <span
                          className={clsx(
                            "inline-flex h-9 w-9 items-center justify-center rounded-lg text-xs font-semibold transition-colors",
                            isActive ? mTone.badge : "bg-line-soft text-ink/60"
                          )}
                        >
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="flex-1 min-w-0">
                          <span className="block text-sm font-semibold text-ink truncate">
                            {m.label}
                          </span>
                        </span>
                        <span
                          className={clsx(
                            "inline-flex h-6 w-6 items-center justify-center rounded-full transition-colors",
                            isActive
                              ? "bg-ink text-white"
                              : "text-ink/40 group-hover:text-ink"
                          )}
                        >
                          <Icon name="arrow-right" className="h-3.5 w-3.5" />
                        </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right detail panel */}
          <div className="col-span-12 lg:col-span-7">
            <motion.div
              key={current.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className={clsx(
                "relative rounded-3xl border border-line overflow-hidden ring-1",
                tone.bg,
                tone.ring
              )}
            >
                {/* Header */}
                <div className="p-8">
                  <div className="flex items-center justify-between">
                    <span
                      className={clsx(
                        "inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white border border-line",
                        tone.accent
                      )}
                    >
                      <Icon name={current.icon as never} className="h-5 w-5" />
                    </span>
                    <span
                      className={clsx(
                        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white",
                        tone.badge
                      )}
                    >
                      Module {String(active + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-6 text-2xl md:text-3xl font-semibold text-ink tracking-tight text-balance">
                    {current.title}
                  </h3>
                  <p className="mt-3 text-ink/70 leading-relaxed max-w-lg">
                    {current.body}
                  </p>

                  {/* Bullets */}
                  <ul className="mt-6 space-y-2">
                    {current.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2.5">
                        <span
                          className={clsx(
                            "inline-flex h-5 w-5 items-center justify-center rounded-full",
                            tone.badge
                          )}
                        >
                          <Icon name="check" className="h-3 w-3" />
                        </span>
                        <span className="text-sm text-ink/85 font-medium">
                          {b}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer strip */}
                <div className="flex items-center justify-between gap-4 px-8 py-5 bg-white/60 backdrop-blur border-t border-white">
                  <div>
                    <div className="text-[10px] uppercase tracking-widest font-semibold text-ink/50">
                      {current.metric.label}
                    </div>
                    <div className="mt-0.5 text-xl font-semibold text-ink tracking-[-0.01em]">
                      {current.metric.value}
                    </div>
                  </div>
                  <Link
                    href={current.href}
                    className="btn bg-ink text-white px-4 py-2.5 text-sm rounded-full hover:bg-brand transition-colors"
                  >
                    Explore module
                    <Icon name="arrow-right" className="h-4 w-4" />
                  </Link>
                </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
