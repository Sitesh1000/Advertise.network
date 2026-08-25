import Link from "next/link";
import clsx from "clsx";
import { Icon } from "@/components/ui/Icon";

type IconName = React.ComponentProps<typeof Icon>["name"];
type Side = "left" | "center" | "right";
type Height = "sm" | "md" | "lg";

const mediaHeightMap: Record<Height, string> = {
  sm: "min-h-[260px] md:min-h-[320px]",
  md: "min-h-[320px] md:min-h-[400px]",
  lg: "min-h-[380px] md:min-h-[460px]",
};

export function ImageShowcase({
  image,
  alt = "",
  eyebrow,
  title,
  body,
  cta,
  align = "left",
  height = "md",
  badge,
  className,
}: {
  image: string;
  alt?: string;
  eyebrow?: string;
  title: string;
  body?: string;
  cta?: { label: string; href: string; icon?: IconName };
  align?: Side;
  height?: Height;
  badge?: { value: string; label: string };
  className?: string;
}) {
  const imageOnLeft = align !== "right";

  return (
    <section className={clsx("bg-white", className)}>
      <div className="container-page py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
          <div
            className={clsx(
              "lg:col-span-7 relative overflow-hidden rounded-3xl border border-line bg-surface-soft shadow-card",
              mediaHeightMap[height],
              imageOnLeft ? "lg:order-1" : "lg:order-2",
            )}
          >
            <img
              src={image}
              alt={alt}
              className="absolute inset-0 h-full w-full object-cover"
              loading="eager"
            />
            <div
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/40 to-transparent"
            />
            {badge && (
              <div className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full bg-white/95 backdrop-blur px-3 py-1.5 text-xs font-semibold text-ink shadow-card">
                <span className="text-brand text-sm leading-none">{badge.value}</span>
                <span className="text-muted uppercase tracking-widest text-[10px]">
                  {badge.label}
                </span>
              </div>
            )}
          </div>

          <div
            className={clsx(
              "lg:col-span-5 flex flex-col justify-center",
              imageOnLeft ? "lg:order-2 lg:pl-2" : "lg:order-1 lg:pr-2",
            )}
          >
            {eyebrow && (
              <div className="text-[11px] uppercase tracking-widest font-semibold text-brand-700">
                {eyebrow}
              </div>
            )}
            <h2 className="mt-3 text-3xl md:text-4xl font-semibold text-ink tracking-tight leading-tight text-balance">
              {title}
            </h2>
            {body && (
              <p className="mt-4 text-ink/70 leading-relaxed max-w-lg">{body}</p>
            )}
            {cta && (
              <Link
                href={cta.href}
                className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand"
              >
                {cta.label}
                <Icon name={cta.icon ?? "arrow-right"} className="h-4 w-4" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
