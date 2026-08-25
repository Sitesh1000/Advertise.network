import { Icon } from "@/components/ui/Icon";

type Usp = {
  icon:
    | "verified"
    | "bolt"
    | "shield"
    | "globe"
    | "chart";
  title: string;
  body: string;
};

const usps: Usp[] = [
  {
    icon: "verified",
    title: "Every creator, publisher and vendor is vetted before they can list.",
    body: "",
  },
  {
    icon: "bolt",
    title: "Plan, book, run and reconcile campaigns without switching tools.",
    body: "",
  },
  {
    icon: "shield",
    title: "Escrow, contracts and dispute handling built into every deal.",
    body: "",
  },
];

export function Ecosystem() {
  return (
    <section className="bg-white border-b border-line">
      <div className="container-page py-8 md:py-10 space-y-3 md:space-y-4">
        {/* Top: single wide horizontal card, single-line, icon on right */}
        <div className="flex items-center justify-between gap-6 rounded-2xl bg-brand text-white px-5 md:px-6 py-3 md:py-3.5">
          <h3 className="text-sm md:text-base lg:text-lg font-semibold tracking-tight truncate">
            One marketplace — every side of advertising, on one platform.
          </h3>
          <span className="inline-flex h-9 w-9 md:h-10 md:w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 border border-white/25 text-white">
            <Icon name="sparkles" className="h-4 w-4 md:h-5 md:w-5" />
          </span>
        </div>

        {/* 4 stacked row cards — heading left, icon right */}
        {usps.map((u) => (
          <div
            key={u.title}
            className="group flex items-center justify-between gap-4 rounded-2xl border border-line bg-white px-5 md:px-6 py-3 md:py-3.5 card-hover"
          >
            <h3 className="text-sm md:text-base lg:text-lg font-semibold text-ink tracking-tight truncate">
              {u.title}
            </h3>
            <span className="inline-flex h-9 w-9 md:h-10 md:w-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand border border-brand/15">
              <Icon name={u.icon} className="h-4 w-4 md:h-5 md:w-5" />
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
