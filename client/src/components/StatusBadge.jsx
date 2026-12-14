const STATUS_STYLES = {
  checking: {
    dot: "bg-amber-400 animate-pulse",
    pill: "border-amber-500/30 bg-amber-500/10 text-amber-300",
    label: "Checking backend...",
  },
  online: {
    dot: "bg-emerald-400",
    pill: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
    label: "Backend connected",
  },
  offline: {
    dot: "bg-rose-400",
    pill: "border-rose-500/30 bg-rose-500/10 text-rose-300",
    label: "Backend unreachable",
  },
};

/**
 * Displays the current connection status to the Express API.
 */
export default function StatusBadge({ status }) {
  const style = STATUS_STYLES[status] || STATUS_STYLES.checking;

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium ${style.pill}`}
    >
      <span className={`h-2 w-2 rounded-full ${style.dot}`} />
      {style.label}
    </span>
  );
}

