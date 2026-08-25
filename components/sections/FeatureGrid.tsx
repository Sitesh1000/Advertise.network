import { Icon } from "@/components/ui/Icon";

export type FeatureItem = {
  icon: string;
  title: string;
  body: string;
};

export function FeatureGrid({
  eyebrow,
  title,
  description,
  items,
  columns = 3,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  items: FeatureItem[];
  columns?: 2 | 3 | 4;
}) {
  const colClass =
    columns === 2
      ? "md:grid-cols-2"
      : columns === 4
      ? "md:grid-cols-2 lg:grid-cols-4"
      : "md:grid-cols-2 lg:grid-cols-3";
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
      <div className={`mt-12 grid grid-cols-1 ${colClass} gap-5`}>
        {items.map((it) => (
          <article
            key={it.title}
            className="group card card-hover p-6 text-center"
          >
            <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand ring-1 ring-brand/20 transition-transform group-hover:scale-110">
              <Icon name={it.icon as never} className="h-5 w-5" />
            </span>
            <h3 className="mt-4 text-base font-semibold text-ink tracking-tight">
              {it.title}
            </h3>
            <p className="mt-2 text-sm text-ink/70 leading-relaxed">
              {it.body}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
