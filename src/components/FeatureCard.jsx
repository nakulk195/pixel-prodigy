import { motion } from "framer-motion";

export default function FeatureCard({ icon, title, description }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6 }}
      whileHover={{ y: -6, scale: 1.01 }}
      className="rounded-[1.25rem] border border-white/10 bg-white/10 p-5 shadow-[0_18px_45px_rgba(0,0,0,0.22)] backdrop-blur-xl"
    >
      <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-red-500/30 bg-red-500/10 text-lg text-red-400">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-gray-300">{description}</p>
    </motion.div>
  );
}
