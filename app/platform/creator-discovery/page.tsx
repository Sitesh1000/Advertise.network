import { PageShell } from "@/components/site/PageShell";
import { PageHero } from "@/components/sections/PageHero";
import { FeatureSplit } from "@/components/sections/FeatureSplit";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { CTASection } from "@/components/sections/CTASection";
import { SectionBand } from "@/components/ui/SectionBand";
import { ImageShowcase } from "@/components/sections/ImageShowcase";

export const metadata = { title: "Creator Discovery · Advertise.Network" };

export default function CreatorDiscoveryPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Creator discovery"
        title="Find the right creators for"
        titleAccent="your audience"
        description="Audience-first search across demographics, location, interests, engagement and similarity — with saved searches and alerts."
        primaryCta={{ label: "Discover Creators", href: "/marketplace/creators" }}
        secondaryCta={{ label: "See How It Works", href: "/platform/how-it-works" }}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Platform", href: "/platform" }, { label: "Creator Discovery" }]}
        tone="mint"
      />
      <SectionBand tone="white">
      <FeatureSplit
        blocks={[
          {
            eyebrow: "Audience-first search",
            title: "Start from the audience, not the creator",
            body: "Filter creators by their followers' demographics, geography, interests and behaviour. The right creator is the one whose audience matches yours.",
            visual: { tone: "brand", kind: "tags", payload: { title: "Audience filters", items: ["Age 18-34", "US · UK · CA", "Beauty enthusiasts", "Skincare buyers", "High engagement", "Growing audience"] } },
          },
          {
            eyebrow: "Creator cards & fit",
            title: "One-glance decisions",
            body: "Each card shows audience fit %, engagement rate, past brands and posting windows — so you can shortlist in seconds.",
            bullets: ["Audience fit score against your target", "Engagement rate & posting frequency", "Recent brand collaborations"],
            visual: {
              tone: "warm",
              kind: "list",
              payload: {
                title: "Sample match — Alina Ross",
                items: [
                  ["Audience fit", "96%"],
                  ["Engagement rate", "4.8%"],
                  ["Reach", "148k"],
                  ["Past brands", "Glossier, Kiehl's"],
                ],
              },
            },
          },
          {
            eyebrow: "Creator similarity",
            title: "Find more of what already works",
            body: "Loved a creator? Find lookalikes with similar audiences, content style and engagement patterns.",
            visual: { tone: "lilac", kind: "chart", payload: { title: "Similarity scores", items: [["A", "94"], ["B", "88"], ["C", "82"], ["D", "78"], ["E", "72"], ["F", "68"]] } },
          },
          {
            eyebrow: "Shortlist, save, alert",
            title: "Never lose a good lead",
            body: "Save searches, get alerted when a matching creator becomes available and share shortlists with your team or client.",
            bullets: ["Saved searches with alerts", "Shortlists shareable with teams", "One-click invite to brief"],
            visual: { tone: "sky", kind: "kanban", payload: { items: [["Saved", "3"], ["Shortlist", "4"], ["Invited", "2"]] } },
          },
        ]}
      />
      </SectionBand>
      <ImageShowcase
        image="/images/showcase/photo-1493612276216-ee3925520721.jpg"
        alt="A creator filming a piece of content with a smartphone"
        eyebrow="Audience-first"
        title="The right audience — not just the right name"
        body="Filter by who they reach, not what they post. Fit scores, similarity search and saved-search alerts keep your shortlist current."
        align="right"
        height="md"
      />
      <SectionBand tone="soft" decorate>
      <FeatureGrid
        eyebrow="Everything under discovery"
        title="How discovery is built"
        items={[
          { icon: "search", title: "Audience-first search", body: "Filter by who they reach, not what they post." },
          { icon: "target", title: "Fit scoring", body: "Match audience overlap against your target." },
          { icon: "users", title: "Similarity", body: "Lookalikes by audience and content signals." },
          { icon: "star", title: "Shortlists", body: "Save, compare and share with your team." },
          { icon: "bolt", title: "Saved searches & alerts", body: "Get notified the moment a match appears." },
          { icon: "check-badge", title: "Verified creators", body: "Verified identity and channel ownership." },
        ]}
      />
      </SectionBand>
      <CTASection title="Ready to build a shortlist?" primary={{ label: "Discover Creators", href: "/marketplace/creators" }} />
    </PageShell>
  );
}
