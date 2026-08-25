import { PageShell } from "@/components/site/PageShell";
import { PageHero } from "@/components/sections/PageHero";
import { FeatureSplit } from "@/components/sections/FeatureSplit";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { StatsBand } from "@/components/sections/StatsBand";
import { CTASection } from "@/components/sections/CTASection";
import { SectionBand } from "@/components/ui/SectionBand";
import { ImageShowcase } from "@/components/sections/ImageShowcase";

export const metadata = { title: "Analytics & Attribution · Advertise.Network" };

export default function AnalyticsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Analytics & attribution"
        title="Know what your campaigns"
        titleAccent="are delivering"
        description="Clicks, conversions, attribution, ROI, CPC, CPA and ROAS — by channel, creative and creator. Estimated spend is never confused with measured spend."
        primaryCta={{ label: "Explore Analytics", href: "/register" }}
        secondaryCta={{ label: "See How It Works", href: "/platform/how-it-works" }}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Platform", href: "/platform" }, { label: "Analytics & Attribution" }]}
        tone="mint"
      />
      <SectionBand tone="white">
        <StatsBand stats={[{ value: "6", label: "Attribution models" }, { value: "28+", label: "Trackable events" }, { value: "1", label: "Ledger of record" }, { value: "0", label: "Inflated numbers" }]} />
      </SectionBand>
      <SectionBand tone="soft" decorate>
      <FeatureSplit
        blocks={[
          {
            eyebrow: "Performance overview",
            title: "One dashboard for every campaign",
            body: "See delivery, engagement, conversions and attributed ROI across your active work — filterable by campaign, channel or creator.",
            visual: { tone: "brand", kind: "chart", payload: { title: "Impressions × conversions", items: [["W1", "40"], ["W2", "55"], ["W3", "70"], ["W4", "82"], ["W5", "88"], ["W6", "94"]] } },
          },
          {
            eyebrow: "Attribution",
            title: "Give credit where it's actually due",
            body: "Multi-touch attribution across tracked links, first-touch, last-touch, linear and position-based — with model comparison built in.",
            bullets: ["Tracked links per creator, channel and creative", "Model comparison side-by-side", "Reconciles with measured spend"],
            visual: { tone: "warm", kind: "list", payload: { title: "Model comparison — Q4 Beauty", items: [["Last-touch", "$412k"], ["First-touch", "$378k"], ["Linear", "$395k"], ["Position", "$408k"]] } },
          },
          {
            eyebrow: "Creative & channel performance",
            title: "See which cut of which creator, on which channel, wins",
            body: "Break down performance by creative variant, creator and channel to see what to double down on and what to retire.",
            visual: { tone: "lilac", kind: "list", payload: { title: "Top variants", items: [["Reel · A · Alina", "ROAS 5.2×"], ["Short · B · Kai", "ROAS 4.8×"], ["Podcast · Show A", "ROAS 4.1×"], ["Newsletter · Bright", "ROAS 3.9×"]] } },
          },
          {
            eyebrow: "Reports & shared reports",
            title: "Package the numbers. Share them safely.",
            body: "Build reports, snapshot them and share via tokenised public URLs — with revoke and expiry so the wrong link can't leak forever.",
            visual: { tone: "sky", kind: "list", payload: { title: "Sharing controls", items: [["Tokenised URL", "One-click"], ["Expiry", "7 / 30 / 90 days"], ["Revoke", "Anytime"], ["Public-safe fields only", "Enforced"]] } },
          },
        ]}
      />
      </SectionBand>
      <ImageShowcase
        image="/images/showcase/photo-1551288049-bebda4e38f71.jpg"
        alt="Analytics dashboard on a laptop screen"
        eyebrow="Signal, not noise"
        title="Numbers you can actually act on"
        body="Attribution, reach, ROAS and creative performance stitched into one story — reconciled against measured spend, never inflated estimates."
        align="left"
        height="md"
        badge={{ value: "0", label: "Inflated numbers" }}
      />
      <SectionBand tone="mint">
      <FeatureGrid
        eyebrow="Metrics covered"
        title="Every number you actually need"
        items={[
          { icon: "chart", title: "Clicks & conversions", body: "First-party tracked links per creator and creative." },
          { icon: "target", title: "Attribution", body: "Multi-model comparison — first, last, linear, position." },
          { icon: "trending", title: "ROI · ROAS", body: "Real returns tied back to measured spend." },
          { icon: "wallet", title: "CPC · CPA", body: "Cost benchmarks per channel, creator and creative." },
          { icon: "layers", title: "Channel performance", body: "Compare channels apples-to-apples." },
          { icon: "star", title: "Creative performance", body: "See which cut wins — across creators and formats." },
        ]}
      />
      </SectionBand>
      <CTASection title="See what your campaigns really deliver" primary={{ label: "Explore Analytics", href: "/register" }} />
    </PageShell>
  );
}
