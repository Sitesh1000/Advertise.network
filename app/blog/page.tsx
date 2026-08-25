import Link from "next/link";
import { PageShell } from "@/components/site/PageShell";
import { PageHero } from "@/components/sections/PageHero";
import { Icon } from "@/components/ui/Icon";
import { CTASection } from "@/components/sections/CTASection";
import { SectionBand } from "@/components/ui/SectionBand";

export const metadata = { title: "Blog · Advertise.Network" };

const categories = [
  { label: "All", active: true },
  { label: "Product" },
  { label: "Playbooks" },
  { label: "Creators" },
  { label: "Advertisers" },
  { label: "Engineering" },
];

const featured = {
  tag: "Product",
  title: "One workflow, every trading route — a look inside the platform",
  excerpt:
    "How campaigns, marketplace listings and open opportunities all move through the same discovery, delivery and payment flow.",
  author: "Riya Malhotra",
  date: "Aug 21, 2026",
  read: "9 min",
  tone: "bg-brand-gradient",
};

const posts = [
  {
    tag: "Playbooks",
    title: "Writing briefs creators actually apply to",
    excerpt:
      "Five patterns from the best-performing briefs on the platform — clarity, scope, deliverables and rights.",
    author: "Daniel West",
    date: "Aug 18, 2026",
    read: "6 min",
    tone: "bg-surface-warm",
  },
  {
    tag: "Creators",
    title: "Setting a payout schedule that keeps talent happy",
    excerpt:
      "Bi-weekly vs monthly, holdback windows and how to structure milestone releases with fewer disputes.",
    author: "Alina Rossi",
    date: "Aug 14, 2026",
    read: "4 min",
    tone: "bg-surface-mint",
  },
  {
    tag: "Advertisers",
    title: "Audience-first discovery: a step-by-step template",
    excerpt:
      "Move away from follower counts. Here's the shortlist process that top agencies run every campaign.",
    author: "Priya Sen",
    date: "Aug 09, 2026",
    read: "8 min",
    tone: "bg-surface-sky",
  },
  {
    tag: "Product",
    title: "What's new: contracts v2 and the redesigned wallet",
    excerpt:
      "Faster e-sign, multi-party approvals, and a wallet that finally reflects estimated vs measured spend.",
    author: "Nikhil Kapoor",
    date: "Aug 05, 2026",
    read: "5 min",
    tone: "bg-surface-indigo",
  },
  {
    tag: "Engineering",
    title: "Building an approval-first delivery flow",
    excerpt:
      "Capped revision rounds, dispute-safe status preservation and the schema behind our review pipeline.",
    author: "Marcus Odell",
    date: "Aug 01, 2026",
    read: "10 min",
    tone: "bg-surface-lilac",
  },
  {
    tag: "Playbooks",
    title: "Attribution models: which to trust when",
    excerpt:
      "Last-touch, incrementality, MMM — a practical guide to picking the right lens for the campaign in front of you.",
    author: "Sara Lin",
    date: "Jul 27, 2026",
    read: "9 min",
    tone: "bg-surface-blush",
  },
];

export default function BlogPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Blog"
        title="Stories, updates &"
        titleAccent="ideas"
        description="Product news, playbooks and lessons from the teams running campaigns on Advertise.Network."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
        tone="lilac"
        searchPlaceholder="Search posts, authors and tags…"
        quickTags={["Product", "Playbooks", "Creators", "Advertisers", "Engineering"]}
      />

      <SectionBand tone="white">
        <div className="container-page py-14 md:py-16">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((c) => (
              <button
                key={c.label}
                className={
                  "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors " +
                  (c.active
                    ? "bg-ink text-white border-ink"
                    : "bg-white text-ink/80 border-line hover:bg-line-soft")
                }
              >
                {c.label}
              </button>
            ))}
          </div>

          <Link
            href="#"
            className="mt-8 group grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-hidden rounded-3xl border border-line bg-white shadow-card hover:shadow-card-lg transition-all"
          >
            <div className={`aspect-[16/10] lg:aspect-auto ${featured.tone} opacity-90`} />
            <div className="p-8 md:p-10 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center gap-3">
                  <span className="chip">{featured.tag}</span>
                  <span className="text-xs text-muted">Featured</span>
                </div>
                <h2 className="mt-4 text-2xl md:text-3xl font-semibold text-ink tracking-tight text-balance">
                  {featured.title}
                </h2>
                <p className="mt-3 text-sm md:text-base text-ink/70 leading-relaxed">
                  {featured.excerpt}
                </p>
              </div>
              <div className="flex items-center justify-between text-xs text-muted">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-50 text-brand-700 font-semibold">
                    {featured.author.charAt(0)}
                  </span>
                  <span>{featured.author}</span>
                  <span>·</span>
                  <span>{featured.date}</span>
                </div>
                <span className="inline-flex items-center gap-1.5">
                  <Icon name="clock" className="h-3.5 w-3.5" />
                  {featured.read} read
                </span>
              </div>
            </div>
          </Link>
        </div>
      </SectionBand>

      <SectionBand tone="soft" decorate>
        <div className="container-page py-16 md:py-20">
          <div className="flex items-end justify-between gap-6">
            <div>
              <div className="eyebrow">Latest</div>
              <h2 className="mt-3 text-display-md font-semibold text-ink tracking-tight text-balance">
                Fresh from the team
              </h2>
            </div>
            <Link
              href="#"
              className="hidden md:inline-flex items-center gap-1.5 text-sm font-semibold text-ink group"
            >
              View all posts
              <Icon
                name="arrow-right"
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {posts.map((p) => (
              <Link
                key={p.title}
                href="#"
                className="card card-hover overflow-hidden block"
              >
                <div className={`aspect-[16/10] ${p.tone} opacity-90`} />
                <div className="p-5">
                  <div className="chip">{p.tag}</div>
                  <h3 className="mt-3 text-base font-semibold text-ink tracking-tight text-balance">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink/70 leading-relaxed line-clamp-2">
                    {p.excerpt}
                  </p>
                  <div className="mt-4 flex items-center justify-between text-xs text-muted">
                    <span>{p.author}</span>
                    <span className="inline-flex items-center gap-1.5">
                      <Icon name="clock" className="h-3.5 w-3.5" />
                      {p.read}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <Link href="#" className="btn-secondary text-sm">
              Load more posts
              <Icon name="arrow-right" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </SectionBand>

      <SectionBand tone="white">
        <div className="container-page py-16 md:py-20">
          <div className="rounded-3xl border border-line bg-surface-indigo p-8 md:p-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="eyebrow">Newsletter</div>
              <h3 className="mt-3 text-2xl md:text-3xl font-semibold text-ink tracking-tight text-balance">
                One email a week. Just the good stuff.
              </h3>
              <p className="mt-3 text-sm md:text-base text-ink/70 leading-relaxed">
                Product updates, new playbooks and the occasional deep dive — no fluff, unsubscribe anytime.
              </p>
            </div>
            <form className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                required
                placeholder="you@company.com"
                className="flex-1 rounded-full border border-line bg-white px-5 py-3 text-sm text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand/40"
              />
              <button type="submit" className="btn-brand text-sm">
                Subscribe
                <Icon name="arrow-right" className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </SectionBand>

      <CTASection
        title="Have a story worth sharing?"
        body="We publish operator-written playbooks, case studies and technical deep dives from the network."
        primary={{ label: "Pitch a post", href: "/contact" }}
        secondary={{ label: "See all topics", href: "#" }}
      />
    </PageShell>
  );
}
