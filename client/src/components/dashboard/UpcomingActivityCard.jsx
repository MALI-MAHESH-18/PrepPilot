import { Check, Clock } from "lucide-react";
import { useState } from "react";
import { RECENT_ACTIVITY, UPCOMING_TASKS } from "../../data/dashboardData.js";

/**
 * Displays interactive demo Upcoming Tasks (frontend-only state) and Recent Activity.
 */
export default function UpcomingActivityCard() {
  const [activeTab, setActiveTab] = useState("tasks");
  const [tasks, setTasks] = useState(UPCOMING_TASKS);

  function toggleTask(taskId) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  }

  return (
    <section className="rounded-2xl border border-white/10 bg-zinc-900/60 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-white">
            Tasks &amp; Activity
          </h2>
          <p className="mt-0.5 text-xs text-zinc-400">
            Interactive frontend demo checklist &amp; log
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Tasks and activity tabs"
          className="inline-flex rounded-xl border border-white/10 bg-zinc-950 p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "tasks"}
            onClick={() => setActiveTab("tasks")}
            className={`cursor-pointer rounded-lg px-3 py-1 text-xs font-medium transition ${
              activeTab === "tasks"
                ? "bg-gradient-to-r from-indigo-500 to-violet-600 text-white"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            Upcoming Tasks
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "activity"}
            onClick={() => setActiveTab("activity")}
            className={`cursor-pointer rounded-lg px-3 py-1 text-xs font-medium transition ${
              activeTab === "activity"
                ? "bg-gradient-to-r from-indigo-500 to-violet-600 text-white"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            Recent Activity
          </button>
        </div>
      </div>

      {activeTab === "tasks" ? (
        <ul className="mt-5 space-y-2.5">
          {tasks.map((task) => (
            <li key={task.id}>
              <button
                type="button"
                onClick={() => toggleTask(task.id)}
                className="flex w-full cursor-pointer items-start justify-between gap-3 rounded-xl border border-white/5 bg-zinc-950/75 px-3.5 py-3 text-left transition hover:border-indigo-500/30"
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition ${
                      task.completed
                        ? "border-indigo-400 bg-indigo-500 text-white"
                        : "border-zinc-600 bg-zinc-900"
                    }`}
                  >
                    {task.completed && (
                      <Check className="h-3 w-3" aria-hidden="true" />
                    )}
                  </span>
                  <div>
                    <p
                      className={`text-sm font-medium ${
                        task.completed
                          ? "text-zinc-500 line-through"
                          : "text-zinc-100"
                      }`}
                    >
                      {task.title}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1 text-xs text-zinc-400">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {task.due}
                    </p>
                  </div>
                </div>

                <span className="shrink-0 rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-zinc-300">
                  {task.category}
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <ul className="mt-5 space-y-3">
          {RECENT_ACTIVITY.map((activity) => {
            const Icon = activity.icon;
            return (
              <li
                key={activity.id}
                className="flex items-start justify-between gap-3 rounded-xl border border-white/5 bg-zinc-950/75 px-3.5 py-3"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-indigo-500/25 bg-indigo-500/10 text-indigo-400">
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-zinc-100">
                      {activity.title}
                    </p>
                    <p className="mt-0.5 text-xs text-zinc-400">
                      {activity.meta}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 text-[11px] text-zinc-500">
                  {activity.time}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
