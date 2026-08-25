import clsx from "clsx";

type Tone = "white" | "soft" | "warm" | "mint" | "sky" | "lilac" | "blush" | "indigo" | "ink";

const toneMap: Record<Tone, string> = {
  white: "bg-white text-ink",
  soft: "bg-surface-soft text-ink",
  warm: "bg-surface-warm text-ink",
  mint: "bg-surface-mint text-ink",
  sky: "bg-surface-sky text-ink",
  lilac: "bg-surface-lilac text-ink",
  blush: "bg-surface-blush text-ink",
  indigo: "bg-surface-indigo text-ink",
  ink: "bg-ink text-white",
};

export function SectionBand({
  tone = "white",
  className,
  decorate = false,
  children,
}: {
  tone?: Tone;
  className?: string;
  decorate?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section className={clsx("relative", toneMap[tone], className)}>
      {decorate && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div
            className={clsx(
              "absolute -top-24 -left-24 h-72 w-72 rounded-full blur-3xl",
              tone === "ink" ? "bg-brand/20" : "bg-brand/10"
            )}
          />
          <div
            className={clsx(
              "absolute -bottom-24 -right-24 h-80 w-80 rounded-full blur-3xl",
              tone === "ink" ? "bg-accent/20" : "bg-accent/10"
            )}
          />
        </div>
      )}
      <div className="relative">{children}</div>
    </section>
  );
}
