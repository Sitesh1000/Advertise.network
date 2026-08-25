import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const solutions = [
  { label: "For Advertisers", href: "/solutions/advertisers", tag: "Buyer" },
  { label: "For Agencies", href: "/solutions/agencies", tag: "Buyer" },
  { label: "For Influencers", href: "/solutions/influencers", tag: "Seller" },
  { label: "For Publishers", href: "/solutions/publishers", tag: "Seller" },
  { label: "For Vendors", href: "/solutions/vendors", tag: "Seller" },
];

export function SolutionsSplit() {
  return (
    <section className="bg-ink text-white border-y border-white/5">
      <div className="container-page py-12 md:py-16">
        <SectionHeading
          title="Built for every side of advertising."
          description="Advertisers, agencies, influencers, publishers and vendors get a purpose-built solution page and a tailored workspace when they sign in."
          invert
          oneLine
        />

        <Reveal className="mt-10 rounded-3xl border border-line bg-white overflow-hidden shadow-card">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="relative aspect-[16/10] lg:aspect-auto overflow-hidden">
              <Image
                src="/images/showcase/photo-1521737604893-d14cc237f11d.jpg"
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-ink/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <div className="text-xs uppercase tracking-widest font-semibold opacity-80">
                  One workspace · Five modes
                </div>
                <div className="mt-2 text-2xl font-semibold tracking-tight">
                  Advertiser · Agency · Creator · Publisher · Vendor
                </div>
              </div>
            </div>
            <ul className="divide-y divide-line">
              {solutions.map((s) => (
                <li key={s.label}>
                  <Link
                    href={s.href}
                    className="group flex items-center justify-between gap-6 p-6 lg:p-7 hover:bg-surface-soft transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <span className="chip">{s.tag}</span>
                      <span className="text-lg md:text-xl font-semibold text-ink tracking-tight">
                        {s.label}
                      </span>
                    </div>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-line-soft group-hover:bg-ink group-hover:text-white transition-colors">
                      <Icon name="arrow-up-right" className="h-4 w-4" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
