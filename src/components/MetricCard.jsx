import { motion } from "framer-motion";
import CountUp from "react-countup";

const CountUpComponent = CountUp?.default || CountUp;

export default function MetricCard({ metric, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.04 }}
      whileHover={{ y: -8, scale: 1.01, boxShadow: "0 20px 60px rgba(239,68,68,0.16)" }}
      className="rounded-[1.5rem] border border-white/10 bg-white/8 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.18)] backdrop-blur-xl"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-gray-400">
            {metric.label}
          </p>
          <p className="mt-4 text-4xl font-black text-white sm:text-5xl">
            <CountUpComponent end={metric.value} duration={2.2} suffix={metric.suffix} />
          </p>
        </div>
        <span className="rounded-full border border-red-500/20 bg-red-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-red-300">
          {metric.trend}
        </span>
      </div>

      <p className="mt-5 text-sm leading-7 text-gray-300">{metric.description}</p>

      <div className="mt-6">
        <div className="flex items-center justify-between text-xs uppercase tracking-[0.25em] text-gray-400">
          <span>Growth</span>
          <span>{metric.progress}%</span>
        </div>
        <div className="mt-2 h-2 rounded-full bg-white/10">
          <div
            className="h-2 rounded-full bg-linear-to-r from-red-500 via-rose-500 to-orange-400"
            style={{ width: `${metric.progress}%` }}
          />
        </div>
      </div>
    </motion.article>
  );
}
