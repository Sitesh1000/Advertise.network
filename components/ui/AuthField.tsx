export function AuthField({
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
        <span className="text-xs uppercase tracking-widest font-semibold text-muted">
          {label}
        </span>
        {right}
      </div>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm placeholder:text-ink/40 focus:outline-none focus:border-brand focus:shadow-focus-brand"
      />
      {hint && <p className="mt-1.5 text-xs text-muted">{hint}</p>}
    </label>
  );
}
