import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { Check, Quote } from "lucide-react";
import founder from "../data/founder";

const textReveal = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

export default function Founder() {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 70, damping: 18, mass: 0.4 });
  const smoothY = useSpring(pointerY, { stiffness: 70, damping: 18, mass: 0.4 });
  const portraitX = useTransform(smoothX, [-1, 1], [-12, 12]);
  const portraitY = useTransform(smoothY, [-1, 1], [12, -12]);

  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - rect.left) / rect.width - 0.5) * 2);
    pointerY.set(((event.clientY - rect.top) / rect.height - 0.5) * 2);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      id="founder"
      className="relative overflow-hidden bg-[#080808] px-6 py-20 text-white md:px-10 md:py-24 xl:px-24 xl:py-32"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(239,68,68,0.14),transparent_32%),radial-gradient(circle_at_82%_42%,rgba(255,122,69,0.12),transparent_28%),linear-gradient(135deg,rgba(255,255,255,0.035)_0%,transparent_34%,rgba(255,255,255,0.025)_100%)]" />
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.18, 0.36, 0.18], scale: [1, 1.08, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[6%] top-[18%] h-72 w-72 rounded-full bg-red-500/25 blur-[120px]"
      />
      <div className="absolute left-1/2 top-0 h-px w-[min(88rem,90vw)] -translate-x-1/2 bg-gradient-to-r from-transparent via-red-300/35 to-transparent" />

      <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          transition={{ staggerChildren: 0.09 }}
          className="order-2 lg:order-1"
        >
          <motion.div
            variants={textReveal}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex items-center gap-4"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-red-500/25 bg-red-500/10 text-red-300 shadow-[0_0_35px_rgba(239,68,68,0.16)]">
              <Quote className="h-6 w-6" />
            </span>
            <span className="h-px flex-1 bg-gradient-to-r from-red-400/80 via-red-300/30 to-transparent" />
          </motion.div>

          <motion.p
            variants={textReveal}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mt-8 text-xs font-semibold uppercase tracking-[0.32em] text-red-300 sm:text-sm sm:tracking-[0.4em]"
          >
            Founder&apos;s Note
          </motion.p>

          <motion.h2
            variants={textReveal}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="mt-5 max-w-4xl text-[clamp(2.55rem,12vw,4.6rem)] font-black leading-[1.02] text-white"
          >
            Every brand has a story worth remembering.
          </motion.h2>

          <motion.div
            variants={textReveal}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="mt-8 max-w-3xl space-y-5 text-base leading-8 text-gray-300 sm:text-lg sm:leading-9"
          >
            <p>
              {founder.story}
            </p>
            <p>
              {founder.vision}
            </p>
            <p>
              Thank you for trusting us to be part of your journey.
            </p>
          </motion.div>

          <motion.div
            variants={textReveal}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="mt-8 grid gap-3 sm:grid-cols-2"
          >
            {founder.badges.map((badge) => (
              <div
                key={badge}
                className="glass-panel flex items-center gap-3 rounded-2xl px-4 py-3"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-red-400/30 bg-red-500/12 text-red-300">
                  <Check className="h-4 w-4" />
                </span>
                <span className="text-sm font-semibold text-white">{badge}</span>
              </div>
            ))}
          </motion.div>

          <motion.div
            variants={textReveal}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="mt-10"
          >
            <div className="relative inline-block pb-3 pr-4">
              <p className="font-serif text-4xl italic leading-none text-white sm:text-5xl">
                {founder.name}
              </p>
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.9, delay: 0.35, ease: "easeOut" }}
                className="absolute bottom-0 left-1 h-px w-full origin-left bg-gradient-to-r from-red-400 via-red-200 to-transparent"
              />
            </div>
            <p className="mt-3 text-sm font-semibold uppercase tracking-[0.28em] text-gray-400">
              {founder.role}
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 28 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="order-1 mx-auto w-full max-w-[430px] lg:order-2 lg:max-w-[520px]"
        >
          <div className="relative">
            <motion.div
              aria-hidden="true"
              animate={{ opacity: [0.22, 0.44, 0.22], scale: [1, 1.05, 1] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-8 rounded-full bg-red-500/30 blur-[95px]"
            />
            <div className="absolute -left-5 top-14 h-3 w-3 rounded-full bg-red-300/70 shadow-[0_0_28px_rgba(252,165,165,0.9)]" />
            <div className="absolute right-7 top-5 h-2 w-2 rounded-full bg-orange-200/70 shadow-[0_0_24px_rgba(254,215,170,0.85)]" />
            <div className="absolute bottom-16 right-0 h-2.5 w-2.5 rounded-full bg-red-400/70 shadow-[0_0_26px_rgba(248,113,113,0.85)]" />

            <motion.div
              style={{ x: portraitX, y: portraitY }}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative overflow-hidden rounded-[42%_58%_48%_52%/34%_35%_65%_66%] border-2 border-red-300/75 bg-white/8 p-2 shadow-[0_35px_110px_rgba(239,68,68,0.22)] backdrop-blur-xl"
            >
              <div className="overflow-hidden rounded-[40%_60%_48%_52%/34%_35%_65%_66%] bg-black">
                <img
                  src={founder.image}
                  alt={founder.name}
                  loading="lazy"
                  decoding="async"
                  className="h-[420px] w-full object-cover object-center transition duration-500 hover:scale-[1.03] sm:h-[560px] lg:h-[640px]"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, delay: 0.25 }}
              className="glass-panel absolute -bottom-5 left-4 right-4 rounded-2xl px-5 py-4 text-center sm:left-10 sm:right-10"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-red-300">
                Pixel Prodigy
              </p>
              <p className="mt-1 text-sm text-gray-300">
                Founder-led creative strategy
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
