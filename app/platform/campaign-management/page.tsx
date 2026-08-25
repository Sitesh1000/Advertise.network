import { PageShell } from "@/components/site/PageShell";
import { PageHero } from "@/components/sections/PageHero";
import { FeatureSplit } from "@/components/sections/FeatureSplit";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { CTASection } from "@/components/sections/CTASection";
import { SectionBand } from "@/components/ui/SectionBand";
import { ImageShowcase } from "@/components/sections/ImageShowcase";

export const metadata = { title: "Campaign Management · Advertise.Network" };

export default function CampaignMgmtPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Campaign management"
        title="From campaign planning"
        titleAccent="to delivery"
        description="Media plans, campaigns, line items, briefs, applications, assignments, approvals, creative and analytics — one connected chain from goal to measurement."
        primaryCta={{ label: "Start a Campaign", href: "/register" }}
        secondaryCta={{ label: "See How It Works", href: "/platform/how-it-works" }}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Platform", href: "/platform" }, { label: "Campaign Management" }]}
        tone="warm"
      />
      <SectionBand tone="white">
      <FeatureSplit
        blocks={[
          {
            eyebrow: "Media planning",
            title: "Plan the whole quarter before you spend a rupee",
            body: "Structure media plans across channels and audiences, distribute budgets and hold estimated vs. measured spend separately.",
            bullets: ["Quarterly and campaign-level plans", "Multi-channel budget distribution", "Estimated vs. measured reconciliation"],
            visual: { tone: "brand", kind: "list", payload: { title: "Q4 Beauty · $180k", items: [["Instagram Reels", "$70k"], ["YouTube Shorts", "$45k"], ["Podcast Ads", "$25k"], ["Newsletter", "$18k"], ["Vendors", "$22k"]] } },
          },
          {
            eyebrow: "Campaigns & line items",
            title: "Break big goals into shippable units of work",
            body: "Campaigns contain line items — the atomic units that get assigned, bid on or booked. Each carries its own brief, budget and delivery timeline.",
            bullets: ["Reusable brief templates", "Per-line-item budgets", "Deadline & timezone controls"],
            visual: { tone: "mint", kind: "kanban", payload: { items: [["Draft", "3"], ["Active", "4"], ["Review", "3"]] } },
          },
          {
            eyebrow: "Briefs & applications",
            title: "Publish briefs. Invite creators. Accept the best.",
            body: "Send briefs to a shortlist or open them to the marketplace. Applications and brief-bids feed one inbox with structured comparison.",
            visual: { tone: "lilac", kind: "tags", payload: { title: "Filters", items: ["Verified only", "Audience US", "Beauty", "50k+", "High ER", "Under $2k", "Delivery <10 days"] } },
          },
          {
            eyebrow: "Creator assignment & approvals",
            title: "One review flow across every deal",
            body: "Accepted work moves through the universal delivery flow: submit → review → revise (capped 3×) → approve → complete.",
            bullets: ["Threaded feedback per submission", "Revision cap prevents runaway rounds", "Dispute path freezes and preserves state"],
            visual: { tone: "sky", kind: "list", payload: { title: "Review states", items: [["Submitted", "Waiting on you"], ["In Review", "Revision requested"], ["Approved", "Ready to invoice"], ["Complete", "Paid & measured"]] } },
          },
        ]}
      />
      </SectionBand>
      <ImageShowcase
        image="/images/showcase/photo-1552664730-d307ca884978.jpg"
        alt="A team planning a marketing campaign at a shared desk"
        eyebrow="Plan → Ship"
        title="Every campaign, one workspace"
        body="Media plans, briefs, applications and approvals stay on the same thread — from the first budget line to the final invoice."
        align="left"
        height="md"
      />
      <SectionBand tone="soft" decorate>
      <FeatureGrid
        eyebrow="Everything in the campaign story"
        title="What you get, module by module"
        items={[
          { icon: "target", title: "Media planning", body: "Multi-channel plans with budgets, timing and audience." },
          { icon: "megaphone", title: "Campaign creation", body: "Goals, brand, audience, budget and creative brief." },
          { icon: "wallet", title: "Budget management", body: "Allocation, commitments and measured spend, kept separate." },
          { icon: "layers", title: "Line items", body: "Atomic units of work with owner, timeline and budget." },
          { icon: "file", title: "Briefs", body: "Templates, versions, attachments and target recipients." },
          { icon: "handshake", title: "Applications", body: "Structured comparison, notes and shortlist actions." },
          { icon: "users", title: "Creator assignment", body: "Direct assign, invite, or accept an applied creator." },
          { icon: "check-badge", title: "Approvals", body: "Universal review flow with capped revisions." },
          { icon: "chart", title: "Campaign analytics", body: "Delivery, engagement, conversions and attributed ROI." },
        ]}
        columns={3}
      />
      </SectionBand>
      <CTASection title="Ready to plan your next campaign?" primary={{ label: "Explore Campaign Management", href: "/register" }} />
    </PageShell>
  );
}
