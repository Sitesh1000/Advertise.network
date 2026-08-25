import { PageShell } from "@/components/site/PageShell";
import { PageHero } from "@/components/sections/PageHero";
import { FeatureSplit } from "@/components/sections/FeatureSplit";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { CTASection } from "@/components/sections/CTASection";
import { SectionBand } from "@/components/ui/SectionBand";
import { ImageShowcase } from "@/components/sections/ImageShowcase";

export const metadata = { title: "Marketplace · Advertise.Network" };

export default function MarketplacePage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Marketplace"
        title="Discover advertising inventory"
        titleAccent="ready to buy"
        description="Listings, packages, creator and publisher inventory and vendor services — in one browsable, biddable marketplace with structured contracts."
        primaryCta={{ label: "Explore Marketplace", href: "/marketplace/creators" }}
        secondaryCta={{ label: "See How It Works", href: "/platform/how-it-works" }}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Platform", href: "/platform" }, { label: "Marketplace" }]}
        tone="lilac"
      />
      <SectionBand tone="white">
      <FeatureSplit
        blocks={[
          {
            eyebrow: "Listings",
            title: "Every unit of ad inventory in one place",
            body: "Publishers list inventory. Creators list availability. Vendors list services. Buyers browse, filter and bid.",
            visual: { tone: "brand", kind: "tags", payload: { title: "Listing types", items: ["Instagram Reel", "YouTube Short", "Podcast pre-roll", "Newsletter feature", "Website MPU", "OOH", "Streaming preroll"] } },
          },
          {
            eyebrow: "Packages",
            title: "Curated bundles for repeatable buys",
            body: "Bundle inventory or services into packages with fixed scope and price. Purchases spawn separate component deals with their own delivery and approval.",
            bullets: ["Fixed-scope bundles", "Component deals unpacked automatically", "Separate delivery/approval per component"],
            visual: { tone: "warm", kind: "list", payload: { title: "Beauty Launch Bundle", items: [["3× Reels", "$4.2k"], ["1× Podcast", "$2.1k"], ["1× Newsletter", "$1.4k"], ["Total", "$7.7k"]] } },
          },
          {
            eyebrow: "Bids & deals",
            title: "Structured negotiation, structured contracts",
            body: "Every bid becomes a deal with terms, contract and delivery timeline. No back-and-forth email — one thread, one status.",
            visual: { tone: "mint", kind: "list", payload: { title: "Deal states", items: [["Bid submitted", "Waiting on seller"], ["Accepted", "Contract sent"], ["Signed", "Work in progress"], ["Complete", "Paid & measured"]] } },
          },
        ]}
      />
      </SectionBand>
      <ImageShowcase
        image="/images/showcase/photo-1441986300917-64674bd600d8.jpg"
        alt="A curated storefront display"
        eyebrow="Browse, bid, buy"
        title="Inventory packaged and biddable"
        body="Listings from creators, publishers and vendors — with structured contracts backing every bid so negotiation ends in a deal, not a thread."
        align="left"
        height="md"
      />
      <SectionBand tone="soft" decorate>
      <FeatureGrid
        eyebrow="All inventory types"
        title="What lives in the marketplace"
        items={[
          { icon: "layers", title: "Listings", body: "Individual inventory or service units, browsable and biddable." },
          { icon: "handshake", title: "Packages", body: "Curated bundles that spawn component deals on purchase." },
          { icon: "star", title: "Creator inventory", body: "Reels, shorts, stories, longform and rate-carded formats." },
          { icon: "video", title: "Publisher inventory", body: "Podcast slots, newsletter features, streaming and OOH." },
          { icon: "camera", title: "Vendor services", body: "Photography, video, editing, motion and production." },
          { icon: "target", title: "Bids", body: "Structured, contract-backed offers between parties." },
        ]}
      />
      </SectionBand>
      <CTASection title="Ready to bid your first campaign?" primary={{ label: "Explore Marketplace", href: "/marketplace/creators" }} />
    </PageShell>
  );
}
