import { PageShell } from "@/components/site/PageShell";
import { PageHero } from "@/components/sections/PageHero";
import { StepsFlow } from "@/components/sections/StepsFlow";
import { FeatureSplit } from "@/components/sections/FeatureSplit";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { CTASection } from "@/components/sections/CTASection";
import { SectionBand } from "@/components/ui/SectionBand";
import { ImageShowcase } from "@/components/sections/ImageShowcase";

export const metadata = { title: "How It Works · Advertise.Network" };

export default function HowItWorksPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="How it works"
        title="From campaign idea to"
        titleAccent="completed delivery"
        description="Every deal — direct assignment, marketplace bid or open brief — travels through the same seven-step universal workflow."
        primaryCta={{ label: "Get Started", href: "/register" }}
        secondaryCta={{ label: "Explore Marketplace", href: "/marketplace/creators" }}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Platform", href: "/platform" }, { label: "How It Works" }]}
        tone="brand"
      />
      <SectionBand tone="white">
      <StepsFlow
        eyebrow="The universal workflow"
        title="Plan → Discover → Connect → Deliver → Approve → Measure → Pay"
        steps={[
          { label: "Plan", body: "Set goals, audience, budget and timing." },
          { label: "Discover", body: "Find creators, inventory and services." },
          { label: "Connect", body: "Assign, apply, bid or book." },
          { label: "Deliver", body: "Submit links, files and drafts." },
          { label: "Approve", body: "Review, revise (capped 3×), approve." },
          { label: "Measure", body: "Clicks, conversions, attribution, ROI." },
          { label: "Pay", body: "Invoices, wallet and payouts." },
        ]}
      />
      </SectionBand>
      <SectionBand tone="soft" decorate>
      <FeatureSplit
        blocks={[
          {
            eyebrow: "What is Advertise.Network",
            title: "A multi-tenant advertising and creator marketplace",
            body: "Advertise.Network connects advertisers, agencies, creators, publishers, vendors and a platform operator through one workspace. Switching activity modes changes your context without leaving the app.",
            bullets: [
              "5 activity modes: Advertiser, Agency, Influencer, Publisher, Vendor",
              "Super Admin operates globally",
              "One universal work story across every trading route",
            ],
            visual: {
              tone: "brand",
              kind: "tags",
              payload: {
                title: "Activity modes",
                items: ["Advertiser", "Agency", "Influencer", "Publisher", "Vendor", "Super Admin"],
              },
            },
          },
          {
            eyebrow: "Marketplace ecosystem",
            title: "Every side connected in one system",
            body: "Buyers plan and pay. Sellers publish and deliver. The platform brokers contracts, approvals, disputes and reconciliation.",
            visual: {
              tone: "mint",
              kind: "list",
              payload: {
                title: "Roles & interactions",
                items: [
                  ["Advertisers → Creators", "Campaigns, briefs"],
                  ["Advertisers → Publishers", "Inventory buys"],
                  ["Agencies → Advertisers", "Managed clients"],
                  ["Vendors → All parties", "Production services"],
                ],
              },
            },
          },
          {
            eyebrow: "Trading routes",
            title: "Direct, marketplace or opportunity-driven",
            body: "Every deal starts in one of three routes and joins the universal workflow. Buyers get flexibility; sellers get pipeline.",
            bullets: [
              "Campaign: assignments, applications, briefs and brief-bids",
              "Marketplace: bids, packages and vendor hires",
              "Opportunities: expressions of interest against availability",
            ],
            visual: {
              tone: "warm",
              kind: "kanban",
              payload: { items: [["Campaign", "3"], ["Marketplace", "4"], ["Opportunities", "2"]] },
            },
          },
        ]}
      />
      </SectionBand>
      <ImageShowcase
        image="/images/showcase/photo-1522071820081-009f0129c71c.jpg"
        alt="Team collaborating around a shared table"
        eyebrow="One workflow"
        title="Every deal, the same journey"
        body="Direct assignment, marketplace bid or open brief — they all travel the same seven-step path from plan to paid."
        align="center"
        height="md"
      />
      <SectionBand tone="mint">
      <FeatureGrid
        eyebrow="Guarantees"
        title="Structured, transparent, dispute-safe"
        items={[
          { icon: "shield", title: "Structured contracts", body: "Every deal starts on paper both sides agreed to — with e-signature and PDF export." },
          { icon: "check-badge", title: "Approval-first delivery", body: "Universal review flow with revisions capped at three rounds." },
          { icon: "handshake", title: "Dispute-safe status", body: "Disputes freeze work and preserve the exact state at freeze-time." },
          { icon: "wallet", title: "Ledger-native billing", body: "Wallet, invoices, payments and payouts reconcile through one ledger." },
          { icon: "chart", title: "Measured, not estimated", body: "Estimated spend is separated from measured spend across all analytics." },
          { icon: "lock", title: "Privacy-safe profiles", body: "Public profiles expose only information intended for public consumption." },
        ]}
      />
      </SectionBand>
      <CTASection />
    </PageShell>
  );
}
