import Link from "next/link";
import Image from "next/image";
import clsx from "clsx";

export function Logo({
  className,
  invert = false,
  large = false,
}: {
  className?: string;
  invert?: boolean;
  large?: boolean;
}) {
  return (
    <Link
      href="/"
      className={clsx("inline-flex items-center gap-2 group", className)}
      aria-label="Advertise.Network home"
    >
      <span
        className={clsx(
          "relative inline-flex items-center justify-center transition-all duration-300 ease-out origin-left",
          large ? "h-14 w-14 drop-shadow-md" : "h-10 w-10",
        )}
      >
        <Image
          src="/logo/mark.png"
          alt=""
          fill
          priority
          sizes="56px"
          className="object-contain"
        />
      </span>
      <span
        className={clsx(
          "font-semibold tracking-[-0.02em] transition-all duration-300",
          large ? "text-[18px]" : "text-[17px]",
          invert ? "text-white" : "text-ink"
        )}
      >
        Advertise<span className="text-brand">.</span>Network
      </span>
    </Link>
  );
}
