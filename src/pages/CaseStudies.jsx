import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, BarChart3, BriefcaseBusiness, MessageSquareText, Rocket, TrendingUp } from "lucide-react";
import CaseStudies from "../components/CaseStudies";
import Results from "../components/Results";
import Testimonials from "../components/Testimonials";
import collage1 from "../assets/images/Food & Hospitality/3.png";

const growthMetrics = [
  {
    label: "Projects Delivered",
    value: "150+",
    icon: BriefcaseBusiness,
    description: "Campaigns, content systems, websites, and launches built with strategy-first execution.",
  },
  {
    label: "Client Growth",
    value: "3x",
    icon: TrendingUp,
    description: "Typical growth patterns from stronger creative direction and better campaign systems.",
  },
  {
    label: "Organic Reach",
    value: "10M+",
    icon: BarChart3,
    description: "Reach generated through social storytelling, reels, content planning, and optimization.",
  },
  {
    label: "Lead Generation",
    value: "500+",
    icon: MessageSquareText,
    description: "Inquiries and qualified conversations supported through campaigns and conversion paths.",
  },
];

export default function CaseStudiesPage() {
  return (
    <>
      <section className="relative min-h-screen overflow-hidden bg-[#080808] px-6 pb-20 pt-32 text-white md:px-10 lg:pb-28 lg:pt-40 xl:px-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(239,68,68,0.2),_transparent_34%),radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.08),_transparent_24%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.035)_0%,transparent_30%,transparent_70%,rgba(255,255,255,0.025)_100%)]" />

        <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-red-500 sm:text-sm sm:tracking-[0.4em]">
              Case Studies
            </p>
            <h1 className="mt-6 max-w-4xl text-[clamp(2.6rem,13vw,4rem)] font-black leading-[1.04] text-white sm:text-6xl lg:text-7xl">
              Real Strategies. Real Growth. Real Results.
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-gray-300 sm:text-lg">
              Explore how Pixel Prodigy helps brands solve marketing challenges and achieve measurable business growth.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/portfolio"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-linear-to-r from-red-500 via-red-600 to-rose-600 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_18px_45px_rgba(239,68,68,0.3)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(239,68,68,0.4)]"
              >
                View Portfolio
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/15 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-black"
              >
                Book Consultation
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: "easeOut" }}
            className="relative"
          >
            <div className="absolute inset-0 rounded-[3rem] bg-red-500/20 blur-3xl" />
            <div className="relative overflow-hidden rounded-[3rem] border border-white/10 bg-white/8 p-3 shadow-[0_40px_120px_rgba(239,68,68,0.18)] backdrop-blur-xl">
              <img
                src={collage1}
                alt="Pixel Prodigy case study collage"
                fetchPriority="high"
                decoding="async"
                className="h-[360px] w-full rounded-[2rem] object-cover object-center sm:h-[460px] lg:h-[560px] lg:rounded-[2.4rem]"
              />
            </div>
            <div className="absolute -bottom-6 left-6 right-6 rounded-[1.5rem] border border-white/10 bg-black/70 p-5 shadow-[0_25px_70px_rgba(0,0,0,0.35)] backdrop-blur-xl">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-red-300">
                Challenge. Strategy. Execution. Results.
              </p>
              <p className="mt-2 text-sm leading-6 text-gray-300">
                Built for clients who want to understand how the work translates into business momentum.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <CaseStudies />

      <section className="relative overflow-hidden bg-[#080808] px-6 py-20 text-white md:px-10 md:py-24 xl:px-24 xl:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(239,68,68,0.16),_transparent_34%),radial-gradient(circle_at_bottom_left,_rgba(255,255,255,0.05),_transparent_24%)]" />

        <div className="relative mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="mx-auto max-w-3xl text-center"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-red-500">
              Growth Metrics
            </p>
            <h2 className="mt-4 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-[3.25rem]">
              Business impact that goes beyond visuals.
            </h2>
            <p className="mt-6 text-base leading-8 text-gray-300 sm:text-lg">
              Our strongest work connects creative quality with practical business outcomes: visibility, inquiries, engagement, and trust.
            </p>
          </motion.div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {growthMetrics.map((metric, index) => {
              const Icon = metric.icon;

              return (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: index * 0.06 }}
                  className="rounded-[1.75rem] border border-white/10 bg-white/8 p-6 shadow-[0_25px_80px_rgba(0,0,0,0.2)] backdrop-blur-xl"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-red-500/20 bg-red-500/10 text-red-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="mt-6 text-4xl font-black text-white">{metric.value}</p>
                  <h3 className="mt-3 text-lg font-bold text-white">{metric.label}</h3>
                  <p className="mt-4 text-sm leading-7 text-gray-300">{metric.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <Results />
      <Testimonials />

      <section className="relative overflow-hidden bg-[#080808] px-6 py-20 text-white md:px-10 md:py-24 xl:px-24 xl:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(239,68,68,0.2),_transparent_38%),linear-gradient(135deg,_#080808_0%,_#101010_100%)]" />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto max-w-5xl rounded-[2.5rem] border border-white/10 bg-white/8 px-6 py-12 text-center shadow-[0_30px_100px_rgba(0,0,0,0.3)] backdrop-blur-xl sm:px-10 lg:px-16 lg:py-16"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-red-500/30 bg-red-500/15 text-red-300">
            <Rocket className="h-6 w-6" />
          </div>
          <h2 className="mt-6 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-[3.25rem]">
            Let&apos;s Make Your Brand Our Next Success Story.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-300 sm:text-lg">
            Bring us the challenge. We will help shape the strategy, execute the plan, and build a growth story worth sharing.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-linear-to-r from-red-500 via-red-600 to-rose-600 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_18px_45px_rgba(239,68,68,0.3)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(239,68,68,0.4)]"
            >
              Book Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-black"
            >
              Contact Us
            </Link>
          </div>
        </motion.div>
      </section>
    </>
  );
}
