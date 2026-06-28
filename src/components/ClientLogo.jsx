import { motion } from "framer-motion";

export default function ClientLogo({ client }) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group flex min-w-[220px] items-center justify-between rounded-[1.25rem] border border-white/10 bg-black/25 px-5 py-4 shadow-[0_16px_40px_rgba(0,0,0,0.18)] backdrop-blur-xl"
    >
      <div>
        <p className="text-sm font-semibold text-white">{client.name}</p>
        <p className="mt-1 text-xs uppercase tracking-[0.24em] text-gray-400">{client.label}</p>
      </div>
      <div className="rounded-full border border-red-500/20 bg-red-500/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-red-300">
        {client.type}
      </div>
    </motion.div>
  );
}
