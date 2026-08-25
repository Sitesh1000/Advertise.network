import Link from "next/link";
import { PageShell } from "@/components/site/PageShell";
import { Icon } from "@/components/ui/Icon";
import { CTASection } from "@/components/sections/CTASection";

export const metadata = { title: "Vendor Profile · Advertise.Network" };

export default async function VendorProfilePage({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;
  const name = handle
    .split(/[-.]/)
    .map((s) => s[0]?.toUpperCase() + s.slice(1))
    .join(" ");

  return (
    <PageShell>
      <section className="bg-surface-warm">
        <div className="container-page pt-10 pb-4">
          <Link href="/marketplace/vendors" className="text-sm text-ink/70 hover:text-ink inline-flex items-center gap-1.5">
            <Icon name="chevron-right" className="h-4 w-4 rotate-180" />
            Back to directory
          </Link>
        </div>
      </section>

      <section className="bg-surface-warm">
        <div className="container-page pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-5">
                <div className="h-20 w-20 rounded-2xl bg-brand-gradient shadow-card" />
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-3xl font-semibold text-ink tracking-tight">{name}</h1>
                    <Icon name="verified" className="h-5 w-5 text-brand" />
                  </div>
                  <div className="text-sm text-muted">Full-service production studio</div>
                </div>
              </div>
              <p className="mt-6 text-lg text-ink/70 max-w-2xl leading-relaxed">
                We craft photo, video and motion for global brands. Fast turnarounds, in-house post and location coverage across three continents.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {["Video", "Photo", "Motion", "Post", "Brand", "Editorial"].map((t) => (
                  <span key={t} className="chip">{t}</span>
                ))}
              </div>
            </div>
            <aside className="lg:col-span-4 rounded-2xl border border-line bg-white p-6 shadow-card">
              <div className="text-xs uppercase tracking-widest font-semibold text-muted">Services & pricing</div>
              <div className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-ink/70">Half-day photo</span><span className="font-semibold">From $900</span></div>
                <div className="flex justify-between"><span className="text-ink/70">Video (60s)</span><span className="font-semibold">From $2,400</span></div>
                <div className="flex justify-between"><span className="text-ink/70">Motion (15s)</span><span className="font-semibold">From $1,800</span></div>
              </div>
              <Link href="/register" className="mt-6 btn-brand w-full justify-center">
                Request service
                <Icon name="arrow-right" className="h-4 w-4" />
              </Link>
              <div className="mt-3 text-[11px] text-muted">SOW-first · Structured milestones · Ledger billing</div>
            </aside>
          </div>
        </div>
      </section>

      <section className="bg-surface-soft"><div className="container-page py-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-12">
          <div>
            <h2 className="text-2xl font-semibold text-ink tracking-tight">Portfolio</h2>
            <div className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="aspect-[4/3] rounded-2xl bg-surface-blush overflow-hidden">
                  <div className="h-full w-full bg-brand-gradient opacity-40" />
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-ink tracking-tight">Experience</h2>
            <ul className="mt-4 divide-y divide-line rounded-2xl border border-line bg-white">
              {[
                ["Brand film · Fashion", "Vermilion · 2025"],
                ["Motion campaign · Beauty", "Halogen · 2025"],
                ["Podcast production · Tech", "Kite Media · 2024"],
                ["Editorial photo · Interiors", "Hearth & Co. · 2024"],
              ].map(([k, v]) => (
                <li key={k as string} className="flex justify-between px-5 py-4 text-sm">
                  <span className="text-ink">{k}</span>
                  <span className="text-muted">{v}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-ink tracking-tight">Reviews</h2>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                { quote: "Delivered a global campaign on a tight timeline. Clean process, no drama.", by: "Priya S., North Star" },
                { quote: "Post was superb. Notes turned around same-day.", by: "Daniel W., Blueprint" },
              ].map((r) => (
                <div key={r.by} className="rounded-2xl border border-line p-5 bg-white">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Icon key={i} name="star" className="h-4 w-4 text-accent" />
                    ))}
                  </div>
                  <blockquote className="mt-3 text-sm text-ink">“{r.quote}”</blockquote>
                  <div className="mt-3 text-xs text-muted">{r.by}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <aside className="lg:col-span-4 space-y-6">
          <div className="rounded-2xl border border-line p-5 bg-surface-mint">
            <div className="text-xs uppercase tracking-widest font-semibold text-success">Availability</div>
            <div className="mt-3 text-sm text-ink/80">Booking from Nov · Response typically under 24h</div>
          </div>
          <div className="rounded-2xl border border-line p-5">
            <div className="text-xs uppercase tracking-widest font-semibold text-muted">Coverage</div>
            <div className="mt-3 text-sm">Americas · EMEA · APAC</div>
          </div>
        </aside>
      </div></section>
      <CTASection title="Ready to brief this vendor?" primary={{ label: "Request service", href: "/register" }} />
    </PageShell>
  );
}
