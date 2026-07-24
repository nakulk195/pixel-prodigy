import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Typewriter } from "react-simple-typewriter";
import { ArrowRight, Rocket, Star } from "lucide-react";
import heroVideo from "../assets/videos/hero-video.mp4";

const stats = [
  { value: "150+", label: "Projects Delivered" },
  { value: "50+", label: "Happy Clients" },
  { value: "4+", label: "Years Experience" },
  { value: "10M+", label: "Organic Reach" },
];

const floatingCards = [
  {
    icon: Star,
    title: "4.9/5 Rating",
    subtitle: "Trusted by growing brands",
    position: "left-4 top-24 sm:left-8 md:left-12 lg:left-16",
  },
  {
    icon: Rocket,
    title: "150+ Projects",
    subtitle: "Delivered Successfully",
    position: "right-4 bottom-32 sm:right-8 md:right-12 lg:right-16",
  },
];

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[100svh] overflow-hidden bg-[#090909]">
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="hero-video absolute inset-0 h-full w-full object-cover"
      >
        <source src={heroVideo} type="video/mp4" />
      </video>

      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.38, 0.62, 0.38], scale: [1, 1.05, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-20 top-12 h-80 w-80 rounded-full bg-red-500/25 blur-[120px]"
      />
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.22, 0.45, 0.22], y: [0, -24, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[-7rem] top-1/3 h-96 w-96 rounded-full bg-orange-500/18 blur-[130px]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(0,0,0,0.9)_0%,rgba(0,0,0,0.52)_45%,rgba(0,0,0,0.86)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(9,9,9,0.25)_44%,rgba(9,9,9,0.82)_100%)]" />

      <div className="relative z-10 flex min-h-[100svh] items-center justify-center px-5 md:px-10 xl:px-24">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-center pb-20 pt-28 text-center sm:py-28 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mb-7 inline-flex max-w-full items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-medium text-white/90 shadow-[0_10px_40px_rgba(0,0,0,0.26)] backdrop-blur-xl sm:text-sm"
          >
            <Rocket className="h-4 w-4 text-red-300" />
            Trusted by 50+ Growing Brands
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-red-300 sm:text-sm sm:tracking-[0.35em]"
          >
            PIXEL PRODIGY
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative max-w-5xl text-[clamp(2.35rem,12vw,4.45rem)] font-black leading-[1.02] text-white sm:text-6xl lg:text-7xl xl:text-[5.4rem]"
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
              className="absolute -bottom-4 -left-12 h-56 w-56 rounded-full bg-orange-900/30 blur-[130px]"
            />
            <span className="relative z-10">We Build</span>
            <br />
            <span className="relative z-10">Digital Experiences</span>
            <span className="premium-gradient-text relative z-10 block">That Convert.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7, ease: "easeOut" }}
            className="mt-8 min-h-16 max-w-full text-lg font-semibold leading-tight text-red-300 sm:min-h-10 sm:text-2xl lg:text-3xl"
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
            className="mx-auto mt-7 max-w-3xl text-sm leading-7 text-gray-200 sm:text-lg sm:leading-8 lg:max-w-175"
          >
            Helping ambitious brands grow through strategic branding, premium
            content creation, high-converting websites, performance marketing,
            and social media strategies that generate real business results.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.7, ease: "easeOut" }}
            className="mt-10 flex w-full flex-col items-center justify-center gap-4 sm:mt-12 sm:w-auto sm:flex-row"
          >
            <Link to="/portfolio" className="group inline-flex min-h-12 w-full items-center justify-center rounded-full bg-linear-to-r from-red-500 via-red-600 to-orange-500 px-8 py-4 text-base font-semibold text-white shadow-[0_18px_45px_rgba(239,68,68,0.35)] transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.03] hover:shadow-[0_25px_70px_rgba(239,68,68,0.5)] sm:w-auto sm:px-10 sm:text-lg">
              Explore Portfolio
              <ArrowRight className="ml-2 inline h-4 w-4 transition group-hover:translate-x-1" />
            </Link>

            <Link to="/contact" className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-white/80 bg-white/10 px-8 py-4 text-base font-semibold text-white backdrop-blur-xl transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.03] hover:bg-white hover:text-black sm:w-auto sm:px-10 sm:text-lg">
              Start Your Project
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.7, ease: "easeOut" }}
            className="mt-12 grid w-full max-w-5xl grid-cols-2 gap-3 sm:gap-4 lg:mt-20 lg:grid-cols-4"
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="group glass-panel rounded-2xl px-3 py-5 transition-all duration-300 ease-out hover:-translate-y-2 hover:border-red-400/70 sm:px-5 sm:py-6"
              >
                <h2 className="text-2xl font-bold text-red-300 sm:text-4xl">
                  {stat.value}
                </h2>
                <p className="mt-2 text-xs text-gray-300 sm:text-base">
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
            className={`absolute ${card.position} glass-panel hidden rounded-2xl px-4 py-3 sm:block sm:px-5 sm:py-4`}
          >
            <div className="flex items-center gap-3 text-left">
              <card.icon className="h-5 w-5 text-red-300 sm:h-6 sm:w-6" />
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

          <div className="flex h-12 w-7 justify-center rounded-full border-2 border-white/80">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="mt-2 h-3 w-1 rounded-full bg-white"
            />
          </div>
        </div>
      </motion.div>

      <div className="section-divider" />
    </section>
  );
}
