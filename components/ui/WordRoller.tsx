"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import clsx from "clsx";

const words = [
  { text: "Advertisement", color: "text-brand" },
  { text: "Product", color: "text-emerald-400" },
  { text: "Brand", color: "text-sky-400" },
  { text: "You", color: "text-accent" },
];

const INTERVAL_MS = 2200;

export function WordRoller({
  className,
  interval = INTERVAL_MS,
}: {
  className?: string;
  interval?: number;
}) {
  const [i, setI] = useState(0);
  const [widths, setWidths] = useState<number[]>(() => words.map(() => 0));
  const wordRefs = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % words.length), interval);
    return () => clearInterval(t);
  }, [interval]);

  useLayoutEffect(() => {
    const measure = () => {
      const next = wordRefs.current.map((el) =>
        el ? el.getBoundingClientRect().width : 0,
      );
      setWidths(next);
    };
    measure();
    const ro = new ResizeObserver(measure);
    wordRefs.current.forEach((el) => el && ro.observe(el));
    return () => ro.disconnect();
  }, []);

  const currentWidth = widths[i] || 0;

  return (
    <span
      className={clsx(
        "relative inline-block overflow-hidden align-bottom transition-[width] duration-[650ms] ease-[cubic-bezier(0.4,0,0.2,1)]",
        className,
      )}
      style={{
        height: "1.1em",
        lineHeight: "1.1",
        width: currentWidth ? `${currentWidth}px` : undefined,
      }}
    >
      <span
        className="block transition-transform duration-[650ms] ease-[cubic-bezier(0.4,0,0.2,1)] will-change-transform"
        style={{ transform: `translateY(-${i * 1.1}em)` }}
      >
        {words.map((w, idx) => (
          <span
            key={w.text}
            ref={(el) => {
              wordRefs.current[idx] = el;
            }}
            className={clsx(
              "block h-[1.1em] whitespace-nowrap font-display italic w-max",
              w.color,
            )}
          >
            {w.text}
          </span>
        ))}
      </span>
    </span>
  );
}
