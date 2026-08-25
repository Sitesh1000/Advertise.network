import Link from "next/link";
import { PageShell } from "@/components/site/PageShell";
import { Icon } from "@/components/ui/Icon";
import { CTASection } from "@/components/sections/CTASection";

export const metadata = { title: "Creator Profile · Advertise.Network" };

export default async function CreatorProfilePage({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;
  const name = handle
    .split(/[-.]/)
    .map((s) => s[0]?.toUpperCase() + s.slice(1))
    .join(" ");

  return (
    <PageShell>
      <section className="bg-surface-indigo">
        <div className="container-page pt-10 pb-4">
          <Link href="/marketplace/creators" className="text-sm text-ink/70 hover:text-ink inline-flex items-center gap-1.5">
            <Icon name="chevron-right" className="h-4 w-4 rotate-180" />
            Back to directory
          </Link>
        </div>
      </section>

      <section className="bg-surface-indigo">
        <div className="container-page pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-5">
                <div className="h-20 w-20 rounded-full bg-brand-gradient shadow-card" />
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-3xl font-semibold text-ink tracking-tight">{name}</h1>
                    <Icon name="verified" className="h-5 w-5 text-brand" />
                  </div>
                  <div className="text-sm text-muted">@{handle}</div>
                </div>
              </div>
              <p className="mt-6 text-lg text-ink/70 max-w-2xl leading-relaxed">
                Beauty & skincare creator. Editorial-leaning, brand-safe, US-audience heavy. Available for Reels, Shorts and integrated series.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {["Beauty", "Skincare", "Editorial", "US · UK · CA", "Brand-safe"].map((t) => (
                  <span key={t} className="chip">{t}</span>
                ))}
              </div>
            </div>
            <aside className="lg:col-span-4 rounded-2xl border border-line bg-white p-6 shadow-card">
              <div className="text-xs uppercase tracking-widest font-semibold text-muted">Booking</div>
              <div className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-ink/70">Reel</span><span className="font-semibold">From $1,800</span></div>
                <div className="flex justify-between"><span className="text-ink/70">Story set</span><span className="font-semibold">From $650</span></div>
                <div className="flex justify-between"><span className="text-ink/70">Integrated series</span><span className="font-semibold">On request</span></div>
              </div>
              <Link href="/register" className="mt-6 btn-brand w-full justify-center">
                Request booking
                <Icon name="arrow-right" className="h-4 w-4" />
              </Link>
              <div className="mt-3 text-[11px] text-muted">
                Contract-first · Payments through Advertise.Network wallet
              </div>
            </aside>
          </div>

          <div className="mt-10 grid grid-cols-2 md:grid-cols-5 gap-3">
            {[
              ["Followers", "148k"],
              ["ER", "4.8%"],
              ["Avg reach", "62k"],
              ["Response", "<24h"],
              ["Score", "96 fit"],
            ].map(([k, v]) => (
              <div key={k} className="rounded-2xl bg-white border border-line p-4 text-center">
                <div className="text-2xl font-semibold text-ink">{v}</div>
                <div className="mt-1 text-[11px] uppercase tracking-widest text-muted font-semibold">{k}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface-soft"><div className="container-page py-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-12">
          <div>
            <h2 className="text-2xl font-semibold text-ink tracking-tight">Channels</h2>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
              {[
                { name: "Instagram", handle: "@alina.beauty", reach: "148k" },
                { name: "TikTok", handle: "@alinaross", reach: "92k" },
                { name: "YouTube", handle: "AlinaRoss", reach: "34k" },
              ].map((c) => (
                <div key={c.name} className="rounded-2xl border border-line p-5">
                  <div className="text-sm font-semibold text-ink">{c.name}</div>
                  <div className="text-xs text-muted">{c.handle}</div>
                  <div className="mt-4 text-xl font-semibold text-ink">{c.reach}</div>
                  <div className="text-[11px] uppercase tracking-widest text-muted font-semibold">Reach</div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-ink tracking-tight">Audience</h2>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="rounded-2xl border border-line p-5">
                <div className="text-xs uppercase tracking-widest font-semibold text-muted">Age</div>
                <div className="mt-4 space-y-2 text-sm">
                  {[["18-24", 34], ["25-34", 42], ["35-44", 18], ["45+", 6]].map(([k, v]) => (
                    <div key={k as string}>
                      <div className="flex justify-between"><span>{k}</span><span className="font-semibold">{v}%</span></div>
                      <div className="mt-1 h-1.5 rounded-full bg-line-soft overflow-hidden">
                        <div className="h-full bg-brand-gradient" style={{ width: `${v}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border border-line p-5">
                <div className="text-xs uppercase tracking-widest font-semibold text-muted">Geography</div>
                <div className="mt-4 space-y-2 text-sm">
                  {[["United States", 58], ["United Kingdom", 14], ["Canada", 9], ["Other", 19]].map(([k, v]) => (
                    <div key={k as string}>
                      <div className="flex justify-between"><span>{k}</span><span className="font-semibold">{v}%</span></div>
                      <div className="mt-1 h-1.5 rounded-full bg-line-soft overflow-hidden">
                        <div className="h-full bg-brand-gradient" style={{ width: `${v}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-ink tracking-tight">Work samples</h2>
            <div className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="aspect-square rounded-2xl bg-surface-blush overflow-hidden">
                  <div className="h-full w-full bg-brand-gradient opacity-40" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <div className="rounded-2xl border border-line p-5">
            <div className="text-xs uppercase tracking-widest font-semibold text-muted">Past brands</div>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Glossier", "Kiehl's", "Rare Beauty", "Fenty", "The Ordinary"].map((b) => (
                <span key={b} className="chip">{b}</span>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-line p-5">
            <div className="text-xs uppercase tracking-widest font-semibold text-muted">Posting windows</div>
            <ul className="mt-4 space-y-2 text-sm">
              <li className="flex justify-between"><span>Weekdays</span><span className="font-semibold">10am–2pm PT</span></li>
              <li className="flex justify-between"><span>Weekends</span><span className="font-semibold">Fri only</span></li>
              <li className="flex justify-between"><span>Blackout</span><span className="font-semibold">Dec 20–Jan 3</span></li>
            </ul>
          </div>
          <div className="rounded-2xl border border-line p-5 bg-surface-mint">
            <div className="text-xs uppercase tracking-widest font-semibold text-success">Availability</div>
            <div className="mt-3 text-sm text-ink/80">
              Booking Nov–Jan · Response typically under 24h
            </div>
          </div>
        </aside>
      </div></section>

      <CTASection title="Ready to book this creator?" primary={{ label: "Request booking", href: "/register" }} secondary={{ label: "Save to shortlist", href: "/register" }} />
    </PageShell>
  );
}
