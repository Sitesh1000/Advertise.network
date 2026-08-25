import Link from "next/link";
import { PageShell } from "@/components/site/PageShell";
import { PageHero } from "@/components/sections/PageHero";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { CTASection } from "@/components/sections/CTASection";
import { SectionBand } from "@/components/ui/SectionBand";
import { ImageShowcase } from "@/components/sections/ImageShowcase";
import { Icon } from "@/components/ui/Icon";

export const metadata = { title: "API & Developer · Advertise.Network" };

const quickstart = [
  {
    step: "01",
    lang: "bash",
    caption: "Authenticate",
    code: `curl -H "Authorization: Bearer $AN_KEY" \\
     https://api.advertise.network/v1/me`,
  },
  {
    step: "02",
    lang: "bash",
    caption: "Create a campaign",
    code: `curl -X POST https://api.advertise.network/v1/campaigns \\
  -H "Authorization: Bearer $AN_KEY" \\
  -d '{"name":"Q4 Beauty","budget":180000,"currency":"USD"}'`,
  },
  {
    step: "03",
    lang: "bash",
    caption: "Discover creators",
    code: `curl -G https://api.advertise.network/v1/discovery/creators \\
  -H "Authorization: Bearer $AN_KEY" \\
  --data-urlencode "audience.age=18-34" \\
  --data-urlencode "audience.geo=US"`,
  },
];

const pillars = [
  { icon: "lock" as const, title: "API keys", body: "Rotate, scope and audit-log every credential." },
  { icon: "globe" as const, title: "Gateway", body: "One base URL. Rate limits, retries and idempotency built in." },
  { icon: "bolt" as const, title: "Webhooks", body: "React to delivery, approval and payment events." },
  { icon: "code" as const, title: "SDKs", body: "TypeScript, Python and Ruby — same feature parity." },
];

export default function DevelopersPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="API & developer"
        title="Build on top of the"
        titleAccent="advertising marketplace"
        description="Programmatic access to campaigns, discovery, marketplace, contracts, delivery, analytics and billing — through one gateway."
        primaryCta={{ label: "Open Developer Portal", href: "/developers" }}
        secondaryCta={{ label: "Read the Docs", href: "/developers" }}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Developers" }]}
        tone="lilac"
      />

      <SectionBand tone="white">
        <div className="container-page py-16 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <div className="eyebrow">Quickstart</div>
            <h2 className="mt-3 text-display-md font-semibold text-ink tracking-tight text-balance">
              Ship your first integration in three requests
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-5">
            {quickstart.map((q) => (
              <div
                key={q.step}
                className="group relative rounded-2xl border border-line bg-white shadow-card overflow-hidden transition-all hover:-translate-y-0.5 hover:shadow-card-lg"
              >
                <div className="flex items-center justify-between px-5 py-3 border-b border-line bg-surface-soft">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-brand/10 text-brand text-[11px] font-semibold ring-1 ring-brand/20">
                      {q.step}
                    </span>
                    <span className="text-sm font-semibold text-ink">{q.caption}</span>
                  </div>
                  <span className="text-[10px] uppercase tracking-widest text-muted font-semibold">
                    {q.lang}
                  </span>
                </div>
                <pre className="p-5 text-[12.5px] leading-relaxed text-ink/80 font-mono overflow-x-auto">
                  {q.code}
                </pre>
              </div>
            ))}
          </div>
        </div>
      </SectionBand>

      <ImageShowcase
        image="/images/showcase/photo-1461749280684-dccba630e2f6.jpg"
        alt="Terminal window with code on a developer's screen"
        eyebrow="Ship faster"
        title="A first-class API built for the platform"
        body="Every module you see in the UI is available over the API — with typed SDKs, webhooks, and sandbox keys that never touch production."
        align="left"
        height="md"
        badge={{ value: "v1", label: "GA" }}
      />

      <SectionBand tone="soft" decorate>
        <div className="container-page py-16 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <div className="eyebrow">Platform primitives</div>
            <h2 className="mt-3 text-display-md font-semibold text-ink tracking-tight text-balance">
              Everything you need, nothing you don't
            </h2>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {pillars.map((p) => (
              <div
                key={p.title}
                className="rounded-2xl bg-white border border-line p-6 text-center shadow-card transition-all hover:-translate-y-0.5 hover:shadow-card-lg"
              >
                <div className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand ring-1 ring-brand/20">
                  <Icon name={p.icon} className="h-5 w-5" />
                </div>
                <div className="mt-4 text-sm font-semibold text-ink">{p.title}</div>
                <p className="mt-1.5 text-sm text-ink/70 leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <Link href="/register" className="btn-primary">
              Get your API key
              <Icon name="arrow-right" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </SectionBand>

      <SectionBand tone="white">
        <FeatureGrid
          eyebrow="Coverage"
          title="Every module, over the API"
          items={[
            { icon: "megaphone", title: "Campaigns", body: "Media plans, campaigns, line items, briefs, applications." },
            { icon: "search", title: "Discovery", body: "Creator search, similarity, saved searches and alerts." },
            { icon: "layers", title: "Marketplace", body: "Listings, packages, bids and deals." },
            { icon: "file", title: "Contracts", body: "Templates, generation and e-signature lifecycle." },
            { icon: "check-badge", title: "Delivery", body: "Assignments, submissions and approvals." },
            { icon: "chart", title: "Analytics", body: "Clicks, conversions, attribution and ROI." },
            { icon: "wallet", title: "Billing", body: "Wallet, invoices, payments and payouts." },
            { icon: "shield", title: "Auth & tenancy", body: "OAuth, MFA and workspace-scoped access." },
          ]}
          columns={4}
        />
      </SectionBand>

      <CTASection
        title="Build with the platform"
        primary={{ label: "Open Developer Portal", href: "/developers" }}
        secondary={{ label: "Read the Docs", href: "/developers" }}
      />
    </PageShell>
  );
}
