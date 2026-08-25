import Link from "next/link";
import { PageShell } from "@/components/site/PageShell";
import { PageHero } from "@/components/sections/PageHero";
import { Icon } from "@/components/ui/Icon";
import { CTASection } from "@/components/sections/CTASection";
import { SectionBand } from "@/components/ui/SectionBand";
import { ImageShowcase } from "@/components/sections/ImageShowcase";

export const metadata = { title: "Resources · Advertise.Network" };

const collections = [
  { label: "Getting started", count: 12, tone: "bg-surface-indigo", icon: "compass" },
  { label: "Campaign playbooks", count: 24, tone: "bg-surface-warm", icon: "megaphone" },
  { label: "Creator toolkit", count: 18, tone: "bg-surface-mint", icon: "star" },
  { label: "Publisher toolkit", count: 14, tone: "bg-surface-sky", icon: "video" },
  { label: "Vendor toolkit", count: 11, tone: "bg-surface-lilac", icon: "camera" },
  { label: "Analytics & attribution", count: 16, tone: "bg-surface-blush", icon: "chart" },
];

const articles = [
  { title: "The three trading routes, explained", tag: "How it works", read: "6 min" },
  { title: "Audience-first discovery: a template", tag: "Playbook", read: "8 min" },
  { title: "Writing briefs creators actually apply to", tag: "Playbook", read: "5 min" },
  { title: "Setting a payout schedule that works", tag: "Creator", read: "4 min" },
  { title: "Attribution models: which to trust when", tag: "Analytics", read: "9 min" },
  { title: "Vendor SOWs without the drama", tag: "Vendor", read: "7 min" },
];

export default function ResourcesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Resources"
        title="Guides, playbooks &"
        titleAccent="how-tos"
        description="Everything you need to run better campaigns, publish smarter listings and deliver dispute-safe work."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Resources" }]}
        tone="sky"
        searchPlaceholder="Search guides, playbooks and templates…"
        quickTags={["Getting started", "Briefs", "Attribution", "Payouts", "Contracts"]}
      />

      <SectionBand tone="white">
        <div className="container-page py-16 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <div className="eyebrow">Collections</div>
            <h2 className="mt-3 text-display-md font-semibold text-ink tracking-tight text-balance">
              Browse by topic
            </h2>
          </div>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {collections.map((c) => (
              <Link
                key={c.label}
                href="#"
                className={`group aspect-square rounded-2xl border border-line ${c.tone} p-4 flex flex-col justify-between shadow-card hover:shadow-card-lg hover:-translate-y-0.5 transition-all`}
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white border border-line">
                  <Icon name={c.icon as never} className="h-4 w-4 text-ink" />
                </span>
                <div>
                  <div className="text-sm font-semibold text-ink">{c.label}</div>
                  <div className="text-xs text-ink/60">{c.count} articles</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </SectionBand>

      <ImageShowcase
        image="/images/showcase/photo-1481627834876-b7833e8f5570.jpg"
        alt="A library of books and reference material"
        eyebrow="Deep dives"
        title="Playbooks written by operators"
        body="How to negotiate a marketplace bid, structure a season-long brief, or design a compensation ladder — real templates from real deals."
        align="left"
        height="md"
      />

      <SectionBand tone="soft" decorate>
        <div className="container-page py-16 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <div className="eyebrow">Latest reads</div>
            <h2 className="mt-3 text-display-md font-semibold text-ink tracking-tight text-balance">
              Fresh guides from the team
            </h2>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {articles.map((a) => (
              <Link
                key={a.title}
                href="#"
                className="card card-hover overflow-hidden block"
              >
                <div className="aspect-[16/10] bg-brand-gradient opacity-70" />
                <div className="p-5">
                  <div className="chip">{a.tag}</div>
                  <h3 className="mt-3 text-base font-semibold text-ink tracking-tight">
                    {a.title}
                  </h3>
                  <div className="mt-3 text-xs text-muted inline-flex items-center gap-1.5">
                    <Icon name="clock" className="h-3.5 w-3.5" />
                    {a.read} read
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <Link href="#" className="btn-secondary text-sm">
              Browse all guides
              <Icon name="arrow-right" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </SectionBand>

      <CTASection
        title="Prefer to talk to a human?"
        primary={{ label: "Contact us", href: "/contact" }}
        secondary={{ label: "FAQ", href: "/faq" }}
      />
    </PageShell>
  );
}
