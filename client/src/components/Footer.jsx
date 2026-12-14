import { Compass, RefreshCw } from "lucide-react";
import { FOOTER_COLUMNS } from "../data/landingData.js";
import StatusBadge from "./StatusBadge.jsx";

/**
 * Site footer with brand summary, section navigation, and the preserved
 * live Express backend health-check status + Retry control.
 */
export default function Footer({
  status,
  healthData,
  errorMessage,
  onRetryHealth,
}) {
  return (
    <footer
      id="system-status"
      className="border-t border-white/10 bg-zinc-950 py-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a href="#top" className="inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 ring-1 ring-white/15">
                <Compass className="h-4 w-4 text-white" aria-hidden="true" />
              </span>
              <span className="text-base font-semibold tracking-tight text-white">
                Prep<span className="text-indigo-400">Pilot</span>
              </span>
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-zinc-400">
              Career &amp; placement command center for college students
              preparing for software and engineering roles.
            </p>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-2 lg:col-span-4">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h3 className="text-xs font-semibold tracking-wider text-zinc-300 uppercase">
                  {col.heading}
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm text-zinc-400 transition-colors hover:text-white"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Preserved Backend Health Check Panel */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                  API Health Check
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
                  Could not reach <code>GET /api/health</code> ({errorMessage}
                  ). Make sure the server is running on port 5000.
                </p>
              )}

              {status === "checking" && (
                <p className="mt-3 text-xs text-zinc-400">
                  Contacting Express backend...
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-zinc-500 sm:flex-row">
          <p>© {new Date().getFullYear()} PrepPilot. Built for college placement prep.</p>
          <p>Phase 2 • Public Landing Experience</p>
        </div>
      </div>
    </footer>
  );
}

