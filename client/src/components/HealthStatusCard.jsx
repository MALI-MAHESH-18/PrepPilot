import { RefreshCw } from "lucide-react";
import StatusBadge from "./StatusBadge.jsx";

/**
 * Reusable card displaying the live GET /api/health status, payload, error,
 * and Retry trigger. Used in both Footer and DashboardPage.
 */
export default function HealthStatusCard({
  status,
  healthData,
  errorMessage,
  onRetryHealth,
  title = "API Health Check",
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
          {title}
        </span>
        <div className="flex items-center gap-2">
          <StatusBadge status={status} />
          <button
            type="button"
            onClick={onRetryHealth}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/10 bg-zinc-800 px-2.5 py-1 text-xs font-medium text-zinc-200 transition hover:border-indigo-500/40 hover:bg-zinc-700"
          >
            <RefreshCw
              className={`h-3 w-3 ${status === "checking" ? "animate-spin" : ""}`}
              aria-hidden="true"
            />
            Retry
          </button>
        </div>
      </div>

      {status === "online" && healthData && (
        <pre className="mt-3 overflow-x-auto rounded-lg border border-white/5 bg-zinc-950/90 p-2.5 text-[11px] text-emerald-300">
          {JSON.stringify(healthData, null, 2)}
        </pre>
      )}

      {status === "offline" && (
        <p className="mt-3 text-xs leading-relaxed text-rose-300">
          Could not reach <code>GET /api/health</code> ({errorMessage}). Make
          sure the server is running on port 5000.
        </p>
      )}

      {status === "checking" && (
        <p className="mt-3 text-xs text-zinc-400">
          Contacting Express backend...
        </p>
      )}
    </div>
  );
}
