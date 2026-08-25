import { Icon } from "@/components/ui/Icon";

export function StepsFlow({
  eyebrow,
  title,
  description,
  steps,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  steps: { label: string; body?: string }[];
}) {
  return (
    <section className="container-page py-20 md:py-24">
      <div className="mx-auto max-w-3xl text-center">
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        <h2 className="mt-4 text-display-md font-semibold text-ink tracking-tight text-balance">
          {title}
        </h2>
        {description && (
          <p className="mt-4 text-lg text-ink/70 leading-relaxed">{description}</p>
        )}
      </div>
      <ol className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-3">
        {steps.map((s, i) => (
          <li
            key={s.label}
            className="group relative rounded-2xl border border-line bg-white p-5 shadow-card text-center transition-all hover:-translate-y-0.5 hover:shadow-card-lg"
          >
            <div className="mx-auto inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand/10 text-brand text-xs font-semibold ring-1 ring-brand/20">
              {String(i + 1).padStart(2, "0")}
            </div>
            <div className="mt-4 text-sm font-semibold text-ink">{s.label}</div>
            {s.body && (
              <div className="mt-1.5 text-xs text-ink/60 leading-relaxed">
                {s.body}
              </div>
            )}
            {i < steps.length - 1 && (
              <Icon
                name="arrow-right"
                className="absolute -right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-brand/40 hidden lg:block"
              />
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
