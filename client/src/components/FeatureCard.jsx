/**
 * Reusable SaaS feature card with Lucide icon, category tag, and subtle hover glow.
 */
export default function FeatureCard({ icon, tag, title, description }) {
  const Icon = icon;

  return (
    <article className="group relative flex flex-col rounded-2xl border border-white/10 bg-zinc-900/60 p-6 transition-all duration-200 hover:-translate-y-1 hover:border-indigo-500/40 hover:bg-zinc-900/90 hover:shadow-xl hover:shadow-indigo-950/40">
      <div className="flex items-center justify-between gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-500/25 bg-indigo-500/10 text-indigo-400 transition-colors duration-200 group-hover:border-indigo-400/40 group-hover:bg-indigo-500/20 group-hover:text-indigo-300">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-zinc-400">
          {tag}
        </span>
      </div>

      <h3 className="mt-5 text-lg font-semibold tracking-tight text-white">
        {title}
      </h3>
      <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
        {description}
      </p>
    </article>
  );
}
