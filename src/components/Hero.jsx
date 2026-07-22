import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import heroVideo from "../assets/videos/hero-video.mp4";

const stats = [
  { value: "150+", label: "Projects Delivered" },
  { value: "50+", label: "Happy Clients" },
  { value: "4+", label: "Years Experience" },
  { value: "10M+", label: "Organic Reach" },
];

const floatingCards = [
  {
    icon: "⭐",
    title: "4.9/5 Rating",
    subtitle: "Trusted by growing brands",
    position: "left-4 top-20 sm:left-8 md:left-12 lg:left-16",
  },
  {
    icon: "🚀",
    title: "150+ Projects",
    subtitle: "Delivered Successfully",
    position: "right-4 bottom-28 sm:right-8 md:right-12 lg:right-16",
  },
];

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden">
      {/* ================= Background Video ================= */}

      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src={heroVideo} type="video/mp4" />
      </video>

      {/* ================= Dark Overlay ================= */}

      <div className="absolute inset-0 bg-linear-to-br from-black/85 via-black/60 to-black/80"></div>

      {/* ================= Hero Content ================= */}

      <div className="relative z-10 flex min-h-screen items-center justify-center px-6 md:px-10 xl:px-24">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-center py-28 text-center sm:py-28 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mb-8 inline-flex max-w-full items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white/90 shadow-[0_10px_40px_rgba(0,0,0,0.2)] backdrop-blur-xl sm:text-base"
          >
            <span className="text-base">🚀</span>
            Trusted by 50+ Growing Brands
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="mb-6 text-xs font-semibold uppercase tracking-[0.28em] text-red-500 sm:text-base sm:tracking-[0.35em]"
          >
            PIXEL PRODIGY
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative max-w-5xl text-[clamp(2.6rem,14vw,4.5rem)] font-black leading-[0.98] text-white sm:text-6xl lg:text-7xl xl:text-[5.4rem]"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 0.2, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="absolute -right-16 -top-8 h-56 w-56 rounded-full bg-red-500/20 blur-[120px]"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 0.22, scale: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="absolute -bottom-4 -left-12 h-56 w-56 rounded-full bg-red-950/40 blur-[130px]"
            />
            <span className="relative z-10">We Build</span>
            <br />
            <span className="relative z-10">Digital Experiences</span>
            <span className="relative z-10 block text-red-500">That Convert.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7, ease: "easeOut" }}
            className="mt-10 min-h-16 text-xl font-semibold leading-tight text-red-400 sm:min-h-10 sm:text-2xl lg:text-3xl"
          >
            <Typewriter
              words={[
                "Social Media Marketing",
                "Brand Identity",
                "Performance Marketing",
                "Website Development",
                "Content Creation",
                "Food & Hospitality Marketing",
              ]}
              loop={0}
              cursor
              cursorStyle="|"
              typeSpeed={70}
              deleteSpeed={45}
              delaySpeed={1800}
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7, ease: "easeOut" }}
            className="mx-auto mt-8 max-w-3xl text-base leading-8 text-gray-300 sm:text-lg lg:max-w-175"
          >
            Helping ambitious brands grow through strategic branding, premium
            content creation, high-converting websites, performance marketing,
            and social media strategies that generate real business results.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.7, ease: "easeOut" }}
            className="mt-14 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row"
          >
            <button className="min-h-12 w-full rounded-full bg-linear-to-r from-red-500 via-red-600 to-rose-600 px-8 py-4 text-base font-semibold text-white shadow-[0_18px_45px_rgba(239,68,68,0.35)] transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.03] hover:shadow-[0_25px_70px_rgba(239,68,68,0.5)] sm:w-auto sm:px-10 sm:text-lg">
              Explore Portfolio
            </button>

            <button className="min-h-12 w-full rounded-full border border-white/80 bg-white/10 px-8 py-4 text-base font-semibold text-white backdrop-blur-xl transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.03] hover:bg-white hover:text-black sm:w-auto sm:px-10 sm:text-lg">
              Start Your Project
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.7, ease: "easeOut" }}
            className="mt-16 grid w-full max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4"
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="group rounded-2xl border border-white/15 bg-white/10 px-5 py-6 shadow-[0_10px_40px_rgba(0,0,0,0.2)] backdrop-blur-xl transition-all duration-300 ease-out hover:-translate-y-2 hover:border-red-400/70 hover:bg-white/15"
              >
                <h2 className="text-3xl font-bold text-red-500 sm:text-4xl">
                  {stat.value}
                </h2>
                <p className="mt-2 text-sm text-gray-300 sm:text-base">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 z-10">
        {floatingCards.map((card, index) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 30 }}
            animate={{
              opacity: 1,
              y: [0, -10, 0],
              rotate: [0, 2, 0],
            }}
            transition={{
              delay: 0.3 + index * 0.15,
              duration: 4.2 + index,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            }}
            whileHover={{ y: -8, rotate: 2, scale: 1.02 }}
            className={`absolute ${card.position} hidden rounded-2xl border border-white/20 bg-white/10 px-4 py-3 shadow-[0_18px_45px_rgba(0,0,0,0.22)] backdrop-blur-xl sm:block sm:px-5 sm:py-4`}
          >
            <div className="flex items-center gap-3 text-left">
              <span className="text-xl sm:text-2xl">{card.icon}</span>
              <div>
                <p className="text-sm font-semibold text-white sm:text-base">
                  {card.title}
                </p>
                <p className="text-xs text-gray-300 sm:text-sm">
                  {card.subtitle}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Scroll Indicator */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 sm:block"
      >
        <div className="flex flex-col items-center">
          <span className="mb-3 text-xs uppercase tracking-[5px] text-gray-300">
            Scroll
          </span>

          <div className="flex h-12 w-7 justify-center rounded-full border-2 border-white">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="mt-2 h-3 w-1 rounded-full bg-white"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
