"use client";

import { motion } from "framer-motion";
import { Icon } from "@/components/ui/Icon";

export function SectionDivider({
  label,
  icon = "sparkles",
}: {
  label: string;
  icon?: string;
}) {
  return (
    <div className="container-page">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center gap-4 py-8"
      >
        <span className="flex-1 h-px bg-gradient-to-r from-transparent via-line to-line" />
        <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-1.5 text-[11px] uppercase tracking-[0.18em] font-semibold text-ink/70 shadow-card">
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-brand/10 text-brand-700">
            <Icon name={icon as never} className="h-3 w-3" />
          </span>
          {label}
        </span>
        <span className="flex-1 h-px bg-gradient-to-l from-transparent via-line to-line" />
      </motion.div>
    </div>
  );
}
