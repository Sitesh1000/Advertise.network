"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Icon } from "@/components/ui/Icon";

type Role = {
  key: string;
  title: string;
  icon: "megaphone" | "video" | "briefcase";
  headline: string;
  body: string;
  cta: { label: string; href: string };
  image: string;
  tint: string;
};

const roles: Role[] = [
  {
    key: "advertiser",
    title: "Advertiser",
    icon: "megaphone",
    headline: "Run every campaign from one workspace.",
    body: "Plan media, brief creators, buy inventory and measure attributed performance — end-to-end.",
    cta: { label: "Start a Campaign", href: "/solutions/advertisers" },
    image: "/images/showcase/photo-1552664730-d307ca884978.jpg",
    tint:
      "bg-gradient-to-br from-orange-500/55 via-pink-500/35 to-fuchsia-600/55",
  },
  {
    key: "publisher",
    title: "Publisher",
    icon: "video",
    headline: "Sell inventory the modern way.",
    body: "List real availability, package deals cleanly, and settle contracts and payouts in-platform.",
    cta: { label: "List Inventory", href: "/solutions/publishers" },
    image: "/images/home/photo-1492724441997-5dc865305da7.jpg",
    tint:
      "bg-gradient-to-br from-cyan-500/55 via-sky-500/35 to-indigo-600/55",
  },
  {
    key: "vendor",
    title: "Vendor",
    icon: "briefcase",
    headline: "Turn production services into packages.",
    body: "Offer clear scopes and milestones, deliver against briefs, and get paid on structured terms.",
    cta: { label: "Offer Services", href: "/solutions/publishers" },
    image: "/images/showcase/photo-1600880292203-757bb62b4baf.jpg",
    tint:
      "bg-gradient-to-br from-emerald-500/55 via-lime-500/35 to-amber-500/55",
  },
];

export function Hero() {
  return (
    <section className="relative w-full">
      <div className="flex w-full flex-col md:flex-row overflow-hidden">
        {roles.map((r, i) => (
          <motion.div
            key={r.key}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.05 + i * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group/card relative flex-1 hover:flex-[3.5] transition-[flex] duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)] min-w-0"
          >
            <div className="relative block overflow-hidden h-[58vh] md:h-[66vh]">
              {/* Image */}
              <Image
                src={r.image}
                alt=""
                fill
                sizes="(min-width:768px) 60vw, 100vw"
                className="object-cover saturate-[1.35] contrast-[1.05] transition-transform duration-700 ease-out group-hover/card:scale-110"
                priority={i === 0}
              />

              {/* Vibrant color tint */}
              <div className={`absolute inset-0 ${r.tint} mix-blend-overlay`} />
              <div className={`absolute inset-0 ${r.tint} opacity-40 mix-blend-multiply`} />

              {/* Readability gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/40 to-ink/10" />
              <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500" />

              {/* Icon chip */}
              <span className="absolute top-5 left-5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 backdrop-blur border border-white text-ink shadow-card z-10">
                <Icon name={r.icon} className="h-4 w-4" />
              </span>

              {/* Compact state: title only, visible when not hovered */}
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 text-white z-10 pointer-events-none transition-opacity duration-300 group-hover/card:opacity-0 group-hover/card:duration-150">
                <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-white whitespace-nowrap">
                  {r.title}
                </h3>
              </div>

              {/* Expanded banner state */}
              <div className="absolute inset-0 flex items-end md:items-center opacity-0 translate-y-2 group-hover/card:opacity-100 group-hover/card:translate-y-0 transition-all duration-500 delay-100 ease-out z-10 pointer-events-none group-hover/card:pointer-events-auto">
                <div className="w-full max-w-xl p-6 md:p-10 text-white">
                  <div className="text-[11px] uppercase tracking-widest font-semibold text-white/80">
                    {r.title}
                  </div>
                  <h2 className="mt-2 text-3xl md:text-5xl font-semibold tracking-tight leading-[1.05] text-balance">
                    {r.headline}
                  </h2>
                  <p className="mt-4 text-sm md:text-base text-white/85 leading-relaxed max-w-md">
                    {r.body}
                  </p>
                  <Link
                    href={r.cta.href}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-white text-ink px-5 py-3 text-sm font-semibold shadow-pop hover:bg-brand hover:text-white transition-colors"
                  >
                    {r.cta.label}
                    <Icon name="arrow-right" className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
