import { PageShell } from "@/components/site/PageShell";
import { PageHero } from "@/components/sections/PageHero";
import { StatsBand } from "@/components/sections/StatsBand";
import { CTASection } from "@/components/sections/CTASection";
import { SectionBand } from "@/components/ui/SectionBand";
import { ImageShowcase } from "@/components/sections/ImageShowcase";
import { Icon } from "@/components/ui/Icon";

export const metadata = { title: "About · Advertise.Network" };

const principles = [
  {
    icon: "sparkles" as const,
    title: "One workflow",
    body: "Universal delivery from brief to payment across every trading route.",
    tone: "from-brand/15 to-brand/0",
  },
  {
    icon: "file" as const,
    title: "Contract-first",
    body: "Every deal starts on paper both sides agreed to before work begins.",
    tone: "from-accent/15 to-accent/0",
  },
  {
    icon: "chart" as const,
    title: "Measured, not estimated",
    body: "Reported spend is real spend, not allocation guess-work.",
    tone: "from-emerald-400/15 to-emerald-400/0",
  },
  {
    icon: "shield" as const,
    title: "Privacy-safe defaults",
    body: "Public profiles expose only what should be public. Never more.",
    tone: "from-indigo-400/15 to-indigo-400/0",
  },
];

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="About"
        title="Built for a modern advertising world —"
        titleAccent="every side of it"
        description="Advertise.Network is the marketplace and platform where advertisers, agencies, creators, publishers and vendors run modern campaigns together."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        tone="warm"
      />

      <SectionBand tone="white">
        <div className="container-page py-16 md:py-20 text-center">
          <div className="mx-auto max-w-3xl">
            <div className="eyebrow">Why we exist</div>
            <h2 className="mt-3 text-display-md font-semibold text-ink tracking-tight text-balance">
              Modern advertising runs on many sides.{" "}
              <span className="font-display italic font-normal text-brand-700">
                The tools should too.
              </span>
            </h2>
            <p className="mt-5 text-lg text-ink/70 leading-relaxed">
              Teams end up with shared inboxes, spreadsheets and screenshotted reports.
              Advertise.Network is one place where everyone works — one workspace with
              role-aware modes, one universal workflow from brief to payment and one
              reconciling ledger for every dollar that moves.
            </p>
          </div>
        </div>
      </SectionBand>

      <SectionBand tone="soft" decorate>
        <div className="container-page py-16 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <div className="eyebrow">Our principles</div>
            <h2 className="mt-3 text-display-md font-semibold text-ink tracking-tight text-balance">
              Four ideas we won't compromise on
            </h2>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {principles.map((p) => (
              <div
                key={p.title}
                className={`group relative rounded-2xl border border-line bg-white p-6 text-center shadow-card transition-all hover:-translate-y-0.5 hover:shadow-card-lg overflow-hidden`}
              >
                <div
                  aria-hidden
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-b ${p.tone} opacity-0 group-hover:opacity-100 transition-opacity`}
                />
                <div className="relative">
                  <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand ring-1 ring-brand/20">
                    <Icon name={p.icon} className="h-6 w-6" />
                  </div>
                  <div className="mt-5 text-base font-semibold text-ink">{p.title}</div>
                  <p className="mt-2 text-sm text-ink/70 leading-relaxed">{p.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionBand>

      <ImageShowcase
        image="/images/showcase/photo-1600880292089-90a7e086ee0c.jpg"
        alt="A team collaborating at a shared workspace"
        eyebrow="Our story"
        title="Built with the people who trade advertising every day"
        body="We shipped Advertise.Network with advertisers, agencies and creators in the room — every workflow was road-tested against real deals before it went live."
        align="center"
        height="lg"
      />

      <SectionBand tone="white">
        <StatsBand
          eyebrow="By the numbers"
          title="The shape of the platform"
          stats={[
            { value: "5", label: "Activity modes" },
            { value: "7", label: "Deal flows" },
            { value: "3×", label: "Revision cap" },
            { value: "1", label: "Reconciling ledger" },
          ]}
        />
      </SectionBand>

      <SectionBand tone="warm">
        <div className="container-page py-16 md:py-20 text-center">
          <div className="mx-auto max-w-3xl">
            <div className="eyebrow">Team & values</div>
            <h2 className="mt-3 text-display-md font-semibold text-ink tracking-tight text-balance">
              A cross-functional team from{" "}
              <span className="font-display italic font-normal text-brand-700">
                advertising, product & finance
              </span>
            </h2>
            <p className="mt-5 text-lg text-ink/70 leading-relaxed">
              We come from media agencies, creator networks, publisher ad-ops and
              marketplace fintech — because that's the shape of the problem.
            </p>
          </div>
        </div>
      </SectionBand>

      <CTASection
        title="Want to join us or work with us?"
        primary={{ label: "Get in touch", href: "/contact" }}
      />
    </PageShell>
  );
}
