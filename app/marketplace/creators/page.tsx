import { PageShell } from "@/components/site/PageShell";
import { PageHero } from "@/components/sections/PageHero";
import { Filters } from "@/components/marketplace/Filters";
import { CreatorCard, type CreatorCardData } from "@/components/marketplace/CreatorCard";
import { CTASection } from "@/components/sections/CTASection";
import { SectionBand } from "@/components/ui/SectionBand";
import { ImageShowcase } from "@/components/sections/ImageShowcase";
import { Icon } from "@/components/ui/Icon";

export const metadata = { title: "Creator Directory · Advertise.Network" };

const CREATORS: CreatorCardData[] = [
  { handle: "alina.beauty", name: "Alina Ross", tag: "Beauty · Skincare", location: "Los Angeles, US", followers: "148k", er: "4.8%", fit: 96, verified: true },
  { handle: "kai.lifestyle", name: "Kai Nomura", tag: "Lifestyle · Travel", location: "Tokyo, JP", followers: "92k", er: "5.1%", fit: 89, verified: true },
  { handle: "zoya", name: "Zoya Ibrahim", tag: "Fashion · Editorial", location: "London, UK", followers: "210k", er: "3.9%", fit: 84, verified: true },
  { handle: "marcusbell", name: "Marcus Bell", tag: "Fitness · Wellness", location: "Austin, US", followers: "76k", er: "6.2%", fit: 81 },
  { handle: "priyacooks", name: "Priya Menon", tag: "Food · Home cooking", location: "Mumbai, IN", followers: "312k", er: "5.6%", fit: 78, verified: true },
  { handle: "juno.plays", name: "Juno Park", tag: "Gaming · Streamer", location: "Seoul, KR", followers: "418k", er: "7.2%", fit: 74 },
  { handle: "ellabakes", name: "Ella Bakes", tag: "Food · Baking", location: "Sydney, AU", followers: "58k", er: "8.1%", fit: 72, verified: true },
  { handle: "arnav.builds", name: "Arnav Reddy", tag: "Tech · Reviews", location: "Bengaluru, IN", followers: "128k", er: "4.4%", fit: 69 },
  { handle: "sofia.travels", name: "Sofia Delgado", tag: "Travel · Solo", location: "Mexico City, MX", followers: "94k", er: "6.7%", fit: 66, verified: true },
];

export default function CreatorDirectoryPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Creator directory"
        title="Discover creators for"
        titleAccent="every audience"
        description="Browse verified creators across categories, audiences and channels. Save shortlists and invite them to briefs in one click."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Marketplace" }, { label: "Creators" }]}
        tone="mint"
        searchPlaceholder="Search by name, handle or category"
        quickTags={["Beauty", "Fashion", "Fitness", "Food", "Gaming", "Travel"]}
      />

      <SectionBand tone="soft" decorate>
      <section className="container-page py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-3 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto lg:pr-2">
            <Filters
              groups={[
                { label: "Category", options: ["Beauty", "Fashion", "Fitness", "Food", "Gaming", "Travel", "Tech", "Family"] },
                { label: "Audience", options: ["18-24", "25-34", "35-44", "US", "UK", "IN", "EU"] },
                { label: "Reach", options: ["<50k", "50-150k", "150-500k", "500k+"] },
                { label: "Format", options: ["Reel", "Short", "Podcast", "Newsletter", "Stream"] },
                { label: "Signals", options: ["Verified", "High ER", "Growing", "Brand-safe"] },
              ]}
            />
          </div>
          <div className="lg:col-span-9">
            <div className="flex items-center justify-between mb-5">
              <div className="text-sm text-ink/70">
                <span className="font-semibold text-ink">1,284</span> creators
                match your filters
              </div>
              <button className="text-sm text-ink/70 hover:text-ink inline-flex items-center gap-1.5">
                Sort: Best fit <Icon name="chevron-down" className="h-4 w-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {CREATORS.map((c) => (
                <CreatorCard key={c.handle} c={c} />
              ))}
            </div>
          </div>
        </div>
      </section>
      </SectionBand>
      <ImageShowcase
        image="/images/showcase/photo-1516035069371-29a1b244cc32.jpg"
        alt="A creator recording content in a bright home studio"
        eyebrow="Talent, verified"
        title="Every creator profile you can trust"
        body="Verified identities, real audience data and past-brand receipts — so your shortlist is grounded before you ever send a brief."
        align="right"
        height="md"
      />
      <CTASection title="Ready to shortlist?" primary={{ label: "Get Started", href: "/register" }} />
    </PageShell>
  );
}
