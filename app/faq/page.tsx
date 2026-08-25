import { PageShell } from "@/components/site/PageShell";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { SectionBand } from "@/components/ui/SectionBand";
import { ImageShowcase } from "@/components/sections/ImageShowcase";
import { FaqTabs, type FaqGroup } from "@/components/sections/FaqTabs";

export const metadata = { title: "FAQ · Advertise.Network" };

const groups: FaqGroup[] = [
  {
    title: "General",
    icon: "sparkles",
    items: [
      ["What is Advertise.Network?", "A multi-tenant advertising and creator marketplace connecting advertisers, agencies, creators, publishers and vendors — with a unified workflow across every trading route."],
      ["Who is it for?", "Five activity modes: Advertiser, Agency, Influencer, Publisher and Vendor. Super Admin operates globally."],
      ["What are 'activity modes'?", "Switching mode changes your workspace context. One account, many roles."],
    ],
  },
  {
    title: "Trading & deals",
    icon: "handshake",
    items: [
      ["How do deals get created?", "Through seven documented flows: Direct Assignment, Application, Brief, Brief Bid, Expression of Interest, Marketplace Bid, Package Purchase and Vendor Hire."],
      ["What are the trading routes?", "Campaign (assign/apply/brief), Marketplace (bids/packages/vendor) and Opportunities (availability-driven)."],
      ["How does the delivery flow work?", "Universal flow: Work Assigned → Accept → In Progress → Submit → Review → Approve or Revise → Complete. Revisions are capped at three rounds."],
    ],
  },
  {
    title: "Contracts, billing & disputes",
    icon: "file",
    items: [
      ["Are contracts required?", "Every deal is contract-first — templates, generation, e-signature and PDF export are built in."],
      ["How does billing work?", "One reconciling ledger: wallet, transactions, invoices, payment methods, payments, payouts and subscription."],
      ["What happens in a dispute?", "A dispute freezes work and preserves the exact status at freeze-time, so nothing gets lost."],
    ],
  },
  {
    title: "Analytics & privacy",
    icon: "shield",
    items: [
      ["How is spend reported?", "Allocation and estimated spend are always shown separately from measured spend."],
      ["What can be shared publicly?", "Public profiles expose only fields intended for public consumption. Shared reports use tokenised URLs with revoke and expiry."],
    ],
  },
];

export default function FaqPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="FAQ"
        title="Answers,"
        titleAccent="by topic"
        description="Common questions across roles, deals, contracts, billing and analytics."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "FAQ" }]}
        tone="lilac"
      />

      <ImageShowcase
        image="/images/showcase/photo-1573497019940-1c28c88b4f3e.jpg"
        alt="A customer support specialist smiling at a laptop"
        eyebrow="Real humans"
        title="Answers first — support second"
        body="Docs, walkthroughs and a live team stand behind every module. If a question here doesn't cover it, our team responds within one business day."
        align="right"
        height="md"
      />

      <SectionBand tone="soft" decorate>
        <FaqTabs groups={groups} />
      </SectionBand>

      <CTASection
        title="Still have questions?"
        primary={{ label: "Contact us", href: "/contact" }}
        secondary={{ label: "Read the docs", href: "/developers" }}
      />
    </PageShell>
  );
}
