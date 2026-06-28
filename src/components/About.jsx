import { motion } from "framer-motion";
import FeatureCard from "./FeatureCard";
import StatsCounter from "./StatsCounter";

const features = [
  {
    icon: "🎯",
    title: "Strategy First",
    description: "We shape every move around business goals, audience insight, and clear growth direction.",
  },
  {
    icon: "⚡",
    title: "Performance Driven",
    description: "Every campaign is built to convert, scale, and deliver measurable impact with intention.",
  },
  {
    icon: "✨",
    title: "Creative Execution",
    description: "We pair bold storytelling with premium design to make your brand impossible to ignore.",
  },
];

const stats = [
  { end: 150, suffix: "+", label: "Projects" },
  { end: 50, suffix: "+", label: "Happy Clients" },
  { end: 4, suffix: "+", label: "Years" },
  { end: 10, suffix: "M+", label: "Organic Reach" },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-[#080808] px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(239,68,68,0.16),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.05),_transparent_24%)]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center"
        >
          <div className="relative">
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-4 shadow-[0_30px_90px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-6 lg:p-8">
              <div className="relative min-h-[360px] overflow-hidden rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-white/10 via-[#111111] to-black/90 p-6 sm:min-h-[420px]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,_rgba(239,68,68,0.24),_transparent_35%),radial-gradient(circle_at_80%_80%,_rgba(255,255,255,0.08),_transparent_25%)]" />

                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7 }}
                  className="absolute left-6 top-6 h-28 w-28 rounded-[2rem] border border-white/15 bg-gradient-to-br from-red-500/35 to-transparent shadow-[0_16px_40px_rgba(239,68,68,0.2)]"
                />

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7, delay: 0.1 }}
                  className="absolute bottom-7 right-6 h-40 w-24 rounded-[1.5rem] border border-white/10 bg-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.25)] backdrop-blur-xl"
                />

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7, delay: 0.15 }}
                  className="absolute right-8 top-16 h-24 w-24 rounded-full border border-white/10 bg-white/[0.06]"
                />

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="absolute bottom-10 left-10 max-w-[220px] rounded-[1.25rem] border border-white/15 bg-black/40 p-4 shadow-[0_20px_50px_rgba(0,0,0,0.25)] backdrop-blur-xl"
                >
                  <p className="text-xs uppercase tracking-[0.3em] text-red-400">Premium Studio</p>
                  <p className="mt-2 text-sm leading-6 text-gray-200">
                    Strategy, storytelling, and growth systems built for modern brands.
                  </p>
                </motion.div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-red-500"
            >
              About Us
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="max-w-2xl text-4xl font-black leading-tight text-white sm:text-5xl lg:text-[3.25rem]"
            >
              Creative Minds. Business Results.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mt-6 max-w-2xl text-base leading-8 text-gray-300 sm:text-lg"
            >
              We are a premium digital agency crafting elevated brand experiences,
              conversion-focused campaigns, and high-impact content that turns ambition
              into momentum.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <button className="rounded-full bg-gradient-to-r from-red-500 via-red-600 to-rose-600 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_18px_45px_rgba(239,68,68,0.3)] transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_22px_55px_rgba(239,68,68,0.4)]">
                Know Our Story
              </button>
            </motion.div>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {features.map((feature, index) => (
                <FeatureCard
                  key={feature.title}
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                />
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="mt-16 grid gap-4 md:grid-cols-2 xl:grid-cols-4"
        >
          {stats.map((stat, index) => (
            <StatsCounter
              key={stat.label}
              end={stat.end}
              suffix={stat.suffix}
              label={stat.label}
              delay={index * 0.08}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
