import { Calendar, CheckCircle2, Layers, TrendingUp } from "lucide-react";
import { useState } from "react";
import { MOCK_PREVIEW_DATA } from "../data/landingData.js";

/**
 * Interactive SaaS product preview using clearly labeled frontend mock data.
 * No database or authentication calls are performed in Phase 2.
 */
export default function DashboardPreviewSection() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <section
      id="preview"
      className="relative overflow-hidden border-b border-white/10 py-20 sm:py-28"
    >
      {/* Subtle Ambient Violet Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-96 w-[44rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-widest text-indigo-400 uppercase">
            Command Center Preview
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            See your placement progress at a glance
          </h2>
          <p className="mt-4 text-base text-zinc-400">
            Switch between tabs below to preview how PrepPilot organizes your
            readiness metrics, DSA topics, and campus drives.
          </p>
        </div>

        {/* Browser / App Window Mockup */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-white/15 bg-zinc-900/80 shadow-2xl shadow-black/60 backdrop-blur-sm">
          {/* Window Chrome Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-zinc-950/90 px-4 py-3 sm:px-6">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-zinc-700" />
              <span className="h-3 w-3 rounded-full bg-zinc-700" />
              <span className="h-3 w-3 rounded-full bg-zinc-700" />
              <span className="ml-3 hidden text-xs font-medium text-zinc-400 sm:inline">
                app.preppilot.dev/command-center
              </span>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 text-[11px] font-medium text-indigo-300">
              <Layers className="h-3 w-3" aria-hidden="true" />
              Interactive Demo • Mock Data
            </span>
          </div>

          {/* App Toolbar & Tab Switcher */}
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 bg-zinc-900/70 px-4 py-4 sm:flex-row sm:items-center sm:px-6">
            <div>
              <p className="text-sm font-semibold text-white">
                Placement Season 2026 Workspace
              </p>
              <p className="text-xs text-zinc-400">
                Sample student workspace demonstrating upcoming dashboard views
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Dashboard preview tabs"
              className="inline-flex rounded-xl border border-white/10 bg-zinc-950 p-1"
            >
              {MOCK_PREVIEW_DATA.tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all duration-150 ${
                      isActive
                        ? "bg-gradient-to-r from-indigo-500 to-violet-600 text-white shadow-sm"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab Panel Content */}
          <div className="p-5 sm:p-7">
            {activeTab === "overview" && (
              <div className="space-y-6">
                {/* KPI Cards */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {MOCK_PREVIEW_DATA.overview.kpis.map((kpi) => (
                    <div
                      key={kpi.label}
                      className="rounded-xl border border-white/10 bg-zinc-950/70 p-4"
                    >
                      <p className="text-xs font-medium text-zinc-400">
                        {kpi.label}
                      </p>
                      <div className="mt-2 flex items-baseline justify-between gap-2">
                        <span className="text-2xl font-bold text-white">
                          {kpi.value}
                        </span>
                        <span className={`text-xs font-medium ${kpi.accent}`}>
                          {kpi.delta}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Split Panel: Readiness Breakdown + Upcoming Milestones */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <div className="rounded-xl border border-white/10 bg-zinc-950/70 p-5">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-semibold text-white">
                        Readiness Breakdown
                      </h3>
                      <TrendingUp
                        className="h-4 w-4 text-indigo-400"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="mt-4 space-y-4">
                      {MOCK_PREVIEW_DATA.overview.readinessBreakdown.map(
                        (item) => (
                          <div key={item.topic}>
                            <div className="flex justify-between text-xs">
                              <span className="text-zinc-300">
                                {item.topic}
                              </span>
                              <span className="font-medium text-indigo-300">
                                {item.percent}%
                              </span>
                            </div>
                            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-zinc-800">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
                                style={{ width: `${item.percent}%` }}
                              />
                            </div>
                          </div>
                        )
                      )}
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-zinc-950/70 p-5">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-semibold text-white">
                        Upcoming Priority Queue
                      </h3>
                      <Calendar
                        className="h-4 w-4 text-violet-400"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="mt-4 space-y-3">
                      {MOCK_PREVIEW_DATA.overview.upcomingMilestones.map(
                        (milestone) => (
                          <div
                            key={milestone.title}
                            className="flex items-center justify-between gap-3 rounded-lg border border-white/5 bg-zinc-900/70 px-3.5 py-3"
                          >
                            <div>
                              <p className="text-sm font-medium text-zinc-100">
                                {milestone.title}
                              </p>
                              <p className="mt-0.5 text-xs text-zinc-400">
                                {milestone.meta}
                              </p>
                            </div>
                            <span className="shrink-0 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 text-[11px] font-medium text-indigo-300">
                              {milestone.badge}
                            </span>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "dsa" && (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-zinc-950/70 p-5">
                  <h3 className="text-sm font-semibold text-white">
                    Pattern Mastery (Sample Data)
                  </h3>
                  <div className="mt-4 space-y-4">
                    {MOCK_PREVIEW_DATA.dsa.topics.map((topic) => (
                      <div key={topic.name}>
                        <div className="flex justify-between text-xs">
                          <span className="text-zinc-300">{topic.name}</span>
                          <span className="text-zinc-400">{topic.solved}</span>
                        </div>
                        <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-zinc-800">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
                            style={{ width: `${topic.percent}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-white/10 bg-zinc-950/70 p-5">
                  <h3 className="text-sm font-semibold text-white">
                    Recent Practice Log (Sample Data)
                  </h3>
                  <div className="mt-4 space-y-3">
                    {MOCK_PREVIEW_DATA.dsa.recentProblems.map((prob) => (
                      <div
                        key={prob.name}
                        className="flex items-center justify-between gap-3 rounded-lg border border-white/5 bg-zinc-900/70 px-3.5 py-3"
                      >
                        <div>
                          <p className="text-sm font-medium text-zinc-100">
                            {prob.name}
                          </p>
                          <p className="mt-0.5 text-xs text-zinc-400">
                            {prob.pattern} • {prob.difficulty}
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                          {prob.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "drives" && (
              <div className="overflow-x-auto rounded-xl border border-white/10 bg-zinc-950/70">
                <table className="w-full min-w-[540px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                      <th className="px-4 py-3.5">Company</th>
                      <th className="px-4 py-3.5">Role</th>
                      <th className="px-4 py-3.5">Current Stage</th>
                      <th className="px-4 py-3.5">Target Date</th>
                      <th className="px-4 py-3.5">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {MOCK_PREVIEW_DATA.drives.map((drive) => (
                      <tr
                        key={drive.company}
                        className="transition-colors hover:bg-white/[0.02]"
                      >
                        <td className="px-4 py-3.5 font-medium text-white">
                          {drive.company}
                        </td>
                        <td className="px-4 py-3.5 text-zinc-300">
                          {drive.role}
                        </td>
                        <td className="px-4 py-3.5 text-zinc-400">
                          {drive.stage}
                        </td>
                        <td className="px-4 py-3.5 text-zinc-400">
                          {drive.date}
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-2.5 py-0.5 text-xs font-medium text-violet-300">
                            {drive.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

