import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

/**
 * Final call-to-action banner encouraging students to explore the platform.
 */
export default function CtaSection() {
  return (
    <section id="get-started" className="py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-indigo-500/30 bg-gradient-to-br from-zinc-900 via-zinc-900 to-indigo-950/60 px-6 py-14 text-center shadow-2xl sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 h-64 w-64 rounded-full bg-violet-600/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-0 h-64 w-64 rounded-full bg-indigo-600/20 blur-3xl"
          />

          <div className="relative mx-auto max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-indigo-300 uppercase">
              Ready For Placement Season
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Take control of your next campus interview
            </h2>
            <p className="mt-4 text-base text-zinc-300">
              Start with structured preparation habits today. Workspace
              authentication, database persistence, and smart prep modules are
              next on the roadmap.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <Link
                to="/register"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 ring-1 ring-white/15 transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 sm:w-auto"
              >
                Get Started Free
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#preview"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-zinc-100 transition hover:bg-white/10 sm:w-auto"
              >
                Explore Workspace Preview
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

