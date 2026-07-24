import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";

export default function ServiceCard({
  icon: Icon,
  title,
  description,
  deliverables = [],
  platforms,
  outcome,
  index,
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      whileHover={{ y: -8, scale: 1.01 }}
      className="group glass-panel relative overflow-hidden rounded-[1.5rem] p-6 transition-shadow duration-300 hover:shadow-[0_26px_90px_rgba(255,48,64,0.14)]"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />

      <div className="relative z-10 flex h-full flex-col">
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-red-500/30 bg-red-500/10 text-red-300 shadow-[0_0_28px_rgba(255,48,64,0.12)]">
          <Icon size={20} />
        </div>

        <h3 className="text-xl font-semibold text-white">{title}</h3>
        <p className="mt-3 flex-1 text-sm leading-7 text-gray-300">{description}</p>

        {deliverables.length > 0 && (
          <div className="mt-5 space-y-2">
            {deliverables.map((deliverable) => (
              <div key={deliverable} className="flex items-start gap-2 text-sm text-gray-300">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-500/15 text-red-300">
                  <Check size={12} />
                </span>
                <span>{deliverable}</span>
              </div>
            ))}
          </div>
        )}

        {(platforms || outcome) && (
          <div className="mt-5 space-y-3 rounded-[1.25rem] border border-white/10 bg-black/25 p-4">
            {platforms && (
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-red-300">
                  Platforms
                </p>
                <p className="mt-2 text-sm leading-6 text-gray-300">{platforms}</p>
              </div>
            )}
            {outcome && (
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-red-300">
                  Outcome
                </p>
                <p className="mt-2 text-sm leading-6 text-gray-300">{outcome}</p>
              </div>
            )}
          </div>
        )}

        <div className="mt-6 flex items-center justify-between">
          <span className="text-sm font-medium text-red-400">Explore service</span>
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 transition group-hover:border-red-400/50 group-hover:bg-red-500/10">
            <ArrowUpRight size={18} className="text-white" />
          </div>
        </div>
      </div>
    </motion.article>
  );
}
