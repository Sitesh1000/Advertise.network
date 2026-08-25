import Link from "next/link";
import clsx from "clsx";
import { Icon } from "@/components/ui/Icon";

export type FeatureSplitBlock = {
  eyebrow: string;
  title: string;
  body: string;
  bullets?: string[];
  cta?: { label: string; href: string };
  visual: {
    tone: "brand" | "warm" | "mint" | "sky" | "lilac" | "blush";
    kind: "stat" | "list" | "tags" | "kanban" | "chart";
    payload?: { title?: string; items?: (string | [string, string])[] };
  };
};

const toneMap = {
  brand: "bg-surface-indigo",
  warm: "bg-surface-warm",
  mint: "bg-surface-mint",
  sky: "bg-surface-sky",
  lilac: "bg-surface-lilac",
  blush: "bg-surface-blush",
} as const;

export function FeatureSplit({
  blocks,
}: {
  blocks: FeatureSplitBlock[];
}) {
  return (
    <section className="container-page py-8 md:py-14">
      <div className="space-y-4">
        {blocks.map((b, i) => (
          <div
            key={b.title}
            className={clsx(
              "grid grid-cols-1 lg:grid-cols-12 gap-6 rounded-3xl border border-line overflow-hidden bg-white"
            )}
          >
            <div
              className={clsx(
                "lg:col-span-6 p-10 md:p-14",
                i % 2 === 1 && "lg:order-2"
              )}
            >
              <div className="eyebrow">{b.eyebrow}</div>
              <h3 className="mt-3 text-display-md font-semibold text-ink tracking-tight text-balance">
                {b.title}
              </h3>
              <p className="mt-4 text-ink/70 leading-relaxed max-w-lg">
                {b.body}
              </p>
              {b.bullets && (
                <ul className="mt-6 space-y-2.5">
                  {b.bullets.map((bl) => (
                    <li
                      key={bl}
                      className="flex items-start gap-2.5 text-sm text-ink/80"
                    >
                      <span className="mt-1 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                        <Icon name="check" className="h-2.5 w-2.5" strokeWidth={3} />
                      </span>
                      {bl}
                    </li>
                  ))}
                </ul>
              )}
              {b.cta && (
                <Link href={b.cta.href} className="mt-8 btn-secondary">
                  {b.cta.label}
                  <Icon name="arrow-right" className="h-4 w-4" />
                </Link>
              )}
            </div>
            <div
              className={clsx(
                "lg:col-span-6 p-10 md:p-14 flex items-center justify-center",
                toneMap[b.visual.tone]
              )}
            >
              <Visual visual={b.visual} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Visual({ visual }: { visual: FeatureSplitBlock["visual"] }) {
  const { kind, payload } = visual;
  const title = payload?.title ?? "";
  const items = payload?.items ?? [];

  if (kind === "list") {
    return (
      <div className="w-full max-w-md rounded-2xl bg-white border border-line shadow-card p-5">
        {title && (
          <div className="text-xs uppercase tracking-widest font-semibold text-muted mb-3">
            {title}
          </div>
        )}
        <ul className="divide-y divide-line">
          {(items as [string, string][]).map(([k, v]) => (
            <li
              key={k}
              className="flex items-center justify-between py-3 text-sm"
            >
              <span className="text-ink/80">{k}</span>
              <span className="font-semibold text-ink">{v}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }
  if (kind === "tags") {
    return (
      <div className="w-full max-w-md">
        {title && (
          <div className="text-xs uppercase tracking-widest font-semibold text-muted mb-3">
            {title}
          </div>
        )}
        <div className="flex flex-wrap gap-2">
          {(items as string[]).map((t) => (
            <span
              key={t}
              className="rounded-full bg-white border border-line px-3.5 py-2 text-sm font-medium text-ink/80"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    );
  }
  if (kind === "kanban") {
    return (
      <div className="w-full max-w-lg grid grid-cols-3 gap-3">
        {(items as [string, string][]).map(([col, count]) => (
          <div key={col} className="rounded-2xl bg-white border border-line p-3">
            <div className="text-xs uppercase tracking-widest font-semibold text-muted">
              {col}
            </div>
            <div className="mt-6 space-y-2">
              {Array.from({ length: Number(count) || 3 }).map((_, i) => (
                <div
                  key={i}
                  className="rounded-lg bg-line-soft h-8"
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }
  if (kind === "chart") {
    const data = (items as [string, string][]).slice(0, 6);
    return (
      <div className="w-full max-w-md rounded-2xl bg-white border border-line shadow-card p-5">
        {title && (
          <div className="text-xs uppercase tracking-widest font-semibold text-muted mb-4">
            {title}
          </div>
        )}
        <div className="flex items-end gap-2 h-40">
          {data.map(([k, v]) => (
            <div key={k} className="flex-1 flex flex-col items-center gap-1.5">
              <div
                className="w-full rounded-t-md bg-brand-gradient"
                style={{ height: `${Math.min(100, Number(v))}%` }}
              />
              <div className="text-[10px] text-muted uppercase tracking-widest">
                {k}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  // stat
  return (
    <div className="w-full max-w-sm rounded-2xl bg-white border border-line shadow-card p-6 text-center">
      {title && (
        <div className="text-xs uppercase tracking-widest font-semibold text-muted">
          {title}
        </div>
      )}
      <div className="mt-3 text-6xl font-semibold text-ink tracking-tight">
        {(items[0] as string) ?? "—"}
      </div>
      {items[1] && (
        <div className="mt-2 text-sm text-ink/70">{items[1] as string}</div>
      )}
    </div>
  );
}
