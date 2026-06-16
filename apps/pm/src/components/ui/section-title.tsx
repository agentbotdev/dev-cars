export function SectionTitle({
  children,
  hint,
}: {
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <div className="mb-4 flex items-baseline justify-between gap-3">
      <h2 className="text-sm font-semibold tracking-[0.16em] text-ink-faint uppercase">
        {children}
      </h2>
      {hint && <span className="text-xs text-ink-faint">{hint}</span>}
    </div>
  );
}
