/**
 * Reusable KPI metric card for the Student Dashboard overview.
 */
export default function KpiCard({
  label,
  value,
  delta,
  icon,
  accentClass = "text-indigo-400",
  badgeClass = "border-indigo-500/30 bg-indigo-500/10 text-indigo-300",
  progress,
}) {
  const Icon = icon;

  return (
    <article className="rounded-2xl border border-white/10 bg-zinc-900/60 p-5 transition-all duration-200 hover:border-indigo-500/35 hover:bg-zinc-900/90">
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-medium text-zinc-400">{label}</span>
        <span
          className={`flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-zinc-950/80 ${accentClass}`}
        >
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>

      <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-2xl font-bold tracking-tight text-white">{value}</p>
        <span
          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${badgeClass}`}
        >
          {delta}
        </span>
      </div>

      {typeof progress === "number" && (
        <div className="mt-3.5 h-1.5 overflow-hidden rounded-full bg-zinc-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
    </article>
  );
}
