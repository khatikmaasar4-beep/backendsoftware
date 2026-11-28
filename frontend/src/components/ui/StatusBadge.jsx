const variantStyles = {
  Active: "bg-[var(--success-soft)] text-[var(--success)]",
  Present: "bg-[var(--success-soft)] text-[var(--success)]",
  Approved: "bg-[var(--success-soft)] text-[var(--success)]",
  Late: "bg-[var(--warning-soft)] text-[var(--warning)]",
  Pending: "bg-[var(--warning-soft)] text-[var(--warning)]",
  "On Leave": "bg-[var(--warning-soft)] text-[var(--warning)]",
  Absent: "bg-[var(--danger-soft)] text-[var(--danger)]",
  Inactive: "bg-[var(--danger-soft)] text-[var(--danger)]",
  Rejected: "bg-[var(--danger-soft)] text-[var(--danger)]",
  Demo: "bg-[var(--primary-soft)] text-[var(--primary)]",
};

const dotColors = {
  Active: "bg-[var(--success)]",
  Present: "bg-[var(--success)]",
  Approved: "bg-[var(--success)]",
  Late: "bg-[var(--warning)]",
  Pending: "bg-[var(--warning)]",
  "On Leave": "bg-[var(--warning)]",
  Absent: "bg-[var(--danger)]",
  Inactive: "bg-[var(--danger)]",
  Rejected: "bg-[var(--danger)]",
  Demo: "bg-[var(--primary)]",
};

function StatusBadge({ status, showDot = true }) {
  const style = variantStyles[status] || "bg-[var(--bg-card-subtle)] text-[var(--text-muted)]";
  const dot = dotColors[status] || "bg-[var(--text-muted)]";

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] font-semibold leading-none whitespace-nowrap ${style}`}
    >
      {showDot && <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />}
      {status}
    </span>
  );
}

export default StatusBadge;
