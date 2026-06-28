import { motion } from "framer-motion";

export default function PortfolioCard({ project, onOpen }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.45 }}
      whileHover={{ y: -8, scale: 1.01 }}
      className="group overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.24)] backdrop-blur-xl"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#171717] to-[#0d0d0d] text-sm text-gray-400">
            Placeholder Image
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute inset-0 bg-red-500/10 opacity-0 transition duration-300 group-hover:opacity-100" />

        <div className="absolute bottom-0 left-0 right-0 p-5">
          <p className="text-xs uppercase tracking-[0.3em] text-red-400">{project.category}</p>
          <h3 className="mt-2 text-xl font-semibold text-white">{project.title}</h3>
        </div>
      </div>

      <div className="p-5">
        <p className="text-sm leading-7 text-gray-300">{project.description}</p>

        <div className="mt-5 flex items-center justify-between">
          <span className="text-sm font-medium text-red-400">{project.client}</span>
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={() => onOpen(project)}
            className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white transition duration-300 hover:border-red-400/50 hover:bg-red-500/10"
          >
            View Project
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
