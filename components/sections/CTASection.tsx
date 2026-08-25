import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

export function CTASection({
  title = "Ready to build your next campaign?",
  body = "Bring planning, discovery, delivery and measurement into one platform.",
  primary = { label: "Get Started", href: "/register" },
  secondary = { label: "Explore Marketplace", href: "/marketplace/creators" },
}: {
  title?: string;
  body?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="bg-white">
      <div className="container-page pt-12 md:pt-16 pb-12 md:pb-16">
        <div className="relative overflow-hidden rounded-3xl bg-ink text-white p-10 md:p-16 text-center">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-brand-gradient opacity-40 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-32 -left-24 h-72 w-72 rounded-full bg-accent/40 opacity-30 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-grid-lines bg-grid-lg opacity-[0.08] [mask-image:radial-gradient(70%_60%_at_50%_50%,black,transparent)]"
        />
        <div className="relative mx-auto max-w-2xl">
          <h2 className="text-[clamp(1.5rem,3.4vw,2.75rem)] font-semibold tracking-tight whitespace-nowrap">
            {title}
          </h2>
          <p className="mt-4 text-white/70 text-lg leading-relaxed">{body}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href={primary.href}
              className="btn bg-white text-ink px-5 py-3 text-sm hover:bg-brand hover:text-white hover:shadow-pop"
            >
              {primary.label}
              <Icon name="arrow-right" className="h-4 w-4" />
            </Link>
            <Link
              href={secondary.href}
              className="btn text-white border border-white/25 px-5 py-3 text-sm hover:bg-white/10"
            >
              {secondary.label}
            </Link>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
