import { motion } from "framer-motion";
import { Star } from "lucide-react";

export default function TestimonialCard({ testimonial }) {
  const initials = testimonial.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="rounded-[2rem] border border-white/10 bg-white/8 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.2)] backdrop-blur-xl sm:p-8"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border border-red-500/20 bg-red-500/10 text-lg font-semibold text-red-300">
            {testimonial.avatar ? testimonial.avatar : initials}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">{testimonial.name}</h3>
            <p className="text-sm text-gray-400">{testimonial.role}</p>
          </div>
        </div>
        <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-sm text-amber-300">
          {Array.from({ length: 5 }).map((_, index) => (
            <Star key={index} className="h-4 w-4 fill-current" />
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-gray-300">
          {testimonial.company}
        </span>
        <span className="rounded-full border border-red-500/20 bg-red-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-red-300">
          {testimonial.industry}
        </span>
        <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-emerald-300">
          {testimonial.result}
        </span>
      </div>

      <p className="mt-6 text-base leading-8 text-gray-300">“{testimonial.quote}”</p>
    </motion.article>
  );
}
