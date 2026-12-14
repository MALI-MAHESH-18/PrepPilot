import {
  ArrowLeft,
  Briefcase,
  Code2,
  Compass,
  FileCheck2,
  Layers,
  Mic,
  RefreshCw,
} from "lucide-react";
import { Link } from "react-router-dom";
import StatusBadge from "../components/StatusBadge.jsx";

const UPCOMING_MODULES = [
  {
    icon: Code2,
    title: "DSA & Core CS Tracker",
    description:
      "Pattern-based coding progress, OS/DBMS/CN revision queues, and topic mastery.",
  },
  {
    icon: FileCheck2,
    title: "Resume & ATS Readiness",
    description:
      "Role-specific resume versions, project bullet checklists, and export tracking.",
  },
  {
    icon: Briefcase,
    title: "Campus Drive Pipeline",
    description:
      "Track online assessments, interview rounds, and upcoming company deadlines.",
  },
  {
    icon: Mic,
    title: "Mock Interview Log",
    description:
      "Structured behavioral notes, technical round retrospectives, and action items.",
  },
];

/**
 * Temporary Phase 3 placeholder dashboard accessible directly without auth.
 */
export default function DashboardPage({
  status,
  healthData,
  errorMessage,
  onRetryHealth,
}) {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Top Bar */}
      <header className="border-b border-white/10 bg-zinc-950/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 shadow-lg shadow-indigo-500/20 ring-1 ring-white/15">
                <Compass className="h-5 w-5 text-white" aria-hidden="true" />
              </span>
              <span className="text-lg font-semibold tracking-tight text-white">
                Prep<span className="text-indigo-400">Pilot</span>
              </span>
            </Link>
            <span className="hidden rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 text-[11px] font-medium text-indigo-300 sm:inline-flex">
              Demo Placeholder
            </span>
          </div>

          <nav
            aria-label="Dashboard placeholder navigation"
            className="flex flex-wrap items-center gap-2.5"
          >
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-indigo-500/40 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Home
            </Link>
            <Link
              to="/login"
              className="rounded-lg px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:bg-white/5 hover:text-white"
            >
              Login Page
            </Link>
            <Link
              to="/register"
              className="rounded-lg bg-gradient-to-r from-indigo-500 to-violet-600 px-3.5 py-1.5 text-xs font-semibold text-white ring-1 ring-white/15 transition hover:brightness-110"
            >
              Register Page
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-zinc-900 via-zinc-900 to-indigo-950/40 p-6 sm:p-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300">
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            Phase 3 Temporary Placeholder • Frontend Only
          </div>
          <h1 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            PrepPilot Command Center (Placeholder)
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-300">
            This route confirms React Router navigation to{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs text-indigo-300">
              /dashboard
            </code>{" "}
            works cleanly. Real user authentication, MongoDB data persistence,
            and interactive dashboard modules will be built in upcoming phases.
          </p>
        </div>

        {/* Upcoming Module Cards */}
        <section aria-labelledby="planned-modules-heading" className="mt-10">
          <h2
            id="planned-modules-heading"
            className="text-sm font-semibold tracking-wider text-zinc-400 uppercase"
          >
            Planned Dashboard Modules
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {UPCOMING_MODULES.map((mod) => {
              const Icon = mod.icon;
              return (
                <div
                  key={mod.title}
                  className="rounded-2xl border border-white/10 bg-zinc-900/60 p-6"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-500/25 bg-indigo-500/10 text-indigo-400">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-zinc-400">
                      Coming Next
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-white">
                    {mod.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-zinc-400">
                    {mod.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Preserved API Health Check */}
        <section aria-labelledby="dashboard-health-heading" className="mt-10">
          <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2
                id="dashboard-health-heading"
                className="text-xs font-semibold tracking-wider text-zinc-400 uppercase"
              >
                Backend API Health Check
              </h2>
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
              <pre className="mt-3 overflow-x-auto rounded-lg border border-white/5 bg-zinc-950/90 p-3 text-xs text-emerald-300">
                {JSON.stringify(healthData, null, 2)}
              </pre>
            )}

            {status === "offline" && (
              <p className="mt-3 text-xs text-rose-300">
                Could not reach <code>GET /api/health</code> ({errorMessage}).
                Make sure the server is running on port 5000.
              </p>
            )}

            {status === "checking" && (
              <p className="mt-3 text-xs text-zinc-400">
                Contacting Express backend...
              </p>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

