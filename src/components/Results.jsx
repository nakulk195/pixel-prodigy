import { motion } from "framer-motion";
import results from "../data/results";
import GrowthChart from "./GrowthChart";
import MetricCard from "./MetricCard";

export default function Results() {
  return (
    <section id="results" className="relative overflow-hidden bg-[#080808] px-6 py-20 md:px-10 md:py-24 xl:px-24 xl:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(239,68,68,0.18),_transparent_34%),radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.06),_transparent_24%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.03)_0%,transparent_30%,transparent_70%,rgba(255,255,255,0.025)_100%)]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-red-500">
            Results & Achievements
          </p>
          <h2 className="mt-4 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-[3.25rem]">
            Results That Speak for Themselves
          </h2>
          <p className="mt-6 text-base leading-8 text-gray-300 sm:text-lg">
            The impact of Pixel Prodigy is visible in stronger reach, sharper conversion, and more confident brand presence across every engagement.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-8 xl:grid-cols-[1.3fr_0.7fr]">
          <div className="grid gap-6 md:grid-cols-2">
            {results.map((metric, index) => (
              <MetricCard key={metric.id} metric={metric} index={index} />
            ))}
          </div>

          <GrowthChart />
        </div>
      </div>
    </section>
  );
}
