import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealItem, RevealStagger } from "@/components/ui/Reveal";

const pillars = [
  {
    icon: "shield",
    title: "Structured contracts",
    body: "Templates, e-signature and PDF export — every deal starts on paper both sides agreed to.",
  },
  {
    icon: "check-badge",
    title: "Approval-first delivery",
    body: "Universal review flow with capped revision rounds and dispute-safe status preservation.",
  },
  {
    icon: "wallet",
    title: "Escrow-style billing",
    body: "Wallet, invoices, payments and payouts move through the same ledger and reconcile automatically.",
  },
  {
    icon: "chart",
    title: "Measured, not estimated",
    body: "We distinguish allocation and estimated spend from measured spend — no inflated numbers.",
  },
];

export function Trust() {
  return (
    <section className="bg-surface-mint">
      <div className="container-page py-12 md:py-16">
        <SectionHeading
          title="A structured workflow from brief to payment."
          description="Contracts, approvals, revisions, disputes, billing and payouts are built into the platform — not bolted on with spreadsheets."
          oneLine
        />

        <RevealStagger className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4" gap={0.06}>
          {pillars.map((p) => (
            <RevealItem key={p.title}>
              <div className="rounded-2xl border border-line bg-white p-6 h-full">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                  <Icon name={p.icon as never} className="h-5 w-5" />
                </span>
                <h3 className="mt-6 text-base font-semibold text-ink">{p.title}</h3>
                <p className="mt-2 text-sm text-ink/70 leading-relaxed">{p.body}</p>
              </div>
            </RevealItem>
          ))}
        </RevealStagger>

        <Reveal className="mt-12 flex justify-center">
          <Link
            href="/platform/how-it-works"
            className="inline-flex items-center gap-2 text-sm font-semibold text-ink group"
          >
            See the full platform workflow
            <Icon
              name="arrow-right"
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
