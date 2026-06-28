import { motion } from "framer-motion";
import {
  BadgeCheck,
  BarChart3,
  Globe,
  Image,
  Megaphone,
  MessageCircle,
  Palette,
  PenTool,
  Scissors,
  Search,
  ShoppingBag,
  Sparkles,
  Video
} from "lucide-react";

const iconMap = {
  BadgeCheck,
  MessageCircle,
  Megaphone,
  Search,
  BarChart3,
  Palette,
  Image,
  PenTool,
  Video,
  Scissors,
  Globe,
  ShoppingBag,
  Sparkles
};

export default function ToolCard({ tool, index }) {
  const Icon = iconMap[tool.icon] || Sparkles;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.05 }}
      whileHover={{ y: -8, scale: 1.01, boxShadow: "0 20px 60px rgba(239,68,68,0.16)" }}
      className="group rounded-[1.5rem] border border-white/10 bg-white/8 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.18)] backdrop-blur-xl"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-red-500/20 bg-red-500/10 text-red-300">
          <Icon className="h-5 w-5" />
        </div>
        <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-gray-300">
          {tool.category}
        </span>
      </div>

      <h3 className="mt-6 text-xl font-semibold text-white">{tool.name}</h3>
      <p className="mt-3 text-sm leading-7 text-gray-300">{tool.description}</p>
    </motion.article>
  );
}
