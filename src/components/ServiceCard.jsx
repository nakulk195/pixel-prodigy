import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function ServiceCard({ icon: Icon, title, description, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      whileHover={{ y: -8, scale: 1.01 }}
      className="group relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/10 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.24)] backdrop-blur-xl"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />

      <div className="relative z-10 flex h-full flex-col">
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-red-500/30 bg-red-500/10 text-red-400">
          <Icon size={20} />
        </div>

        <h3 className="text-xl font-semibold text-white">{title}</h3>
        <p className="mt-3 flex-1 text-sm leading-7 text-gray-300">{description}</p>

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
