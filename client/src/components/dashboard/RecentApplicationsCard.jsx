import { useState } from "react";
import { RECENT_APPLICATIONS } from "../../data/dashboardData.js";

const STATUS_BADGE_STYLES = {
  "OA Scheduled": "border-amber-500/30 bg-amber-500/10 text-amber-300",
  Interviewing: "border-indigo-500/30 bg-indigo-500/10 text-indigo-300",
  Shortlisted: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  Applied: "border-zinc-700 bg-zinc-800 text-zinc-300",
};

const FILTER_OPTIONS = ["All", "Interviewing", "OA Scheduled", "Shortlisted"];

/**
 * Displays recent sample campus placement applications with status filtering.
 */
export default function RecentApplicationsCard({ onViewAll }) {
  const [selectedStatus, setSelectedStatus] = useState("All");

  const visibleApplications =
    selectedStatus === "All"
      ? RECENT_APPLICATIONS
      : RECENT_APPLICATIONS.filter((app) => app.status === selectedStatus);

  return (
    <section className="rounded-2xl border border-white/10 bg-zinc-900/60 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-white">
            Recent Applications
          </h2>
          <p className="mt-0.5 text-xs text-zinc-400">
            Sample placement drives (frontend mock data)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap gap-1 rounded-xl border border-white/10 bg-zinc-950 p-1">
            {FILTER_OPTIONS.map((option) => {
              const active = selectedStatus === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setSelectedStatus(option)}
                  className={`cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-medium transition ${
                    active
                      ? "bg-indigo-500/25 text-indigo-200 ring-1 ring-indigo-500/40"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          {onViewAll && (
            <button
              type="button"
              onClick={onViewAll}
              className="cursor-pointer text-xs font-medium text-indigo-400 transition hover:text-indigo-300"
            >
              View all
            </button>
          )}
        </div>
      </div>

      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[520px] text-left text-sm">
          <thead>
            <tr className="border-b border-white/10 text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
              <th className="pb-3 pr-4">Company</th>
              <th className="pb-3 pr-4">Role</th>
              <th className="pb-3 pr-4">Date</th>
              <th className="pb-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {visibleApplications.map((app) => (
              <tr
                key={app.id}
                className="transition-colors hover:bg-white/[0.02]"
              >
                <td className="py-3.5 pr-4 font-medium text-white">
                  {app.company}
                </td>
                <td className="py-3.5 pr-4 text-zinc-300">{app.role}</td>
                <td className="py-3.5 pr-4 text-xs text-zinc-400">
                  {app.date}
                </td>
                <td className="py-3.5">
                  <span
                    className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                      STATUS_BADGE_STYLES[app.status] ||
                      STATUS_BADGE_STYLES.Applied
                    }`}
                  >
                    {app.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
