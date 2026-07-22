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

export default function ToolCard({ tool }) {
  const Icon = iconMap[tool.icon] || Sparkles;

  return (
    <motion.article
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4 }}
      whileHover={{ scale: 1.03 }}
      className="group inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-3 shadow-[0_18px_60px_rgba(0,0,0,0.25)] backdrop-blur-2xl transition-transform duration-300 hover:border-white/20 hover:shadow-[0_0_40px_rgba(239,68,68,0.25)] hover:ring-1 hover:ring-red-400/20"
    >
      <div className="relative flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/10 text-red-300 transition duration-300 group-hover:scale-105 group-hover:border-red-400/30">
        <span className="absolute inset-0 rounded-full bg-gradient-to-br from-red-500/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <Icon className="h-5 w-5 text-red-200 transition-transform duration-300 group-hover:-translate-y-0.5" />
      </div>

      <div className="min-w-[5rem] text-left">
        <p className="text-sm font-semibold text-white">{tool.name}</p>
        <span className="mt-1 inline-flex rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.28em] text-gray-300">
          {tool.category}
        </span>
      </div>
    </motion.article>
  );
}
