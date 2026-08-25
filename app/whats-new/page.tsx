import { PageShell } from "@/components/site/PageShell";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { SectionBand } from "@/components/ui/SectionBand";
import { ImageShowcase } from "@/components/sections/ImageShowcase";
import { Icon } from "@/components/ui/Icon";

export const metadata = { title: "What's New · Advertise.Network" };

const releases = [
  {
    date: "2026-07-31",
    tag: "Platform",
    title: "Universal workflow rolls out across every trading route",
    body: "Every deal — direct assignment, marketplace bid or open brief — now shares the same delivery, review and payment flow.",
    items: ["Revision cap enforced at three rounds", "Dispute-safe status preservation", "One review inbox across roles"],
    accent: "from-brand/15 to-brand/0",
  },
  {
    date: "2026-07-14",
    tag: "Discovery",
    title: "Creator similarity search",
    body: "Find lookalikes to a creator you already trust — same audience shape, similar content style.",
    items: ["Similarity score per creator", "Saved searches trigger similarity alerts", "Filter similarity by audience overlap"],
    accent: "from-accent/15 to-accent/0",
  },
  {
    date: "2026-06-28",
    tag: "Analytics",
    title: "Model comparison for attribution",
    body: "Compare first-touch, last-touch, linear and position-based attribution side by side.",
    items: ["Toggle models without re-computing", "Reconciled with measured spend", "Exportable comparison report"],
    accent: "from-emerald-400/15 to-emerald-400/0",
  },
  {
    date: "2026-06-04",
    tag: "Billing",
    title: "Per-vendor payout cadence",
    body: "Vendors can now set weekly, bi-weekly or monthly payout cadence with a minimum threshold.",
    items: ["Threshold configurable per vendor", "Per-currency payout support", "Consolidated invoicing preserved"],
    accent: "from-indigo-400/15 to-indigo-400/0",
  },
];

export default function WhatsNewPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="What's new"
        title="Recent product"
        titleAccent="updates"
        description="Every release, every module — from platform-wide changes to small quality-of-life fixes."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "What's New" }]}
        tone="mint"
      />

      <ImageShowcase
        image="/images/showcase/photo-1504384308090-c894fdcc538d.jpg"
        alt="A modern workspace with monitors showing product designs"
        eyebrow="Shipping every week"
        title="Product moves fast — the platform keeps up"
        body="A predictable release cadence with capacity for hot-fixes: every module ships incremental improvements you can watch land in real time."
        align="center"
        height="md"
      />

      <SectionBand tone="white">
        <div className="container-page py-16 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <div className="eyebrow">Changelog</div>
            <h2 className="mt-3 text-display-md font-semibold text-ink tracking-tight text-balance">
              Every release, in order
            </h2>
          </div>

          <div className="mx-auto mt-14 max-w-3xl relative">
            <div
              aria-hidden
              className="absolute left-4 md:left-6 top-2 bottom-2 w-px bg-gradient-to-b from-transparent via-line to-transparent"
            />
            <div className="space-y-6">
              {releases.map((r) => (
                <div key={r.date} className="relative pl-12 md:pl-16">
                  <span className="absolute left-2.5 md:left-4.5 top-6 inline-flex h-4 w-4 items-center justify-center rounded-full bg-brand ring-4 ring-white shadow-pop" />
                  <article className="group relative overflow-hidden rounded-2xl border border-line bg-white p-6 md:p-7 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-card-lg">
                    <div
                      aria-hidden
                      className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${r.accent} opacity-0 group-hover:opacity-100 transition-opacity`}
                    />
                    <div className="relative">
                      <div className="flex items-center gap-2 text-xs uppercase tracking-widest font-semibold">
                        <span className="text-brand-700">{r.tag}</span>
                        <span className="text-muted">·</span>
                        <span className="text-muted">{r.date}</span>
                      </div>
                      <h3 className="mt-2 text-xl md:text-2xl font-semibold text-ink tracking-tight text-balance">
                        {r.title}
                      </h3>
                      <p className="mt-3 text-ink/70 leading-relaxed">{r.body}</p>
                      <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {r.items.map((it) => (
                          <li key={it} className="flex items-start gap-2 text-sm text-ink/80">
                            <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-brand/10 text-brand ring-1 ring-brand/20 shrink-0">
                              <Icon name="check" className="h-3 w-3" />
                            </span>
                            {it}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionBand>

      <CTASection
        title="Want release notes in your inbox?"
        primary={{ label: "Get Started", href: "/register" }}
        secondary={{ label: "Contact us", href: "/contact" }}
      />
    </PageShell>
  );
}
