import clsx from "clsx";

export function StatsBand({
  stats,
  eyebrow,
  title,
}: {
  stats: { value: string; label: string }[];
  eyebrow?: string;
  title?: string;
}) {
  const cols = stats.length === 3 ? "md:grid-cols-3" : stats.length === 2 ? "md:grid-cols-2" : "md:grid-cols-4";
  return (
    <section className="relative container-page py-16 md:py-20">
      <div className="mx-auto max-w-3xl text-center">
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        {title && (
          <h2 className="mt-3 text-display-md font-semibold text-ink tracking-tight text-balance">
            {title}
          </h2>
        )}
      </div>

      <div className={clsx("mt-12 grid grid-cols-2 gap-4", cols)}>
        {stats.map((s, i) => (
          <div
            key={s.label}
            className="group relative text-center rounded-2xl border border-line bg-white p-6 md:p-8 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-card-lg"
          >
            <div
              aria-hidden
              className={clsx(
                "absolute inset-x-6 top-0 h-0.5 rounded-full",
                i % 3 === 0 && "bg-gradient-to-r from-brand via-accent to-brand-300",
                i % 3 === 1 && "bg-gradient-to-r from-brand-300 via-brand to-accent",
                i % 3 === 2 && "bg-gradient-to-r from-accent via-brand-300 to-brand"
              )}
            />
            <div className="text-4xl md:text-5xl font-semibold tracking-tight text-ink bg-gradient-to-b from-ink to-ink/70 bg-clip-text text-transparent">
              {s.value}
            </div>
            <div className="mt-3 text-[11px] uppercase tracking-[0.14em] text-muted font-semibold">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
