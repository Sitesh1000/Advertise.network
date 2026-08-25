import { PageShell } from "@/components/site/PageShell";
import { PageHero } from "@/components/sections/PageHero";
import { FeatureSplit } from "@/components/sections/FeatureSplit";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { CTASection } from "@/components/sections/CTASection";
import { SectionBand } from "@/components/ui/SectionBand";
import { ImageShowcase } from "@/components/sections/ImageShowcase";

export const metadata = { title: "Opportunities · Advertise.Network" };

export default function OpportunitiesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Opportunities"
        title="Turn availability"
        titleAccent="into business"
        description="Sellers publish availability windows. Advertisers express interest. What was empty calendar space becomes bookings."
        primaryCta={{ label: "Explore Opportunities", href: "/register" }}
        secondaryCta={{ label: "See How It Works", href: "/platform/how-it-works" }}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Platform", href: "/platform" }, { label: "Opportunities" }]}
        tone="sky"
      />
      <SectionBand tone="white">
      <FeatureSplit
        blocks={[
          {
            eyebrow: "Discover",
            title: "Find open availability that fits your brief",
            body: "Browse published slots across creators, publishers and vendors with your usual audience and channel filters.",
            visual: { tone: "brand", kind: "tags", payload: { title: "Discover filters", items: ["Next 30 days", "Beauty", "Video", "US audience", "Under $2k", "Verified only"] } },
          },
          {
            eyebrow: "Pipeline",
            title: "Track every conversation to booked",
            body: "Opportunity pipeline shows saved, interested, negotiating and booked — with one-click actions to move deals forward.",
            visual: { tone: "mint", kind: "kanban", payload: { items: [["Saved", "5"], ["Interested", "3"], ["Booked", "2"]] } },
          },
          {
            eyebrow: "Seasonal",
            title: "Never miss holiday & tent-pole moments",
            body: "Seasonal opportunities surface the windows that repeat every year — Diwali, Black Friday, Back-to-School, Summer.",
            bullets: ["Curated seasonal calendar", "Alerts N days ahead of a window", "Templates for seasonal briefs"],
            visual: { tone: "warm", kind: "list", payload: { title: "Q4 seasonal moments", items: [["Diwali", "Oct — 2 weeks"], ["Black Friday", "Nov — 1 week"], ["Holidays", "Dec — 3 weeks"], ["New Year", "Jan — 1 week"]] } },
          },
          {
            eyebrow: "My Bookings",
            title: "See what's confirmed, in-flight and delivered",
            body: "Every accepted expression of interest becomes a booking in your workflow — with the same delivery/approval flow as every other deal.",
            visual: { tone: "lilac", kind: "list", payload: { title: "Upcoming bookings", items: [["Alina Ross · Reel", "Oct 12"], ["Podcast slot · Show A", "Oct 18"], ["Publisher · Newsletter", "Oct 22"]] } },
          },
        ]}
      />
      </SectionBand>
      <ImageShowcase
        image="/images/showcase/photo-1506784926709-22f1ec395907.jpg"
        alt="A calendar and notebook laid out for planning"
        eyebrow="Fill the calendar"
        title="Availability becomes revenue"
        body="Sellers publish open windows. Buyers express interest. Seasonal tent-poles surface automatically — nothing left on the table."
        align="right"
        height="md"
      />
      <SectionBand tone="soft" decorate>
      <FeatureGrid
        eyebrow="Everything under opportunities"
        title="How the module works"
        items={[
          { icon: "compass", title: "Discover", body: "Browse open availability by channel, audience and window." },
          { icon: "trending", title: "Pipeline", body: "Saved → interested → negotiating → booked." },
          { icon: "clock", title: "Seasonal", body: "Tent-pole moments and holiday calendars." },
          { icon: "check-badge", title: "My Bookings", body: "All confirmed availability in one view." },
          { icon: "bolt", title: "Saved searches", body: "Alerts the moment a match appears." },
          { icon: "handshake", title: "Expression of Interest", body: "Structured, contract-ready inbound." },
        ]}
      />
      </SectionBand>
      <CTASection title="Ready to fill your pipeline?" primary={{ label: "Explore Opportunities", href: "/register" }} />
    </PageShell>
  );
}
