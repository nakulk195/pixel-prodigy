import { motion, AnimatePresence } from "framer-motion";
import { Check, Clock, Quote, X } from "lucide-react";
import { useEffect } from "react";

export default function PortfolioModal({ isOpen, project, onClose }) {
  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!project) return null;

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
              <div className="min-h-[240px] bg-[#111] sm:min-h-[320px]">
                {project.image ? (
                  <img src={project.image} alt={project.title} decoding="async" className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#171717] to-[#0d0d0d] text-sm text-gray-400">
                    Placeholder Image
                  </div>
                )}
              </div>

              <div className="p-6 sm:p-8 lg:p-10">
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-red-500">
                  {project.category}
                </p>
                <h3 className="mt-3 text-2xl font-semibold leading-tight text-white sm:text-4xl">
                  {project.title}
                </h3>
                <p className="mt-4 text-lg font-semibold text-red-300">{project.results}</p>

                <div className="mt-6 space-y-4 text-sm leading-7 text-gray-300">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <p className="text-xs uppercase tracking-[0.25em] text-gray-400">Client</p>
                      <p className="mt-1 text-base text-white">{project.client}</p>
                    </div>

                    <div>
                      <p className="text-xs uppercase tracking-[0.25em] text-gray-400">Industry</p>
                      <p className="mt-1 text-base text-white">{project.industry}</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-gray-400">Services Provided</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {project.services?.map((service) => (
                        <span key={service} className="rounded-full border border-red-500/20 bg-red-500/10 px-3 py-1.5 text-sm text-red-200">
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-[1.25rem] border border-white/10 bg-white/5 p-4">
                    <Clock className="h-5 w-5 text-red-300" />
                    <div>
                      <p className="text-xs uppercase tracking-[0.25em] text-gray-400">Timeline</p>
                      <p className="mt-1 text-white">{project.timeline}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-6 border-t border-white/10 p-6 sm:p-8 lg:grid-cols-3 lg:p-10">
              {[
                ["Challenge", project.challenge],
                ["Solution", project.solution],
                ["Execution", project.execution],
              ].map(([title, copy]) => (
                <div key={title} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-red-300">{title}</p>
                  <p className="mt-4 text-sm leading-7 text-gray-300">{copy}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-6 border-t border-white/10 p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:p-10">
              <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-red-300">Tools Used</p>
                <div className="mt-4 space-y-3">
                  {project.tools?.map((tool) => (
                    <div key={tool} className="flex items-center gap-3 text-sm text-gray-300">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-red-500/15 text-red-300">
                        <Check size={12} />
                      </span>
                      {tool}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[1.5rem] border border-red-500/20 bg-red-500/10 p-5">
                <Quote className="h-6 w-6 text-red-300" />
                <p className="mt-4 text-lg leading-8 text-white">{project.testimonial}</p>
                <p className="mt-4 text-sm font-semibold text-red-200">{project.client}</p>
              </div>
            </div>

            {project.gallery?.length > 1 && (
              <div className="grid gap-4 border-t border-white/10 p-6 sm:p-8 md:grid-cols-3 lg:p-10">
                {project.gallery.map((image, index) => (
                  <img
                    key={`${project.id}-${index}`}
                    src={image}
                    alt={`${project.title} gallery ${index + 1}`}
                    loading="lazy"
                    decoding="async"
                    className="h-52 w-full rounded-[1.25rem] border border-white/10 object-cover"
                  />
                ))}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
