import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Icon } from "@/components/ui/Icon";
import { FOOTER } from "./nav-config";

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="container-wide py-10 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <div className="lg:col-span-4">
            <Logo invert />
            <p className="mt-4 text-sm text-white/70 leading-relaxed max-w-sm">
              {FOOTER.brand}
            </p>
            <form className="mt-5 max-w-sm">
              <label className="block text-[11px] uppercase tracking-widest text-white/60 mb-2">
                Product updates
              </label>
              <div className="flex items-center rounded-full border border-white/15 bg-white/5 p-1 pl-4 focus-within:border-white/40">
                <input
                  type="email"
                  placeholder="you@company.com"
                  className="flex-1 bg-transparent text-sm placeholder:text-white/40 focus:outline-none py-2"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white text-ink px-4 py-2 text-xs font-semibold hover:bg-brand hover:text-white transition-colors"
                >
                  Subscribe
                  <Icon name="arrow-right" className="h-3.5 w-3.5" />
                </button>
              </div>
            </form>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 lg:justify-items-end lg:text-right">
            {FOOTER.columns.map((col) => (
              <div key={col.title}>
                <div className="text-[11px] uppercase tracking-widest font-semibold text-white/60">
                  {col.title}
                </div>
                <ul className="mt-3 space-y-2">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="text-sm text-white/80 hover:text-white link-underline"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <p className="text-xs text-white/50">
            © {new Date().getFullYear()} Advertise.Network — All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            {FOOTER.legal.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                className="text-xs text-white/60 hover:text-white"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
