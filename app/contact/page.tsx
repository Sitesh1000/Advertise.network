import { PageShell } from "@/components/site/PageShell";
import { PageHero } from "@/components/sections/PageHero";
import { SectionBand } from "@/components/ui/SectionBand";
import { Icon } from "@/components/ui/Icon";

export const metadata = { title: "Contact · Advertise.Network" };

const channels = [
  { icon: "mail" as const, title: "Email", body: "hello@advertise.network", tone: "bg-brand-50 text-brand-700 ring-brand/20" },
  { icon: "phone" as const, title: "Sales", body: "sales@advertise.network", tone: "bg-surface-mint text-emerald-700 ring-emerald-500/20" },
  { icon: "help" as const, title: "Support", body: "support@advertise.network", tone: "bg-surface-sky text-sky-700 ring-sky-500/20" },
  { icon: "news" as const, title: "Press", body: "press@advertise.network", tone: "bg-surface-lilac text-indigo-700 ring-indigo-500/20" },
];

export default function ContactPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Contact"
        title="Talk to us —"
        titleAccent="we'd love to help"
        description="Sales, partnerships, press or product feedback: pick the right lane and we'll route you quickly."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        tone="brand"
      />

      <SectionBand tone="white">
        <div className="container-page py-16 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <div className="eyebrow">Choose your lane</div>
            <h2 className="mt-3 text-display-md font-semibold text-ink tracking-tight text-balance">
              Four ways to reach the right team
            </h2>
          </div>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {channels.map((c) => (
              <a
                key={c.title}
                href={`mailto:${c.body}`}
                className="group rounded-2xl border border-line bg-white p-6 text-center shadow-card transition-all hover:-translate-y-0.5 hover:shadow-card-lg"
              >
                <div className={`mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl ring-1 ${c.tone}`}>
                  <Icon name={c.icon} className="h-5 w-5" />
                </div>
                <div className="mt-4 text-sm font-semibold text-ink">{c.title}</div>
                <div className="mt-1 text-sm text-ink/70 break-all">{c.body}</div>
                <div className="mt-4 inline-flex items-center gap-1 text-xs text-brand-700 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                  Compose
                  <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </SectionBand>

      <SectionBand tone="soft" decorate>
        <div className="container-page py-16 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <div className="eyebrow">Send us a message</div>
            <h2 className="mt-3 text-display-md font-semibold text-ink tracking-tight text-balance">
              Tell us what you're working on
            </h2>
            <p className="mt-4 text-lg text-ink/70 leading-relaxed">
              We typically reply within one business day.
            </p>
          </div>

          <form className="mx-auto mt-12 max-w-3xl rounded-3xl border border-line bg-white p-6 md:p-10 shadow-card space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field label="Full name" placeholder="Jane Doe" />
              <Field label="Work email" placeholder="jane@company.com" type="email" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field label="Company" placeholder="Acme Brands" />
              <Field label="Role" placeholder="Head of Growth" />
            </div>
            <Select
              label="What can we help with?"
              options={["Sales & pricing", "Partnerships", "Press", "Product feedback", "Support"]}
            />
            <Field label="Message" placeholder="Tell us a bit more…" textarea />
            <div className="flex justify-center pt-2">
              <button type="submit" className="btn-brand">
                Send message
                <Icon name="arrow-right" className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      </SectionBand>
    </PageShell>
  );
}

function Field({
  label,
  placeholder,
  type = "text",
  textarea = false,
}: {
  label: string;
  placeholder: string;
  type?: string;
  textarea?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-widest font-semibold text-muted">
        {label}
      </span>
      {textarea ? (
        <textarea
          rows={5}
          placeholder={placeholder}
          className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm placeholder:text-ink/40 focus:outline-none focus:border-brand focus:shadow-focus-brand"
        />
      ) : (
        <input
          type={type}
          placeholder={placeholder}
          className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm placeholder:text-ink/40 focus:outline-none focus:border-brand focus:shadow-focus-brand"
        />
      )}
    </label>
  );
}

function Select({ label, options }: { label: string; options: string[] }) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-widest font-semibold text-muted">
        {label}
      </span>
      <select className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm focus:outline-none focus:border-brand focus:shadow-focus-brand">
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}
