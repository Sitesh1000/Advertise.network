import Link from "next/link";
import { PageShell } from "@/components/site/PageShell";
import { PageHero } from "@/components/sections/PageHero";
import { SectionBand } from "@/components/ui/SectionBand";
import { ImageShowcase } from "@/components/sections/ImageShowcase";
import { Icon } from "@/components/ui/Icon";

export const metadata = { title: "Onboarding · Advertise.Network" };

const flows = [
  { role: "Advertiser", href: "#advertiser", tone: "warm" as const, band: "white" as const, icon: "megaphone" as const, steps: ["Business Profile", "Brand Details", "Campaign Goals", "Audience", "Budget", "First Campaign"] },
  { role: "Agency", href: "#agency", tone: "warm" as const, band: "soft" as const, icon: "briefcase" as const, steps: ["Agency Profile", "Add Clients", "Add Team", "Add Vendors", "First Campaign"] },
  { role: "Creator", href: "#creator", tone: "mint" as const, band: "white" as const, icon: "star" as const, steps: ["Profile", "Channels", "Audience", "Rate Cards", "Media Kit", "Availability"] },
  { role: "Publisher", href: "#publisher", tone: "sky" as const, band: "sky" as const, icon: "video" as const, steps: ["Profile", "Channels", "Inventory", "Rates", "Availability"] },
  { role: "Vendor", href: "#vendor", tone: "lilac" as const, band: "white" as const, icon: "camera" as const, steps: ["Business Profile", "Services", "Portfolio", "Pricing", "Availability"] },
];

export default function OnboardingPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Welcome"
        title="Let's set up your"
        titleAccent="workspace"
        description="Pick your activity mode to see the right onboarding flow. You can add more modes to your account anytime."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Onboarding" }]}
        tone="brand"
      />

      <ImageShowcase
        image="/images/showcase/photo-1522202176988-66273c2fd55f.jpg"
        alt="A welcoming team meeting new colleagues"
        eyebrow="Setup, not homework"
        title="Ready in an afternoon — not a month"
        body="Each flow is a handful of steps with sensible defaults. Skip anything now, come back and fill it in later — nothing is a hard gate."
        align="center"
        height="md"
      />

      {flows.map((f) => (
        <SectionBand key={f.role} tone={f.band}>
          <div id={f.role.toLowerCase()} className="container-page py-16 md:py-20">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand/10 text-brand ring-1 ring-brand/20">
                <Icon name={f.icon} className="h-6 w-6" />
              </div>
              <div className="mt-4 text-[11px] uppercase tracking-[0.14em] font-semibold text-muted">
                Onboarding flow
              </div>
              <h2 className="mt-2 text-display-md font-semibold text-ink tracking-tight text-balance">
                {f.role}
              </h2>
            </div>
            <ol className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {f.steps.map((s, i) => (
                <li
                  key={s}
                  className="group relative rounded-2xl bg-white border border-line p-5 text-center shadow-card transition-all hover:-translate-y-0.5 hover:shadow-card-lg"
                >
                  <span className="mx-auto inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand/10 text-brand text-[11px] font-semibold ring-1 ring-brand/20">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="mt-3 text-sm font-semibold text-ink">{s}</div>
                  {i < f.steps.length - 1 && (
                    <Icon
                      name="chevron-right"
                      className="absolute -right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-brand/40 hidden lg:block"
                    />
                  )}
                </li>
              ))}
            </ol>
            <div className="mt-10 flex justify-center">
              <Link href="/register" className="btn-primary">
                Start {f.role.toLowerCase()} setup
                <Icon name="arrow-right" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </SectionBand>
      ))}
    </PageShell>
  );
}
