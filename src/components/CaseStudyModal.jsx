import { motion, AnimatePresence } from "framer-motion";
import { Check, Clock, Quote, Star, X } from "lucide-react";
import { useEffect } from "react";

export default function CaseStudyModal({ isOpen, study, onClose }) {
  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!study) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/80 px-3 py-4 backdrop-blur-xl sm:items-center sm:px-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.3 }}
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-6xl overflow-y-auto rounded-[1.25rem] border border-white/10 bg-[#0c0c0c] shadow-[0_30px_90px_rgba(0,0,0,0.45)] sm:rounded-[2rem]"
          >
            <button
              onClick={onClose}
              className="absolute right-3 top-3 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-black/60 text-white transition hover:bg-white/20 sm:right-4 sm:top-4"
            >
              <X size={18} />
            </button>

            <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
              <div className="min-h-[240px] bg-[#111] sm:min-h-[330px]">
                {study.coverImage ? (
                  <img src={study.coverImage} alt={study.title} decoding="async" className="h-full w-full object-cover" />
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
                <h3 className="mt-3 text-2xl font-semibold leading-tight text-white sm:text-4xl">
                  {study.title}
                </h3>
                <p className="mt-4 text-lg font-semibold text-red-300">{study.results?.[0]}</p>

                <div className="mt-6 space-y-4 text-sm leading-7 text-gray-300">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <p className="text-xs uppercase tracking-[0.25em] text-gray-400">Client</p>
                      <p className="mt-1 text-base text-white">{study.client}</p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.25em] text-gray-400">Timeline</p>
                      <p className="mt-1 flex items-center gap-2 text-base text-white">
                        <Clock className="h-4 w-4 text-red-300" />
                        {study.timeline}
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-gray-400">Services Used</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {study.services?.map((service) => (
                        <span key={service} className="rounded-full border border-red-500/20 bg-red-500/10 px-3 py-1.5 text-sm text-red-200">
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-6 border-t border-white/10 p-6 sm:p-8 lg:grid-cols-3 lg:p-10">
              {[
                ["Challenge", study.challenge],
                ["Strategy", study.strategy],
                ["Execution", study.execution],
              ].map(([title, copy]) => (
                <div key={title} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-red-300">{title}</p>
                  <p className="mt-4 text-sm leading-7 text-gray-300">{copy}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-6 border-t border-white/10 p-6 sm:p-8 lg:grid-cols-[0.95fr_1.05fr] lg:p-10">
              <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-red-300">Results</p>
                <div className="mt-4 grid gap-3">
                  {study.results?.map((result) => (
                    <div key={result} className="flex items-center gap-3 text-sm text-gray-300">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-red-500/15 text-red-300">
                        <Check size={12} />
                      </span>
                      {result}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[1.5rem] border border-red-500/20 bg-red-500/10 p-5">
                <div className="flex gap-1 text-red-300">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <Quote className="mt-5 h-6 w-6 text-red-300" />
                <p className="mt-4 text-lg leading-8 text-white">{study.testimonial}</p>
                <p className="mt-4 text-sm font-semibold text-red-200">{study.client}</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
