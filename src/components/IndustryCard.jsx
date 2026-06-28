import { motion } from "framer-motion";
import {
  Building2,
  GraduationCap,
  Shirt,
  Sparkles,
  UtensilsCrossed
} from "lucide-react";

const iconMap = {
  Building2,
  GraduationCap,
  Shirt,
  Sparkles,
  UtensilsCrossed
};

export default function IndustryCard({ industry, index }) {
  const Icon = iconMap[industry.icon] || Sparkles;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -8, scale: 1.01 }}
      className="group rounded-[1.75rem] border border-white/10 bg-white/8 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.18)] backdrop-blur-xl"
    >
      <div className="flex items-center justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-red-500/20 bg-red-500/10 text-red-300">
          <Icon className="h-5 w-5" />
        </div>
        <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.26em] text-gray-300">
          Premium Focus
        </span>
      </div>

      <h3 className="mt-6 text-xl font-semibold text-white">{industry.title}</h3>
      <p className="mt-3 text-sm leading-7 text-gray-300">{industry.description}</p>

      <div className="mt-6 rounded-2xl border border-white/10 bg-black/20 p-4">
        <p className="text-xs uppercase tracking-[0.25em] text-red-400">Performance Signal</p>
        <p className="mt-2 text-sm font-medium text-white">{industry.metric}</p>
      </div>

      <div className="mt-4 text-sm text-gray-400">
        <span className="font-medium text-gray-200">Core focus:</span> {industry.focus}
      </div>
    </motion.article>
  );
}
