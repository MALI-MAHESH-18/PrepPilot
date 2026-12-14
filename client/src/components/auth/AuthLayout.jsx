import { ArrowLeft, Compass } from "lucide-react";
import { Link } from "react-router-dom";

/**
 * Shared dark SaaS layout wrapper for Login and Registration pages.
 */
export default function AuthLayout({ title, subtitle, footer, children }) {
  return (
    <div className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-zinc-950 px-4 py-10 text-zinc-100 sm:px-6">
      {/* Subtle Grid & Indigo/Violet Glow */}
      <div
        aria-hidden="true"
        className="bg-grid-charcoal pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-80 w-[36rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-600/20 via-violet-600/20 to-indigo-500/15 blur-3xl"
      />

      {/* Top Navigation Back to Landing */}
      <div className="relative mx-auto flex w-full max-w-md items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-400 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>

        <Link to="/" className="inline-flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 shadow-md shadow-indigo-500/20 ring-1 ring-white/15">
            <Compass className="h-4 w-4 text-white" aria-hidden="true" />
          </span>
          <span className="text-base font-semibold tracking-tight text-white">
            Prep<span className="text-indigo-400">Pilot</span>
          </span>
        </Link>
      </div>

      {/* Main Auth Card */}
      <main className="relative mx-auto my-8 w-full max-w-md">
        <div className="rounded-2xl border border-white/10 bg-zinc-900/80 p-6 shadow-2xl shadow-black/60 backdrop-blur-xl sm:p-8">
          <div className="text-center">
            <span className="inline-flex rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-[11px] font-medium text-indigo-300">
              Frontend Demo • No Real Auth
            </span>
            <h1 className="mt-4 text-2xl font-bold tracking-tight text-white">
              {title}
            </h1>
            <p className="mt-1.5 text-sm text-zinc-400">{subtitle}</p>
          </div>

          <div className="mt-6">{children}</div>

          {footer && (
            <div className="mt-6 border-t border-white/10 pt-5 text-center text-sm text-zinc-400">
              {footer}
            </div>
          )}
        </div>
      </main>

      {/* Bottom Demo Link */}
      <div className="relative mx-auto w-full max-w-md text-center text-xs text-zinc-500">
        Want to skip directly to the placeholder workspace?{" "}
        <Link
          to="/dashboard"
          className="font-medium text-indigo-400 transition-colors hover:text-indigo-300"
        >
          Open Demo Dashboard
        </Link>
      </div>
    </div>
  );
}

