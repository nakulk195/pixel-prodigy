import { motion } from "framer-motion";
import { Lightbulb, PenTool, Rocket, Search, TrendingUp } from "lucide-react";

const iconMap = {
  Target: Search,
  Lightbulb,
  PenTool,
  Rocket,
  TrendingUp,
};

export default function ProcessCard({ step, index }) {
  const Icon = iconMap[step.icon] || Search;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      whileHover={{ y: -8, scale: 1.01, boxShadow: "0 24px 70px rgba(239,68,68,0.16)" }}
      className="group relative rounded-[1.5rem] border border-white/10 bg-white/10 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.24)] backdrop-blur-xl"
    >
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-red-400/50 to-transparent" />

      <div className="flex items-start justify-between gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-red-400/30 bg-red-500/10 text-red-400 transition duration-300 group-hover:scale-110 group-hover:bg-red-500/20">
          <motion.div animate={{ rotate: [0, 8, -6, 0] }} transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}>
            <Icon size={20} />
          </motion.div>
        </div>

        <span className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-sm font-semibold tracking-[0.25em] text-red-300">
          {step.number}
        </span>
      </div>

      <h3 className="mt-6 text-xl font-semibold text-white">{step.title}</h3>
      <p className="mt-3 text-sm leading-7 text-gray-300">{step.description}</p>
    </motion.div>
  );
}
