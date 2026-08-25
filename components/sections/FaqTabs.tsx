"use client";

import { useState } from "react";
import clsx from "clsx";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@/components/ui/Icon";

type IconName = React.ComponentProps<typeof Icon>["name"];

export type FaqGroup = {
  title: string;
  icon: IconName;
  items: [string, string][];
};

export function FaqTabs({ groups }: { groups: FaqGroup[] }) {
  const [active, setActive] = useState(0);
  const [openQ, setOpenQ] = useState<string | null>(groups[0]?.items[0]?.[0] ?? null);
  const current = groups[active];

  const selectTab = (i: number) => {
    setActive(i);
    setOpenQ(groups[i].items[0]?.[0] ?? null);
  };

  return (
    <div className="container-page py-16 md:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <div className="text-[11px] uppercase tracking-widest font-semibold text-brand-700 mb-3">
              Browse topics
            </div>
            <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible -mx-2 px-2 lg:mx-0 lg:px-0 snap-x lg:snap-none">
              {groups.map((g, i) => (
                <button
                  key={g.title}
                  onClick={() => selectTab(i)}
                  className={clsx(
                    "group flex items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-all snap-start shrink-0 lg:shrink lg:w-full",
                    i === active
                      ? "border-brand bg-brand text-white shadow-card"
                      : "border-line bg-white text-ink hover:border-brand/50 hover:bg-brand-50/50"
                  )}
                >
                  <span
                    className={clsx(
                      "inline-flex h-9 w-9 items-center justify-center rounded-xl ring-1 transition-colors shrink-0",
                      i === active
                        ? "bg-white/15 text-white ring-white/25"
                        : "bg-brand/10 text-brand ring-brand/20"
                    )}
                  >
                    <Icon name={g.icon} className="h-4 w-4" />
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block text-sm font-semibold whitespace-nowrap lg:whitespace-normal">
                      {g.title}
                    </span>
                    <span
                      className={clsx(
                        "block text-xs mt-0.5",
                        i === active ? "text-white/70" : "text-muted"
                      )}
                    >
                      {g.items.length} question{g.items.length === 1 ? "" : "s"}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </aside>

        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.title}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand/10 text-brand ring-1 ring-brand/20">
                  <Icon name={current.icon} className="h-5 w-5" />
                </span>
                <h2 className="text-2xl md:text-3xl font-semibold text-ink tracking-tight">
                  {current.title}
                </h2>
              </div>
              <div className="mt-6 divide-y divide-line rounded-2xl border border-line bg-white shadow-card">
                {current.items.map(([q, a]) => {
                  const isOpen = openQ === q;
                  return (
                    <div key={q} className="px-6 py-5">
                      <button
                        type="button"
                        onClick={() => setOpenQ(isOpen ? null : q)}
                        className="w-full flex items-center justify-between gap-4 text-left"
                      >
                        <span className="text-base font-semibold text-ink">{q}</span>
                        <span
                          className={clsx(
                            "inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors shrink-0",
                            isOpen
                              ? "bg-brand border-brand text-white"
                              : "border-line text-ink"
                          )}
                        >
                          <svg
                            className={clsx(
                              "h-4 w-4 transition-transform",
                              isOpen && "rotate-45"
                            )}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                          >
                            <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                          </svg>
                        </span>
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <p className="mt-4 text-sm text-ink/70 leading-relaxed">
                              {a}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
