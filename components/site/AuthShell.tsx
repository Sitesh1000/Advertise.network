import { ReactNode } from "react";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Icon } from "@/components/ui/Icon";

export function AuthShell({
  eyebrow,
  title,
  subtitle,
  children,
  side = "brand",
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  side?: "brand" | "mint" | "warm" | "sky" | "lilac";
}) {
  const tone = {
    brand: "bg-surface-indigo",
    mint: "bg-surface-mint",
    warm: "bg-surface-warm",
    sky: "bg-surface-sky",
    lilac: "bg-surface-lilac",
  }[side];

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12">
      <aside className={`lg:col-span-5 relative overflow-hidden ${tone} p-10 md:p-14 flex flex-col justify-between`}>
        <div
          aria-hidden
          className="absolute inset-0 bg-grid-lines bg-grid-lg opacity-25 [mask-image:radial-gradient(70%_70%_at_30%_20%,black,transparent)]"
        />
        <div className="relative">
          <Logo />
        </div>
        <div className="relative">
          <div className="text-xs uppercase tracking-widest font-semibold text-brand-700">
            The advertising marketplace
          </div>
          <h2 className="mt-4 text-3xl md:text-4xl font-semibold text-ink tracking-tight leading-tight max-w-md">
            Plan campaigns, discover creators,{" "}
            <span className="font-display italic font-normal text-brand-700">
              measure what matters.
            </span>
          </h2>
          <ul className="mt-8 space-y-3 max-w-sm">
            {[
              "Universal delivery workflow, capped revisions",
              "Contract-first with e-signature and PDF export",
              "One ledger — wallet, invoices, payouts, reconciled",
            ].map((t) => (
              <li key={t} className="flex items-start gap-2 text-sm text-ink/80">
                <Icon name="check" className="h-4 w-4 text-brand mt-0.5" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative text-xs text-ink/60">
          © {new Date().getFullYear()} Advertise.Network
        </div>
      </aside>

      <section className="lg:col-span-7 flex items-center justify-center px-6 md:px-10 py-16">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-8">
            <Logo />
          </div>
          <div className="eyebrow">{eyebrow}</div>
          <h1 className="mt-3 text-3xl font-semibold text-ink tracking-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-3 text-sm text-ink/70 leading-relaxed">
              {subtitle}
            </p>
          )}
          <div className="mt-8">{children}</div>
          <div className="mt-10 text-xs text-muted">
            By continuing you agree to our{" "}
            <Link href="/legal/terms" className="text-ink hover:underline">
              Terms
            </Link>{" "}
            and{" "}
            <Link href="/legal/privacy" className="text-ink hover:underline">
              Privacy Policy
            </Link>
            .
          </div>
        </div>
      </section>
    </div>
  );
}
