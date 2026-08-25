import Link from "next/link";
import { PageShell } from "@/components/site/PageShell";
import { PageHero } from "@/components/sections/PageHero";
import { Filters } from "@/components/marketplace/Filters";
import { CTASection } from "@/components/sections/CTASection";
import { SectionBand } from "@/components/ui/SectionBand";
import { ImageShowcase } from "@/components/sections/ImageShowcase";
import { Icon } from "@/components/ui/Icon";

export const metadata = { title: "Vendor Directory · Advertise.Network" };

const VENDORS = [
  { handle: "studio-owl", name: "Studio Owl", service: "Video production", location: "Brooklyn, US", rating: "4.9", reviews: 82, price: "From $2,400" },
  { handle: "kite-media", name: "Kite Media", service: "Podcast production", location: "Chicago, US", rating: "4.8", reviews: 64, price: "From $1,200" },
  { handle: "hearth-co", name: "Hearth & Co.", service: "Food photography", location: "Melbourne, AU", rating: "4.9", reviews: 41, price: "From $900" },
  { handle: "blueprint", name: "Blueprint", service: "Motion graphics", location: "London, UK", rating: "4.7", reviews: 128, price: "From $1,800" },
  { handle: "vermilion", name: "Vermilion", service: "Editorial photo", location: "Paris, FR", rating: "5.0", reviews: 22, price: "From $3,200" },
  { handle: "halogen", name: "Halogen", service: "Post-production", location: "Toronto, CA", rating: "4.8", reviews: 96, price: "From $1,600" },
  { handle: "rove", name: "Rove", service: "Location scouting", location: "Cape Town, ZA", rating: "4.6", reviews: 33, price: "From $700" },
  { handle: "north-star", name: "North Star", service: "Full-service agency", location: "Bengaluru, IN", rating: "4.9", reviews: 154, price: "From $4,800" },
];

export default function VendorDirectoryPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Vendor directory"
        title="Production partners for"
        titleAccent="every deliverable"
        description="Vetted studios and production teams across photo, video, motion, podcast and post — with structured contracts and one-ledger billing."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Marketplace" }, { label: "Vendors" }]}
        tone="warm"
        searchPlaceholder="Search by service, studio or location"
        quickTags={["Video", "Photo", "Podcast", "Motion", "Post"]}
      />

      <SectionBand tone="soft" decorate>
      <section className="container-page py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-3">
            <Filters
              groups={[
                { label: "Service", options: ["Video", "Photo", "Podcast", "Motion", "Post", "3D", "Scouting"] },
                { label: "Location", options: ["Americas", "EMEA", "APAC"] },
                { label: "Budget", options: ["<$1k", "$1-5k", "$5-20k", "$20k+"] },
                { label: "Signals", options: ["Verified", "Top-rated", "Fast turnaround"] },
              ]}
            />
          </div>
          <div className="lg:col-span-9">
            <div className="flex items-center justify-between mb-5">
              <div className="text-sm text-ink/70">
                <span className="font-semibold text-ink">642</span> vendors match your filters
              </div>
              <button className="text-sm text-ink/70 hover:text-ink inline-flex items-center gap-1.5">
                Sort: Top-rated <Icon name="chevron-down" className="h-4 w-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {VENDORS.map((v) => (
                <Link
                  key={v.handle}
                  href={`/vendor/${v.handle}`}
                  className="card card-hover overflow-hidden block"
                >
                  <div className="aspect-[5/3] bg-surface-warm relative">
                    <div className="absolute inset-0 bg-brand-gradient opacity-30" />
                    <div className="absolute top-3 right-3 chip !bg-white/85 backdrop-blur">
                      <Icon name="star" className="h-3.5 w-3.5 text-accent" />
                      {v.rating}
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-base font-semibold text-ink">{v.name}</h3>
                      <span className="text-xs text-ink/60">{v.reviews} reviews</span>
                    </div>
                    <div className="mt-1 text-sm text-ink/70">{v.service}</div>
                    <div className="mt-3 flex items-center justify-between text-xs">
                      <span className="text-muted inline-flex items-center gap-1">
                        <Icon name="map-pin" className="h-3.5 w-3.5" />
                        {v.location}
                      </span>
                      <span className="font-semibold text-ink">{v.price}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
      </SectionBand>
      <ImageShowcase
        image="/images/showcase/photo-1524824267900-2fa9cbf7a506.jpg"
        alt="A production crew on a film set"
        eyebrow="Production, sorted"
        title="Studios ready for your next brief"
        body="Vetted studios and freelance crews across photo, video, motion and post — with structured SOWs and one-ledger billing."
        align="left"
        height="md"
      />
      <CTASection title="Find your next production partner" primary={{ label: "Get Started", href: "/register" }} />
    </PageShell>
  );
}
