import { PageShell } from "@/components/site/PageShell";
import { PageHero } from "@/components/sections/PageHero";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { StatsBand } from "@/components/sections/StatsBand";
import { CTASection } from "@/components/sections/CTASection";
import { SectionBand } from "@/components/ui/SectionBand";
import { ImageShowcase } from "@/components/sections/ImageShowcase";

export const metadata = { title: "Platform · Advertise.Network" };

export default function PlatformPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Platform overview"
        title="One platform to plan, discover, deliver,"
        titleAccent="approve, pay and measure."
        description="Every capability the modern advertising marketplace needs — organised around a single universal workflow shared across all trading routes."
        primaryCta={{ label: "See How It Works", href: "/platform/how-it-works" }}
        secondaryCta={{ label: "Explore Marketplace", href: "/platform/marketplace" }}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Platform" }]}
        tone="brand"
      />

      <SectionBand tone="white">
        <FeatureGrid
          eyebrow="Capabilities"
          title="What you can do with Advertise.Network"
          items={[
            { icon: "compass", title: "How It Works", body: "The end-to-end story: Plan → Discover → Connect → Deliver → Approve → Measure → Pay." },
            { icon: "megaphone", title: "Campaign Management", body: "Media plans, campaigns, line items, briefs, applications, assignments and approvals." },
            { icon: "search", title: "Creator Discovery", body: "Audience-first search: demographics, location, interests, engagement, similarity and alerts." },
            { icon: "layers", title: "Marketplace", body: "Listings, packages, creator and publisher inventory and vendor services." },
            { icon: "target", title: "Opportunities", body: "Discover, Pipeline, Seasonal and My Bookings — sell your availability." },
            { icon: "palette", title: "Content & Creative", body: "Brand assets, ad units, validation, moderation, usage rights and versioning." },
            { icon: "chart", title: "Analytics & Attribution", body: "Clicks, conversions, attribution, ROI, CPC, CPA, ROAS by channel and creative." },
            { icon: "file", title: "Contracts", body: "Templates, generation, e-signature, pending / active / expiring states and PDF export." },
            { icon: "wallet", title: "Payments & Billing", body: "Wallet, transactions, invoices, payment methods, payments, payouts and subscription." },
          ]}
        />
      </SectionBand>

      <ImageShowcase
        image="/images/showcase/photo-1497215728101-856f4ea42174.jpg"
        alt="A modern workspace with monitors and collaboration tools"
        eyebrow="One platform"
        title="Plan, discover, deliver — in one workspace"
        body="Every module in Advertise.Network shares the same workflow, contracts, ledger and analytics. Switch mode, not app."
        align="center"
        height="lg"
      />

      <SectionBand tone="soft" decorate>
        <StatsBand
          eyebrow="By the numbers"
          title="Built as one integrated platform"
          stats={[
            { value: "5", label: "Activity modes" },
            { value: "7", label: "Trading routes" },
            { value: "1", label: "Universal workflow" },
            { value: "3×", label: "Revision cap" },
          ]}
        />
      </SectionBand>

      <CTASection />
    </PageShell>
  );
}
