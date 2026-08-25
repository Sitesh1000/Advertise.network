import clsx from "clsx";

export function GlassCard({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="glass-card"
      className={clsx(
        "flex flex-col gap-6 rounded-2xl border border-white/25 bg-white/10 py-6 text-white shadow-[0_30px_80px_-20px_rgba(0,0,0,0.5)] backdrop-blur-xl",
        className,
      )}
      {...props}
    />
  );
}

export function GlassCardHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="glass-card-header"
      className={clsx(
        "grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 has-[[data-slot=glass-card-action]]:grid-cols-[1fr_auto]",
        className,
      )}
      {...props}
    />
  );
}

export function GlassCardTitle({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="glass-card-title"
      className={clsx("text-2xl font-semibold leading-tight tracking-tight", className)}
      {...props}
    />
  );
}

export function GlassCardDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="glass-card-description"
      className={clsx("text-sm text-white/70 leading-relaxed", className)}
      {...props}
    />
  );
}

export function GlassCardAction({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="glass-card-action"
      className={clsx(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className,
      )}
      {...props}
    />
  );
}

export function GlassCardContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="glass-card-content"
      className={clsx("px-6", className)}
      {...props}
    />
  );
}

export function GlassCardFooter({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="glass-card-footer"
      className={clsx("flex items-center px-6", className)}
      {...props}
    />
  );
}
