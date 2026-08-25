"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";

const steps = [
  {
    id: 1,
    label: "Plan",
    title: "Start with a goal, not a spreadsheet.",
    body: "Structure media plans across channels, audiences and budgets — with estimated spend held separately from measured spend.",
    icon: "target",
    tone: "bg-surface-indigo",
    accent: "text-brand-700",
    detail: [["Media plan", "Q4 Beauty · $180k"], ["Channels", "5 active"], ["Cycle", "Oct – Dec"]],
  },
  {
    id: 2,
    label: "Discover",
    title: "Audience-first search — creators and inventory.",
    body: "Filter by audience demographics, engagement and similarity across creators, publishers and vendors.",
    icon: "search",
    tone: "bg-surface-mint",
    accent: "text-success",
    detail: [["Filters", "6 applied"], ["Matches", "1,284"], ["Shortlist", "12 saved"]],
  },
  {
    id: 3,
    label: "Connect",
    title: "Assign, apply, bid, or book.",
    body: "Three trading routes — Campaign, Marketplace, Opportunities — feed one universal workflow.",
    icon: "handshake",
    tone: "bg-surface-warm",
    accent: "text-accent-600",
    detail: [["Assignments", "8"], ["Applications", "22"], ["Bookings", "5"]],
  },
  {
    id: 4,
    label: "Deliver",
    title: "Submit links, files and drafts in one place.",
    body: "Attach the work to the deal it belongs to — no lost threads, no scattered folders.",
    icon: "layers",
    tone: "bg-surface-sky",
    accent: "text-brand-700",
    detail: [["Submissions", "34"], ["In review", "12"], ["Approved", "18"]],
  },
  {
    id: 5,
    label: "Approve",
    title: "Review with capped revisions.",
    body: "Universal review flow, three-round revision cap and dispute-safe status preservation.",
    icon: "check-badge",
    tone: "bg-surface-lilac",
    accent: "text-brand-700",
    detail: [["Reviews", "18"], ["Revisions", "2 / 3"], ["Complete", "16"]],
  },
  {
    id: 6,
    label: "Measure",
    title: "Clicks → conversions → ROI.",
    body: "Attribution reconciled across channels and creators. Estimated spend never becomes measured spend by accident.",
    icon: "chart",
    tone: "bg-surface-mint",
    accent: "text-success",
    detail: [["ROAS", "4.8×"], ["Channels", "6"], ["Tracked links", "28"]],
  },
  {
    id: 7,
    label: "Pay",
    title: "One ledger — invoices, wallet, payouts.",
    body: "Every payment ties back to the deal it belongs to. Reconciliation is automatic.",
    icon: "wallet",
    tone: "bg-surface-blush",
    accent: "text-accent-600",
    detail: [["Invoiced", "$62,400"], ["Paid", "42"], ["Payouts", "Weekly"]],
  },
];

export function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(1);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 60%", "end 40%"],
  });
  const smoothLine = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 24,
    mass: 0.4,
    restDelta: 0.001,
  });
  const lineHeight = useTransform(smoothLine, [0, 1], ["0%", "100%"]);

  return (
    <section className="relative bg-white">
      <div className="container-page py-12 md:py-16">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="text-display-lg font-semibold tracking-tight text-ink text-balance">
            From campaign idea to completed delivery.
          </h2>
          <p className="mt-5 text-lg text-ink/70 leading-relaxed">
            One universal workflow across every trading route. Seven steps, one system of record.
          </p>
        </Reveal>

        {/* Sticky pill nav */}
        <div className="sticky top-20 z-30 mt-10 flex justify-center pointer-events-none">
          <div className="pointer-events-auto inline-flex flex-wrap items-center gap-1 rounded-full border border-line bg-white/85 backdrop-blur-md shadow-card p-1.5">
            {steps.map((s) => (
              <a
                key={s.id}
                href={`#step-${s.id}`}
                onClick={() => setActive(s.id)}
                className={clsx(
                  "inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors",
                  active === s.id
                    ? "bg-ink text-white"
                    : "text-ink/70 hover:bg-line-soft"
                )}
              >
                <span
                  className={clsx(
                    "inline-flex h-5 w-5 items-center justify-center rounded-full text-[10px]",
                    active === s.id
                      ? "bg-white text-ink"
                      : "bg-line-soft text-ink/70"
                  )}
                >
                  {s.id}
                </span>
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div ref={ref} className="mt-10 relative">
          {/* Rail */}
          <div className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-px bg-line hidden lg:block" />
          <motion.div
            className="absolute left-1/2 top-0 -translate-x-1/2 w-px bg-gradient-to-b from-brand via-brand to-accent hidden lg:block origin-top"
            style={{ height: lineHeight }}
          />

          <ol className="relative space-y-16 lg:space-y-28">
            {steps.map((s, i) => (
              <StepRow
                key={s.id}
                step={s}
                index={i}
                onEnter={() => setActive(s.id)}
              />
            ))}
          </ol>
        </div>

        <Reveal className="mt-10 flex flex-col md:flex-row items-center justify-center gap-4">
          <Link href="/platform/how-it-works" className="btn-primary">
            Deep-dive: How It Works
            <Icon name="arrow-right" className="h-4 w-4" />
          </Link>
          <span className="text-xs text-ink/60">
            Revisions capped at three rounds · disputes preserve status
          </span>
        </Reveal>
      </div>
    </section>
  );
}

function StepRow({
  step,
  index,
  onEnter,
}: {
  step: (typeof steps)[number];
  index: number;
  onEnter: () => void;
}) {
  const isLeft = index % 2 === 0;
  const rowRef = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
    mass: 0.35,
    restDelta: 0.001,
  });
  const visualY = useTransform(smooth, [0, 1], [80, -80]);
  const textY = useTransform(smooth, [0, 1], [30, -30]);

  return (
    <motion.li
      ref={rowRef}
      id={`step-${step.id}`}
      className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 items-center scroll-mt-32"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      onViewportEnter={onEnter}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Text side */}
      <motion.div
        style={{ y: textY }}
        className={clsx(
          "relative",
          isLeft ? "lg:pr-16 lg:text-right" : "lg:pl-16 lg:order-2"
        )}
      >
        <div
          className={clsx(
            "inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] font-semibold",
            step.accent
          )}
        >
          Step {String(step.id).padStart(2, "0")} · {step.label}
        </div>
        <h3 className="mt-3 text-2xl md:text-3xl font-semibold text-ink tracking-tight text-balance">
          {step.title}
        </h3>
        <p className="mt-3 text-ink/70 leading-relaxed max-w-md ml-auto">
          {step.body}
        </p>
      </motion.div>

      {/* Node marker */}
      <div className="hidden lg:block absolute left-1/2 -translate-x-1/2">
        <motion.span
          className="relative flex h-12 w-12 items-center justify-center rounded-full bg-white border-2 border-line shadow-card"
          whileInView={{ borderColor: "#EA580C", scale: [1, 1.15, 1] }}
          viewport={{ once: true, margin: "-160px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-sm font-semibold text-ink">
            {String(step.id).padStart(2, "0")}
          </span>
        </motion.span>
      </div>

      {/* Visual side — product panel */}
      <motion.div
        style={{ y: visualY }}
        initial={{ opacity: 0, x: isLeft ? 40 : -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className={clsx(
          "relative",
          isLeft ? "lg:pl-16" : "lg:pr-16 lg:order-1"
        )}
      >
        <div className="relative">
          {/* Ambient neutral glow behind window */}
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-6 rounded-[36px] blur-3xl opacity-40 bg-ink/10"
          />

          {/* App window */}
          <div className="relative rounded-2xl bg-white border border-line shadow-card-lg overflow-hidden">
            {/* Window chrome */}
            <div className="flex items-center gap-2 px-4 h-9 border-b border-line bg-line-soft/60">
              <span className="h-2.5 w-2.5 rounded-full bg-danger/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-warning/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-success/70" />
              <div className="mx-auto text-[11px] font-medium text-ink/50 tracking-wide">
                advertise.network / {step.label.toLowerCase()}
              </div>
            </div>

            {/* Panel header */}
            <div className="flex items-center justify-between px-6 pt-5">
              <div className="flex items-center gap-3">
                <span
                  className={clsx(
                    "inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line",
                    step.tone,
                    step.accent
                  )}
                >
                  <Icon name={step.icon as never} className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm font-semibold text-ink leading-tight">
                    {step.label}
                  </div>
                  <div className="text-[11px] text-ink/50">
                    Step {String(step.id).padStart(2, "0")} · Live
                  </div>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-success/10 text-success px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider">
                <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
                Active
              </span>
            </div>

            {/* Activity rows */}
            <ul className="mt-4 divide-y divide-line/70">
              {step.detail.map(([k, v], i) => (
                <li
                  key={k}
                  className="flex items-center gap-3 px-6 py-3.5"
                >
                  <span
                    className={clsx(
                      "inline-flex h-7 w-7 items-center justify-center rounded-lg text-[10px] font-bold",
                      i === 0
                        ? "bg-brand/10 text-brand-700"
                        : i === 1
                        ? "bg-surface-sky text-ink/70"
                        : "bg-surface-mint text-success"
                    )}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="text-[11px] uppercase tracking-widest font-semibold text-ink/50">
                      {k}
                    </div>
                    <div className="text-sm font-semibold text-ink truncate">
                      {v}
                    </div>
                  </div>
                  <Icon
                    name="arrow-right"
                    className="h-4 w-4 text-ink/30"
                  />
                </li>
              ))}
            </ul>

            {/* Footer progress */}
            <div className="px-6 py-4 border-t border-line bg-line-soft/40">
              <div className="flex items-center justify-between text-[11px] font-medium text-ink/60">
                <span>Progress · Step {step.id} of 7</span>
                <span>{Math.round((step.id / 7) * 100)}%</span>
              </div>
              <div className="mt-2 h-1.5 rounded-full bg-line overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${(step.id / 7) * 100}%` }}
                  viewport={{ once: true, margin: "-120px" }}
                  transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                  className={clsx(
                    "h-full rounded-full",
                    step.accent === "text-brand-700"
                      ? "bg-brand"
                      : step.accent === "text-success"
                      ? "bg-success"
                      : "bg-accent"
                  )}
                />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.li>
  );
}
