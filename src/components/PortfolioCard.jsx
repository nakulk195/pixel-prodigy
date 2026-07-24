import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function PortfolioCard({ project, onOpen }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.45 }}
      whileHover={{ y: -8, scale: 1.01 }}
      className="group glass-panel flex h-full flex-col overflow-hidden rounded-[1.5rem] transition-shadow duration-300 hover:shadow-[0_26px_90px_rgba(255,48,64,0.14)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#171717] to-[#0d0d0d] text-sm text-gray-400">
            Placeholder Image
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,48,64,0.28),transparent_44%)] opacity-0 transition duration-300 group-hover:opacity-100" />

        <div className="absolute bottom-0 left-0 right-0 p-5">
          <p className="text-xs uppercase tracking-[0.3em] text-red-400">{project.category}</p>
          <h3 className="mt-2 text-xl font-semibold text-white">{project.title}</h3>
          <p className="mt-2 text-sm font-semibold text-red-200">{project.results}</p>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm leading-7 text-gray-300">{project.description}</p>

        <div className="mt-5 grid gap-3 rounded-[1.25rem] border border-white/10 bg-black/20 p-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gray-400">Client</p>
            <p className="mt-1 text-sm text-white">{project.client}</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gray-400">Services</p>
            <p className="mt-1 text-sm text-gray-300">{project.services?.join(", ")}</p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags?.slice(0, 3).map((tag) => (
            <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-gray-300">
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-col gap-3 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-sm font-medium text-red-400">View Case Study</span>
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={() => onOpen(project)}
            className="group/btn inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white transition duration-300 hover:border-red-400/50 hover:bg-red-500/10"
          >
            Open
            <ArrowUpRight size={16} className="transition group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
