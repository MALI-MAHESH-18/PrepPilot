import { ArrowRight, CheckCircle2, Play, Sparkles } from "lucide-react";
import { HERO_HIGHLIGHTS } from "../data/landingData.js";

/**
 * Hero section introducing PrepPilot with primary/secondary section-anchor CTAs.
 */
export default function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/10 pt-20 pb-24 sm:pt-28 sm:pb-32"
    >
      {/* Subtle Architectural Grid & Indigo/Violet Radial Glow */}
      <div
        aria-hidden="true"
        className="bg-grid-charcoal pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-600/25 via-violet-600/20 to-indigo-500/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        {/* Eyebrow Pill */}
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1.5 text-xs font-medium text-indigo-300 shadow-sm">
          <Sparkles className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
          <span>Your Career &amp; Placement Command Center</span>
        </div>

        {/* Main Headline */}
        <h1 className="mx-auto mt-7 max-w-4xl text-4xl font-bold tracking-tight text-white sm:text-6xl sm:leading-[1.1]">
          Navigate campus placements with{" "}
          <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-indigo-300 bg-clip-text text-transparent">
            clarity, structure, and speed.
          </span>
        </h1>

        {/* Subheadline */}
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
          PrepPilot brings your DSA practice, core CS revision, resume versions,
          and campus drive deadlines into one focused dark-mode workspace built
          for ambitious college students.
        </p>

        {/* Primary & Secondary CTAs */}
        <div className="mt-10 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
          <a
            href="#preview"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 ring-1 ring-white/15 transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 sm:w-auto"
          >
            Explore Interactive Preview
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href="#how-it-works"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-zinc-900/90 px-6 py-3.5 text-sm font-semibold text-zinc-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-500/40 hover:bg-zinc-900 hover:text-white sm:w-auto"
          >
            <Play className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
            See How It Works
          </a>
        </div>

        {/* Concise Capability Strip */}
        <ul className="mx-auto mt-12 flex max-w-3xl flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-zinc-400">
          {HERO_HIGHLIGHTS.map((item) => (
            <li key={item} className="inline-flex items-center gap-2">
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-indigo-400"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

