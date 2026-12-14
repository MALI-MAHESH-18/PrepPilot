import { useEffect, useState } from "react";
import StatusBadge from "./components/StatusBadge.jsx";
import { fetchHealthStatus } from "./services/healthService.js";

export default function App() {
  const [status, setStatus] = useState("checking");
  const [healthData, setHealthData] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  async function checkBackend() {
    setStatus("checking");
    setErrorMessage("");

    try {
      const data = await fetchHealthStatus();
      setHealthData(data);
      setStatus("online");
    } catch (error) {
      setHealthData(null);
      setStatus("offline");
      setErrorMessage(error.message);
    }
  }

  useEffect(() => {
    checkBackend();
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-xl rounded-2xl border border-slate-800 bg-slate-900/80 p-8 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-sm font-semibold tracking-wider text-indigo-400 uppercase">
            Milestone 1 Starter
          </span>
          <StatusBadge status={status} />
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-white">
          PrepPilot
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          Your career and placement preparation platform for college students.
          The React + Vite frontend and Express API foundation are ready.
        </p>

        <div className="mt-6 rounded-xl border border-slate-800 bg-slate-950/70 p-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              API Health Check
            </h2>
            <button
              type="button"
              onClick={checkBackend}
              className="cursor-pointer rounded-lg border border-slate-700 bg-slate-800 px-3 py-1 text-xs font-medium text-slate-200 transition hover:bg-slate-700"
            >
              Retry
            </button>
          </div>

          {status === "online" && healthData && (
            <pre className="mt-3 overflow-x-auto text-xs text-emerald-300">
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
            <p className="mt-3 text-xs text-slate-400">
              Contacting Express backend...
            </p>
          )}
        </div>
      </div>
    </main>
  );
}

