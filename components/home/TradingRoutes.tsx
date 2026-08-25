import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealItem, RevealStagger } from "@/components/ui/Reveal";

const routes = [
  {
    tag: "Route 01",
    title: "Campaign",
    body: "Advertisers create line items and briefs, then assign or invite creators through the full campaign workflow.",
    steps: ["Direct Assignment", "Application", "Brief", "Brief Bid"],
    icon: "megaphone",
  },
  {
    tag: "Route 02",
    title: "Marketplace",
    body: "Buyers bid on open listings, purchase packages or hire vendors — all with structured contracts.",
    steps: ["Marketplace Bid", "Package Purchase", "Vendor Hire"],
    icon: "layers",
  },
  {
    tag: "Route 03",
    title: "Opportunities",
    body: "Sellers publish availability. Advertisers express interest in specific slots and turn them into bookings.",
    steps: ["Expression of Interest", "Availability Slot", "Booking"],
    icon: "target",
  },
];

export function TradingRoutes() {
  return (
    <section className="relative bg-ink text-white overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <Image
          src="/images/home/photo-1451187580459-43490279c0fa.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/85 to-ink" />
      </div>
      <div className="relative container-page py-12 md:py-16">
        <SectionHeading
          title="Direct, marketplace, or opportunity-driven."
          description="Three trading routes give every party the right entry point — buyers get flexibility, sellers get pipeline."
          invert
        />

        <RevealStagger className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4" gap={0.1}>
          {routes.map((r) => (
            <RevealItem key={r.title}>
              <article className="relative rounded-3xl border border-white/10 bg-white/[0.04] p-8 hover:bg-white/[0.08] backdrop-blur-sm transition-colors h-full">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white">
                    <Icon name={r.icon as never} className="h-5 w-5" />
                  </span>
                  <span className="text-xs uppercase tracking-widest text-white/50 font-semibold">
                    {r.tag}
                  </span>
                </div>
                <h3 className="mt-8 text-2xl font-semibold tracking-tight">
                  {r.title}
                </h3>
                <p className="mt-2 text-sm text-white/70 leading-relaxed">
                  {r.body}
                </p>
                <ul className="mt-6 space-y-2">
                  {r.steps.map((s) => (
                    <li
                      key={s}
                      className="flex items-center gap-2 text-sm text-white/85"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-300" />
                      {s}
                    </li>
                  ))}
                </ul>
              </article>
            </RevealItem>
          ))}
        </RevealStagger>

        <Reveal className="mt-12 flex justify-center">
          <Link
            href="/platform/how-it-works"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white group"
          >
            See every trading route in detail
            <Icon
              name="arrow-right"
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
