import Link from "next/link";
import { PageShell } from "@/components/site/PageShell";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { SectionBand } from "@/components/ui/SectionBand";
import { ImageShowcase } from "@/components/sections/ImageShowcase";
import { Icon } from "@/components/ui/Icon";

export const metadata = { title: "Pricing · Advertise.Network" };

const plans = [
  {
    name: "Starter",
    tag: "For creators & small buyers",
    price: "Talk to us",
    accent: false,
    features: [
      "Public media kit or advertiser profile",
      "Universal workflow (assign, apply, brief)",
      "Contracts, e-signature & PDF export",
      "Wallet, invoices & basic payouts",
      "Standard analytics",
    ],
    cta: { label: "Get started", href: "/register" },
  },
  {
    name: "Growth",
    tag: "For teams running campaigns",
    price: "Talk to us",
    accent: true,
    features: [
      "Everything in Starter",
      "Media planning across channels",
      "Creator discovery + similarity",
      "Marketplace bids & packages",
      "Attribution + model comparison",
      "Team roles & seat management",
    ],
    cta: { label: "Get started", href: "/register" },
  },
  {
    name: "Scale",
    tag: "For agencies & platform buyers",
    price: "Talk to us",
    accent: false,
    features: [
      "Everything in Growth",
      "Multi-client workspaces",
      "Margins & cross-client insights",
      "Vendor network management",
      "API & webhooks",
      "Priority support & SLAs",
    ],
    cta: { label: "Contact sales", href: "/contact" },
  },
];

const included = [
  "Universal delivery workflow",
  "Structured contracts + e-signature",
  "Wallet, invoices & basic payouts",
  "Discovery & marketplace access",
  "Baseline analytics & attribution",
  "Public profiles & shared reports",
];

export default function PricingPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Pricing"
        title="Choose the plan that fits"
        titleAccent="how you sell or buy"
        description="Every plan includes the universal workflow, contracts, wallet and analytics. Talk to us for a scoped quote based on your team and volume."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Pricing" }]}
        tone="brand"
      />

      <SectionBand tone="white">
        <div className="container-page py-16 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <div className="eyebrow">Plans</div>
            <h2 className="mt-3 text-display-md font-semibold text-ink tracking-tight text-balance">
              Simple tiers,{" "}
              <span className="font-display italic font-normal text-brand-700">
                scoped to your team
              </span>
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
            {plans.map((p) => (
              <div
                key={p.name}
                className={`relative rounded-3xl border p-8 flex flex-col text-center transition-all ${
                  p.accent
                    ? "border-brand/30 bg-white shadow-card-lg md:-translate-y-2 ring-1 ring-brand/20"
                    : "border-line bg-white shadow-card hover:-translate-y-0.5 hover:shadow-card-lg"
                }`}
              >
                {p.accent && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-brand text-white px-3 py-1 text-[11px] font-semibold uppercase tracking-widest shadow-pop">
                    <Icon name="sparkles" className="h-3.5 w-3.5" />
                    Most popular
                  </span>
                )}
                <div className="text-xs uppercase tracking-widest font-semibold text-muted">
                  {p.tag}
                </div>
                <div className="mt-2 text-2xl font-semibold tracking-tight text-ink">
                  {p.name}
                </div>
                <div
                  className={`mt-6 text-3xl font-semibold tracking-tight ${
                    p.accent ? "bg-brand-gradient bg-clip-text text-transparent" : "text-ink"
                  }`}
                >
                  {p.price}
                </div>
                <div className="mt-1 text-xs text-muted">
                  Scoped by team & volume
                </div>
                <ul className="mt-8 space-y-3 flex-1 text-left mx-auto max-w-[280px]">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-ink/80">
                      <Icon name="check" className="h-4 w-4 mt-0.5 text-brand" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href={p.cta.href}
                  className={`mt-8 btn ${
                    p.accent ? "btn-brand" : "btn-primary"
                  } w-full justify-center`}
                >
                  {p.cta.label}
                  <Icon name="arrow-right" className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </SectionBand>

      <ImageShowcase
        image="/images/showcase/photo-1579621970588-a35d0e7ab9b6.jpg"
        alt="Neatly organised finance charts and coins on a desk"
        eyebrow="Transparent pricing"
        title="What you see is what you pay"
        body="No per-seat surprises, no locked-away features. Take on more clients or launch a bigger campaign — the base cost stays predictable."
        align="right"
        height="md"
      />

      <SectionBand tone="soft" decorate>
        <div className="container-page py-16 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <div className="eyebrow">Included in every plan</div>
            <h2 className="mt-3 text-display-md font-semibold text-ink tracking-tight text-balance">
              Never limited on the fundamentals
            </h2>
            <p className="mt-4 text-lg text-ink/70 leading-relaxed">
              The essentials every workspace needs from day one — no matter the tier.
            </p>
          </div>
          <ul className="mx-auto mt-12 max-w-4xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {included.map((f) => (
              <li
                key={f}
                className="flex items-start gap-3 rounded-2xl border border-line bg-white p-4 shadow-card"
              >
                <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand/10 text-brand ring-1 ring-brand/20">
                  <Icon name="check" className="h-3.5 w-3.5" />
                </span>
                <span className="text-sm text-ink/80">{f}</span>
              </li>
            ))}
          </ul>
        </div>
      </SectionBand>

      <CTASection
        title="Want a quote for your team?"
        primary={{ label: "Contact sales", href: "/contact" }}
        secondary={{ label: "Get Started", href: "/register" }}
      />
    </PageShell>
  );
}
