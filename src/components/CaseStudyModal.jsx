import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

export default function CaseStudyModal({ isOpen, study, onClose }) {
  if (!study) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 py-6 backdrop-blur-xl"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.3 }}
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/10 bg-[#0c0c0c] shadow-[0_30px_90px_rgba(0,0,0,0.45)]"
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white transition hover:bg-white/20"
            >
              <X size={18} />
            </button>

            <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
              <div className="min-h-[280px] bg-[#111]">
                {study.coverImage ? (
                  <img src={study.coverImage} alt={study.title} className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#171717] to-[#0d0d0d] text-sm text-gray-400">
                    Placeholder Image
                  </div>
                )}
              </div>

              <div className="p-6 sm:p-8 lg:p-10">
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-red-500">
                  {study.industry}
                </p>
                <h3 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
                  {study.title}
                </h3>

                <div className="mt-6 space-y-4 text-sm leading-7 text-gray-300">
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-gray-400">Challenge</p>
                    <p className="mt-1">{study.summary}</p>
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-gray-400">Strategy</p>
                    <p className="mt-1">A premium positioning approach centered on story, clarity, and measurable growth.</p>
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-gray-400">Execution</p>
                    <p className="mt-1">Built with a blend of creative systems, content strategy, and conversion-focused rollout.</p>
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-gray-400">Results</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {study.results?.map((result) => (
                        <span key={result} className="rounded-full border border-red-400/20 bg-red-500/10 px-3 py-1.5 text-sm text-red-200">
                          {result}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
