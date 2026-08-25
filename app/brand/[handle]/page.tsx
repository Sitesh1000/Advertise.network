import Link from "next/link";
import { PageShell } from "@/components/site/PageShell";
import { Icon } from "@/components/ui/Icon";
import { CTASection } from "@/components/sections/CTASection";

export const metadata = { title: "Brand Profile · Advertise.Network" };

export default async function BrandProfilePage({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;
  const name = handle
    .split(/[-.]/)
    .map((s) => s[0]?.toUpperCase() + s.slice(1))
    .join(" ");

  return (
    <PageShell>
      <section className="bg-surface-lilac">
        <div className="container-page pt-10 pb-4">
          <Link href="/" className="text-sm text-ink/70 hover:text-ink inline-flex items-center gap-1.5">
            <Icon name="chevron-right" className="h-4 w-4 rotate-180" />
            Back
          </Link>
        </div>
      </section>
      <section className="bg-surface-lilac">
        <div className="container-page pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-5">
                <div className="h-20 w-20 rounded-2xl bg-brand-gradient shadow-card" />
                <div>
                  <h1 className="text-3xl font-semibold text-ink tracking-tight">{name}</h1>
                  <div className="text-sm text-muted">Public brand profile</div>
                </div>
              </div>
              <p className="mt-6 text-lg text-ink/70 max-w-2xl leading-relaxed">
                A public-safe brand page showing identity, description and completed collaborations. Sensitive campaign detail stays private inside the workspace.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-soft"><div className="container-page py-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-12">
          <div>
            <h2 className="text-2xl font-semibold text-ink tracking-tight">Completed collaborations</h2>
            <ul className="mt-4 divide-y divide-line rounded-2xl border border-line bg-white">
              {[
                ["Beauty · Reel series", "with Alina Ross · Q3 2025"],
                ["Fashion · Editorial", "with Zoya Ibrahim · Q2 2025"],
                ["Podcast · Sponsorship", "with Show A · Q2 2025"],
                ["Motion · Launch", "with Halogen · Q1 2025"],
              ].map(([k, v]) => (
                <li key={k as string} className="flex justify-between px-5 py-4 text-sm">
                  <span className="text-ink">{k}</span>
                  <span className="text-muted">{v}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-ink tracking-tight">Selected work</h2>
            <div className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="aspect-square rounded-2xl bg-surface-warm overflow-hidden">
                  <div className="h-full w-full bg-brand-gradient opacity-40" />
                </div>
              ))}
            </div>
          </div>
        </div>
        <aside className="lg:col-span-4 space-y-6">
          <div className="rounded-2xl border border-line p-5">
            <div className="text-xs uppercase tracking-widest font-semibold text-muted">Brand identity</div>
            <ul className="mt-4 space-y-2 text-sm">
              <li className="flex justify-between"><span>Category</span><span className="font-semibold">Beauty</span></li>
              <li className="flex justify-between"><span>Headquarters</span><span className="font-semibold">New York, US</span></li>
              <li className="flex justify-between"><span>Website</span><span className="font-semibold">brand.example</span></li>
            </ul>
          </div>
          <div className="rounded-2xl border border-line p-5 bg-surface-mint">
            <div className="text-xs uppercase tracking-widest font-semibold text-success">Open to</div>
            <div className="mt-3 text-sm text-ink/80">Creator collaborations · Publisher inventory · Vendor briefs</div>
          </div>
        </aside>
      </div></section>
      <CTASection title="Work with this brand?" primary={{ label: "Get in touch", href: "/contact" }} />
    </PageShell>
  );
}
