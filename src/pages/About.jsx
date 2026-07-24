import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Eye,
  Handshake,
  Lightbulb,
  MessageCircle,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Zap,
} from "lucide-react";
import collage1 from "../assets/images/Food & Hospitality/1.png";
import collage2 from "../assets/images/Fashion & Lifestyle/1.png";

const missionVision = [
  {
    title: "Mission",
    icon: Target,
    description:
      "Help ambitious brands grow through sharp creative direction, strategic marketing, and measurable digital execution.",
  },
  {
    title: "Vision",
    icon: Eye,
    description:
      "Become one of India's most trusted creative digital agencies for brands that want to look premium and grow with clarity.",
  },
];

const values = [
  {
    title: "Creativity",
    icon: Sparkles,
    description: "We build distinctive ideas that help brands stand out, feel memorable, and connect with the right audience.",
  },
  {
    title: "Innovation",
    icon: Zap,
    description: "We use modern tools, content systems, and digital thinking to keep every brand ready for what comes next.",
  },
  {
    title: "Transparency",
    icon: ShieldCheck,
    description: "We keep communication clear, timelines visible, and decisions grounded in what the business actually needs.",
  },
  {
    title: "Results Driven",
    icon: TrendingUp,
    description: "Every design choice, campaign, and content plan is shaped around growth, reach, and measurable impact.",
  },
];

const reasons = [
  {
    title: "Strategy First",
    icon: Lightbulb,
    description: "Every project begins with audience, positioning, and business goals before visuals or campaigns are created.",
  },
  {
    title: "Creative Excellence",
    icon: Sparkles,
    description: "Premium visuals, strong storytelling, and polished execution help your brand feel sharper everywhere it appears.",
  },
  {
    title: "Performance Marketing",
    icon: BarChart3,
    description: "Campaigns are planned to convert, measured carefully, and improved with practical growth insights.",
  },
  {
    title: "Fast Communication",
    icon: MessageCircle,
    description: "You get responsive updates, clear next steps, and a team that treats momentum like part of the work.",
  },
  {
    title: "Transparent Reporting",
    icon: BadgeCheck,
    description: "Reports focus on the numbers that matter, so you always understand what is working and what improves next.",
  },
  {
    title: "Long-Term Partnership",
    icon: Handshake,
    description: "Pixel Prodigy is built to support brands beyond one campaign, with systems that compound over time.",
  },
];

function SectionHeader({ eyebrow, title, description, center = true }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7 }}
      className={`${center ? "mx-auto text-center" : ""} max-w-3xl`}
    >
      <p className="text-sm font-semibold uppercase tracking-[0.35em] text-red-500">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-[3.25rem]">
        {title}
      </h2>
      <p className="mt-6 text-base leading-8 text-gray-300 sm:text-lg">
        {description}
      </p>
    </motion.div>
  );
}

function GlassCard({ item, index }) {
  const Icon = item.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.06 }}
      className="group rounded-[1.75rem] border border-white/10 bg-white/8 p-6 shadow-[0_25px_80px_rgba(0,0,0,0.2)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-red-400/40 hover:bg-white/12"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-red-500/20 bg-red-500/10 text-red-300 transition duration-300 group-hover:scale-110 group-hover:bg-red-500 group-hover:text-white">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="mt-6 text-xl font-bold text-white">{item.title}</h3>
      <p className="mt-4 text-sm leading-7 text-gray-300">{item.description}</p>
    </motion.div>
  );
}

export default function AboutPage() {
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
              About Pixel Prodigy
            </p>
            <h1 className="mt-6 max-w-4xl text-[clamp(2.6rem,13vw,4rem)] font-black leading-[1.04] text-white sm:text-6xl lg:text-7xl">
              We Build Brands That People Remember.
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-gray-300 sm:text-lg">
              Pixel Prodigy is a creative digital studio helping brands become clearer, sharper, and more growth-ready through strategy, content, design, and performance marketing.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/portfolio"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-linear-to-r from-red-500 via-red-600 to-rose-600 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_18px_45px_rgba(239,68,68,0.3)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(239,68,68,0.4)]"
              >
                View Our Portfolio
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
                alt="Pixel Prodigy creative work collage"
                fetchPriority="high"
                decoding="async"
                className="h-[360px] w-full rounded-[2rem] object-cover object-center sm:h-[460px] lg:h-[560px] lg:rounded-[2.4rem]"
              />
            </div>
            <div className="absolute -bottom-6 left-6 right-6 rounded-[1.5rem] border border-white/10 bg-black/70 p-5 shadow-[0_25px_70px_rgba(0,0,0,0.35)] backdrop-blur-xl">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-red-300">
                Creative + Strategy + Growth
              </p>
              <p className="mt-2 text-sm leading-6 text-gray-300">
                A focused digital team for brands that want premium visuals and real business momentum.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#080808] px-6 py-20 text-white md:px-10 md:py-24 xl:px-24 xl:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_rgba(255,255,255,0.06),_transparent_25%),radial-gradient(circle_at_top_right,_rgba(239,68,68,0.14),_transparent_34%)]" />

        <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute inset-0 rounded-[2.5rem] bg-red-500/15 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/8 p-3 shadow-[0_30px_90px_rgba(0,0,0,0.28)] backdrop-blur-xl">
              <img
                src={collage2}
                alt="Pixel Prodigy brand storytelling collage"
                loading="lazy"
                decoding="async"
                className="h-[340px] w-full rounded-[2rem] object-cover object-center sm:h-[440px] lg:h-[520px]"
              />
            </div>
          </motion.div>

          <SectionHeader
            eyebrow="Our Story"
            title="Built for brands that need more than pretty posts."
            description="Pixel Prodigy started with a simple belief: strong brands need both creativity and strategy. We help businesses move from scattered content and unclear messaging into a digital presence that looks premium, communicates clearly, and supports measurable growth."
            center={false}
          />
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#080808] px-6 py-20 text-white md:px-10 md:py-24 xl:px-24 xl:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(239,68,68,0.14),_transparent_34%),radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.05),_transparent_24%)]" />

        <div className="relative mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Mission & Vision"
            title="Clear direction, sharper execution."
            description="Our work is guided by long-term brand thinking, practical growth goals, and a commitment to making every digital touchpoint feel intentional."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {missionVision.map((item, index) => (
              <GlassCard key={item.title} item={item} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#080808] px-6 py-20 text-white md:px-10 md:py-24 xl:px-24 xl:py-32">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.03)_0%,transparent_35%,rgba(239,68,68,0.08)_100%)]" />

        <div className="relative mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Core Values"
            title="The standards behind every project."
            description="These values shape how we think, communicate, create, and measure success with every client we partner with."
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {values.map((item, index) => (
              <GlassCard key={item.title} item={item} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#080808] px-6 py-20 text-white md:px-10 md:py-24 xl:px-24 xl:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(239,68,68,0.16),_transparent_34%),radial-gradient(circle_at_bottom_left,_rgba(255,255,255,0.05),_transparent_24%)]" />

        <div className="relative mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Why Choose Pixel Prodigy"
            title="A creative partner built for clarity and momentum."
            description="Clients choose Pixel Prodigy because the work is not just made to look good. It is planned, launched, measured, and refined with purpose."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {reasons.map((item, index) => (
              <GlassCard key={item.title} item={item} index={index} />
            ))}
          </div>
        </div>
      </section>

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
            Let&apos;s Build Something Extraordinary Together.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-300 sm:text-lg">
            Bring us your goals, your ideas, or even a messy starting point. We will help shape it into a brand presence that feels premium and performs with purpose.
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
              to="/portfolio"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-black"
            >
              View Portfolio
            </Link>
          </div>
        </motion.div>
      </section>
    </>
  );
}
