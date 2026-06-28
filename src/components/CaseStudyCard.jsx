import { motion } from "framer-motion";

export default function CaseStudyCard({ study, onOpen }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      whileHover={{ y: -8, scale: 1.01 }}
      className="group overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.24)] backdrop-blur-xl"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        {study.coverImage ? (
          <img
            src={study.coverImage}
            alt={study.title}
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
        </div>
      </div>

      <div className="p-6">
        <p className="text-sm leading-7 text-gray-300">{study.summary}</p>

        <div className="mt-5 flex items-center justify-between">
          <span className="text-sm font-medium text-red-400">{study.title.split("for ")[1] || study.client || "Premium Case Study"}</span>
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={() => onOpen(study)}
            className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white transition duration-300 hover:border-red-400/50 hover:bg-red-500/10"
          >
            Read Case Study
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
