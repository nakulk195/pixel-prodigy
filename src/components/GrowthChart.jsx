import { motion } from "framer-motion";

export default function GrowthChart() {
  const points = [28, 42, 54, 62, 76, 88];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="rounded-[2rem] border border-white/10 bg-white/8 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.18)] backdrop-blur-xl"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-gray-400">Momentum Snapshot</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">Audience growth across key launches</h3>
        </div>
        <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-emerald-300">
          +31% QoQ
        </span>
      </div>

      <div className="mt-8 rounded-[1.5rem] border border-white/10 bg-black/20 p-4">
        <svg viewBox="0 0 320 140" className="h-44 w-full">
          <path d="M0 120 C40 92, 70 72, 100 76 S160 92, 200 56 S260 30, 320 20" fill="none" stroke="rgba(239,68,68,0.35)" strokeWidth="3" />
          <path d="M0 120 C40 92, 70 72, 100 76 S160 92, 200 56 S260 30, 320 20" fill="none" stroke="url(#gradient)" strokeWidth="4" />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f43f5e" />
              <stop offset="100%" stopColor="#fb923c" />
            </linearGradient>
          </defs>
          {points.map((point, index) => (
            <circle key={index} cx={index * 64} cy={140 - point} r="5" fill="#fff" stroke="#f43f5e" strokeWidth="3" />
          ))}
        </svg>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs uppercase tracking-[0.24em] text-gray-400">Reach</p>
          <p className="mt-2 text-lg font-semibold text-white">500K+</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs uppercase tracking-[0.24em] text-gray-400">Traffic</p>
          <p className="mt-2 text-lg font-semibold text-white">240K+</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs uppercase tracking-[0.24em] text-gray-400">Revenue Lift</p>
          <p className="mt-2 text-lg font-semibold text-white">8× ROAS</p>
        </div>
      </div>
    </motion.div>
  );
}
