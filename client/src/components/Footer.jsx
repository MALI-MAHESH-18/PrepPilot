import { Compass } from "lucide-react";
import { FOOTER_COLUMNS } from "../data/landingData.js";
import HealthStatusCard from "./HealthStatusCard.jsx";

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
            <HealthStatusCard
              status={status}
              healthData={healthData}
              errorMessage={errorMessage}
              onRetryHealth={onRetryHealth}
            />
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
