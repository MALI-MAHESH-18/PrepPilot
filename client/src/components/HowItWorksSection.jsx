import { HOW_IT_WORKS_STEPS } from "../data/landingData.js";

/**
 * Three-step workflow explaining how students use PrepPilot from prep to offer.
 */
export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="border-b border-white/10 bg-zinc-900/30 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-widest text-violet-400 uppercase">
            How It Works
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            A repeatable workflow from semester start to offer letter
          </h2>
          <p className="mt-4 text-base text-zinc-400">
            Built to turn scattered preparation into calm, measurable daily
            execution.
          </p>
        </div>

        <div className="relative mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {HOW_IT_WORKS_STEPS.map((item) => (
            <div
              key={item.step}
              className="relative rounded-2xl border border-white/10 bg-zinc-950/80 p-7 transition-all duration-200 hover:border-violet-500/40"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 text-sm font-bold text-indigo-300 ring-1 ring-indigo-500/30">
                {item.step}
              </span>
              <h3 className="mt-5 text-lg font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

