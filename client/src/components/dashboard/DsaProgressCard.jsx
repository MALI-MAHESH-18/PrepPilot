import { Code2 } from "lucide-react";
import { DSA_TOPIC_PROGRESS } from "../../data/dashboardData.js";

/**
 * Topic-wise DSA progress visualization using frontend demo percentages.
 */
export default function DsaProgressCard({ onOpenTracker }) {
  return (
    <section className="rounded-2xl border border-white/10 bg-zinc-900/60 p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-white">DSA Progress</h2>
          <p className="mt-0.5 text-xs text-zinc-400">
            Topic-wise mastery breakdown (mock data)
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-indigo-500/25 bg-indigo-500/10 text-indigo-400">
            <Code2 className="h-4 w-4" aria-hidden="true" />
          </span>
          {onOpenTracker && (
            <button
              type="button"
              onClick={onOpenTracker}
              className="cursor-pointer text-xs font-medium text-indigo-400 transition hover:text-indigo-300"
            >
              Tracker
            </button>
          )}
        </div>
      </div>

      <div className="mt-5 space-y-4">
        {DSA_TOPIC_PROGRESS.map((item) => (
          <div key={item.id}>
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-medium text-zinc-200">{item.topic}</span>
              <span className="shrink-0 text-zinc-400">
                {item.solved} / {item.total}{" "}
                <span className="font-semibold text-indigo-300">
                  ({item.percent}%)
                </span>
              </span>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-zinc-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-300"
                style={{ width: `${item.percent}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
