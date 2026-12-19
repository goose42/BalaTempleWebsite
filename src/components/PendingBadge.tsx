interface PendingBadgeProps {
  label?: string;
  detail?: string;
  className?: string;
}

export function PendingBadge({
  label = "<TO BE ADDED>",
  detail,
  className = "",
}: PendingBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded border border-dashed border-amber-500/70 bg-amber-50 px-2 py-0.5 font-mono text-xs font-semibold text-amber-900 ${className}`}
      title={detail ?? "This item is pending and will be added later."}
    >
      {label}
      {detail ? <span className="font-sans font-normal text-amber-800">— {detail}</span> : null}
    </span>
  );
}
