import { Icon } from "@/components/ui/Icon";

export function Filters({
  groups,
}: {
  groups: { label: string; options: string[] }[];
}) {
  return (
    <aside className="lg:sticky lg:top-24 rounded-2xl border border-line bg-white p-5 h-fit">
      <div className="flex items-center justify-between">
        <div className="text-sm font-semibold text-ink">Filters</div>
        <button className="text-xs text-ink/60 hover:text-ink">Reset</button>
      </div>
      <div className="mt-5 space-y-6">
        {groups.map((g) => (
          <div key={g.label}>
            <div className="text-xs uppercase tracking-widest font-semibold text-muted">
              {g.label}
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {g.options.map((o) => (
                <label
                  key={o}
                  className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-xs font-medium text-ink/80 cursor-pointer hover:border-ink/30 hover:bg-line-soft"
                >
                  <input type="checkbox" className="accent-brand h-3 w-3" />
                  {o}
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>
      <button className="mt-6 btn-brand w-full justify-center">
        Apply <Icon name="arrow-right" className="h-4 w-4" />
      </button>
    </aside>
  );
}
