export function GlassField({
  label,
  type = "text",
  placeholder,
  hint,
  right,
}: {
  label: string;
  type?: string;
  placeholder?: string;
  hint?: string;
  right?: React.ReactNode;
}) {
  return (
    <label className="block">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[11px] uppercase tracking-widest font-semibold text-white/70">
          {label}
        </span>
        {right}
      </div>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/50 backdrop-blur focus:outline-none focus:border-white/60 focus:bg-white/15"
      />
      {hint && <p className="mt-1.5 text-xs text-white/60">{hint}</p>}
    </label>
  );
}
