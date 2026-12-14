import { FEATURES } from "../data/landingData.js";
import FeatureCard from "./FeatureCard.jsx";

/**
 * Features section presenting PrepPilot's core student placement capabilities.
 */
export default function FeaturesSection() {
  return (
    <section
      id="features"
      className="border-b border-white/10 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-widest text-indigo-400 uppercase">
            Platform Capabilities
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Everything placement season demands, in one system
          </h2>
          <p className="mt-4 text-base text-zinc-400">
            Stop juggling spreadsheets, bookmarks, and half-finished checklists.
            PrepPilot unifies technical preparation and drive execution.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <FeatureCard
              key={feature.id}
              icon={feature.icon}
              tag={feature.tag}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

