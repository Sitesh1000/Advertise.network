import clsx from "clsx";
import { Reveal } from "./Reveal";

export function SectionHeading({
  title,
  description,
  invert = false,
  align = "center",
  className,
  oneLine = false,
}: {
  title: string;
  description?: string;
  invert?: boolean;
  align?: "center" | "left";
  className?: string;
  oneLine?: boolean;
}) {
  return (
    <Reveal
      className={clsx(
        oneLine ? "max-w-none" : "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <h2
        className={clsx(
          "font-semibold tracking-tight",
          oneLine
            ? "text-[clamp(1.5rem,3.4vw,2.75rem)] whitespace-nowrap"
            : "text-display-lg text-balance",
          invert ? "text-white" : "text-ink"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={clsx(
            "mt-5 text-lg leading-relaxed",
            invert ? "text-white/70" : "text-ink/70"
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
