import { motion } from "framer-motion";
import FeatureCard from "./FeatureCard";
import StatsCounter from "./StatsCounter";
import collage1 from "../assets/images/Food & Hospitality/1.png";
import collage2 from "../assets/images/Fashion & Lifestyle/1.png";
import instagramPost from "../assets/images/Beauty & Wellness/1.png";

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
    <section id="about" className="relative overflow-hidden bg-[#080808] px-6 py-20 md:px-10 md:py-24 xl:px-24 xl:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(239,68,68,0.16),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.05),_transparent_24%)]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start"
        >
          <div className="relative flex justify-center lg:justify-start">
            <div className="relative mx-auto min-h-[480px] w-full max-w-[520px] overflow-visible rounded-[2rem] border border-white/10 bg-[#09090b]/80 p-5 shadow-[0_40px_120px_rgba(239,68,68,0.18)] backdrop-blur-xl sm:min-h-[620px] sm:rounded-[3rem] sm:p-6 lg:p-8">
              <div className="absolute inset-0 rounded-[3rem] border border-red-500/10 bg-red-500/5 opacity-10 blur-xl" />
              <div className="absolute -left-6 -top-6 h-28 w-28 rounded-full bg-red-500/10 blur-3xl" />
              <div className="absolute -right-6 bottom-10 h-32 w-32 rounded-full bg-white/5 blur-2xl" />

              <motion.div
                initial={{ opacity: 0, y: -12, scale: 0.98 }}
                animate={{ y: [0, -10, 0], scale: 1 }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
                className="absolute left-4 top-6 w-[72%] aspect-[4/5] overflow-hidden rounded-[2.5rem] border border-white/15 bg-white/5 shadow-2xl transition-transform duration-500 hover:scale-[1.01]"
              >
                <img
                  src={collage1}
                  alt="Main showcase"
                  loading="lazy"
                  decoding="async"
                  className="w-full object-cover"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10, x: -8 }}
                animate={{ y: [0, 10, 0], x: [0, -5, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.15 }}
                className="absolute left-[5%] top-[55%] z-20 w-[34%] aspect-[9/16] overflow-hidden rounded-[2rem] border border-white/15 bg-white/10 p-3 shadow-[0_30px_90px_rgba(0,0,0,0.24)] backdrop-blur-2xl transition-transform duration-300 hover:scale-105"
                style={{ rotate: "-5deg" }}
              >
                <img
                  src={instagramPost}
                  alt="Instagram preview"
                  loading="lazy"
                  decoding="async"
                  className="w-full rounded-[1.75rem] object-cover"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 0 }}
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.25 }}
                className="absolute right-4 bottom-8 z-20 w-[42%] aspect-square overflow-hidden rounded-[2rem] border border-white/15 bg-white/5 shadow-[0_25px_80px_rgba(239,68,68,0.18)] transition-transform duration-300 hover:scale-105"
                style={{ rotate: "6deg" }}
              >
                <img
                  src={collage2}
                  alt="Secondary highlight"
                  loading="lazy"
                  decoding="async"
                  className="w-full object-cover"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.8, delay: 0.25 }}
                className="absolute right-4 top-4 z-30 h-[150px] w-[150px] rounded-xl border border-white/15 bg-black/70 p-4 shadow-[0_25px_80px_rgba(0,0,0,0.28)] backdrop-blur-2xl sm:h-[220px] sm:w-[220px]"
              >
                <div className="text-red-300">★★★★★</div>
                <div className="mt-3 text-3xl font-black text-white">150+</div>
                <p className="mt-2 text-sm leading-6 text-gray-300">Projects Delivered</p>
              </motion.div>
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

            <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {features.map((feature) => (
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
