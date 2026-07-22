import { motion } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";

export default function CaseStudyCard({ study, onOpen }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      whileHover={{ y: -8, scale: 1.01 }}
      className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.24)] backdrop-blur-xl"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        {study.coverImage ? (
          <img
            src={study.coverImage}
            alt={study.title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#171717] to-[#0d0d0d] text-sm text-gray-400">
            Placeholder Image
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
        <div className="absolute inset-0 bg-red-500/10 opacity-0 transition duration-300 group-hover:opacity-100" />

        <div className="absolute bottom-0 left-0 right-0 p-5">
          <p className="text-xs uppercase tracking-[0.3em] text-red-400">{study.industry}</p>
          <h3 className="mt-2 text-xl font-semibold text-white">{study.title}</h3>
          <p className="mt-2 text-sm font-semibold text-red-200">{study.results?.[0]}</p>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm leading-7 text-gray-300">{study.summary}</p>

        <div className="mt-5 grid gap-3 rounded-[1.25rem] border border-white/10 bg-black/20 p-4 sm:grid-cols-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gray-400">Client</p>
            <p className="mt-1 text-sm text-white">{study.client}</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gray-400">Timeline</p>
            <p className="mt-1 flex items-center gap-2 text-sm text-gray-300">
              <Clock size={14} className="text-red-300" />
              {study.timeline}
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {study.services?.slice(0, 3).map((service) => (
            <span key={service} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-gray-300">
              {service}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-col gap-3 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-sm font-medium text-red-400">View Growth Story</span>
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={() => onOpen(study)}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white transition duration-300 hover:border-red-400/50 hover:bg-red-500/10"
          >
            Read
            <ArrowUpRight size={16} />
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
