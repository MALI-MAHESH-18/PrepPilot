import {
  BarChart3,
  Calendar,
  LogOut,
  Mail,
  MessageSquare,
  ShieldCheck,
  User,
} from "lucide-react";
import {
  DSA_SAMPLE_PROBLEMS,
  INTERVIEW_PREP_ITEMS,
  WEEKLY_STUDY_HOURS,
} from "../../data/dashboardData.js";
import { getUserInitials } from "../../utils/userHelpers.js";
import DsaProgressCard from "./DsaProgressCard.jsx";
import RecentApplicationsCard from "./RecentApplicationsCard.jsx";

const PROBLEM_STATUS_STYLES = {
  Solved: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  "In Review": "border-amber-500/30 bg-amber-500/10 text-amber-300",
  Pending: "border-zinc-700 bg-zinc-800 text-zinc-300",
};

/**
 * Secondary sidebar section views.
 * Profile displays authenticated user data from MongoDB; prep modules use Phase 4 demo data.
 */
export default function DashboardSubSectionView({ section, user, onLogout }) {
  if (section === "dsa") {
    return (
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <DsaProgressCard />

        <section className="rounded-2xl border border-white/10 bg-zinc-900/60 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-white">
                Sample Problem Queue
              </h2>
              <p className="mt-0.5 text-xs text-zinc-400">
                Frontend-only demonstration list (Phase 6 adds persistence)
              </p>
            </div>
            <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 text-[11px] font-medium text-indigo-300">
              Demo Queue
            </span>
          </div>

          <ul className="mt-5 space-y-3">
            {DSA_SAMPLE_PROBLEMS.map((problem) => (
              <li
                key={problem.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-white/5 bg-zinc-950/75 px-4 py-3"
              >
                <div>
                  <p className="text-sm font-medium text-white">
                    {problem.title}
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    {problem.topic} • {problem.difficulty}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                    PROBLEM_STATUS_STYLES[problem.status] ||
                    PROBLEM_STATUS_STYLES.Pending
                  }`}
                >
                  {problem.status}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    );
  }

  if (section === "applications") {
    return (
      <div className="space-y-6">
        <RecentApplicationsCard />
      </div>
    );
  }

  if (section === "interviews") {
    return (
      <section className="rounded-2xl border border-white/10 bg-zinc-900/60 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-white">
              Mock &amp; Upcoming Interview Prep
            </h2>
            <p className="mt-0.5 text-xs text-zinc-400">
              Sample focus areas for technical and HR rounds (demo data)
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-2.5 py-0.5 text-[11px] font-medium text-violet-300">
            <MessageSquare className="h-3 w-3" aria-hidden="true" />
            Demo Schedule
          </span>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {INTERVIEW_PREP_ITEMS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-white/10 bg-zinc-950/75 p-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 text-[11px] font-medium text-indigo-300">
                    {item.readiness}
                  </span>
                </div>
                <h3 className="mt-3 text-sm font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  {item.focus}
                </p>
              </div>
              <p className="mt-4 flex items-center gap-1.5 text-[11px] text-zinc-500">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                {item.date}
              </p>
            </article>
          ))}
        </div>
      </section>
    );
  }

  if (section === "analytics") {
    return (
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-white/10 bg-zinc-900/60 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-white">
                Weekly Prep Hours (Demo)
              </h2>
              <p className="mt-0.5 text-xs text-zinc-400">
                Sample 7-day study consistency overview
              </p>
            </div>
            <BarChart3
              className="h-5 w-5 text-indigo-400"
              aria-hidden="true"
            />
          </div>

          <div className="mt-6 flex h-48 items-end justify-between gap-3 rounded-xl border border-white/5 bg-zinc-950/80 px-4 pt-6 pb-4">
            {WEEKLY_STUDY_HOURS.map((entry) => (
              <div
                key={entry.day}
                className="flex flex-1 flex-col items-center gap-2"
              >
                <span className="text-[11px] font-medium text-zinc-400">
                  {entry.hours}h
                </span>
                <div className="flex h-28 w-full max-w-[32px] items-end rounded-lg bg-zinc-900">
                  <div
                    className="w-full rounded-lg bg-gradient-to-t from-indigo-600 to-violet-500"
                    style={{ height: `${entry.percent}%` }}
                  />
                </div>
                <span className="text-[11px] text-zinc-500">{entry.day}</span>
              </div>
            ))}
          </div>
        </section>

        <DsaProgressCard />
      </div>
    );
  }

  const displayName = user?.fullName || "Authenticated Student";
  const displayEmail = user?.email || "";
  const initials = getUserInitials(displayName);
  const memberSince = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString()
    : "Active Session";

  return (
    <section className="rounded-2xl border border-white/10 bg-zinc-900/60 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div className="flex items-center gap-4">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-lg font-bold text-white shadow-lg shadow-indigo-500/25">
            {initials}
          </span>
          <div>
            <h2 className="text-lg font-semibold text-white">{displayName}</h2>
            <p className="text-xs text-zinc-400">{displayEmail}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Verified MongoDB Account
          </span>
          <button
            type="button"
            onClick={onLogout}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-200 transition hover:bg-rose-500/20"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            Sign Out
          </button>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-white/10 bg-zinc-950/75 p-4">
          <p className="flex items-center gap-1.5 text-xs text-zinc-400">
            <User className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
            Full Name
          </p>
          <p className="mt-2 text-sm font-medium text-white">{displayName}</p>
        </div>

        <div className="rounded-xl border border-white/10 bg-zinc-950/75 p-4">
          <p className="flex items-center gap-1.5 text-xs text-zinc-400">
            <Mail className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
            Account Email
          </p>
          <p className="mt-2 truncate text-sm font-medium text-white">
            {displayEmail}
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-zinc-950/75 p-4">
          <p className="flex items-center gap-1.5 text-xs text-zinc-400">
            <Calendar
              className="h-3.5 w-3.5 text-emerald-400"
              aria-hidden="true"
            />
            Member Since
          </p>
          <p className="mt-2 text-sm font-medium text-white">{memberSince}</p>
        </div>
      </div>
    </section>
  );
}
