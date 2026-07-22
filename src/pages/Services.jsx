import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Check,
  Layers,
  Megaphone,
  PenTool,
  Rocket,
  Sparkles,
  Target,
} from "lucide-react";
import Services from "../components/Services";
import collage1 from "../assets/images/collage-1.png";

const outcomes = [
  {
    title: "Strategy",
    icon: Target,
    description: "Clear positioning, audience direction, campaign planning, and priorities before execution begins.",
  },
  {
    title: "Design",
    icon: Sparkles,
    description: "Premium visuals, brand-consistent creatives, layouts, and digital assets built for attention.",
  },
  {
    title: "Content Creation",
    icon: PenTool,
    description: "Captions, content pillars, reels concepts, launch content, and storytelling systems.",
  },
  {
    title: "Optimization",
    icon: BarChart3,
    description: "Continuous review of performance, creative testing, audience learning, and campaign refinement.",
  },
  {
    title: "Reporting",
    icon: Layers,
    description: "Simple reporting that explains what worked, what changed, and what we should do next.",
  },
];

const engagementModels = [
  {
    name: "Starter",
    description: "For early-stage brands that need a sharper digital foundation and consistent monthly execution.",
    included: ["Brand and social audit", "Monthly content plan", "Core creative assets", "Basic reporting"],
  },
  {
    name: "Growth",
    description: "For brands ready to scale content, campaigns, and conversion-focused digital presence.",
    included: ["Content strategy", "Social media management", "Performance campaign support", "Monthly optimization calls"],
    featured: true,
  },
  {
    name: "Enterprise",
    description: "For established teams that need deeper strategy, multi-channel execution, and launch support.",
    included: ["Full-funnel growth strategy", "Website and landing page support", "Advanced reporting", "Priority creative direction"],
  },
];

const serviceFaqs = [
  {
    id: "social-frequency",
    question: "How often do you post on social media?",
    answer:
      "Posting frequency depends on your goals and package. Most brands work best with a planned monthly calendar that balances static posts, reels, stories, campaign content, and reporting.",
  },
  {
    id: "reels",
    question: "Do you create reels and short-form videos?",
    answer:
      "Yes. We help with concepts, scripting, creative direction, editing support, captions, and publishing plans for reels and short-form content.",
  },
  {
    id: "meta-ads",
    question: "Do you manage Meta Ads?",
    answer:
      "Yes. We can plan, launch, monitor, and optimize Meta Ads campaigns across Facebook and Instagram with reporting focused on the metrics that matter.",
  },
  {
    id: "websites",
    question: "Do you build websites and landing pages?",
    answer:
      "Yes. Pixel Prodigy builds premium websites and landing pages designed around brand clarity, conversion flow, responsive design, and launch readiness.",
  },
  {
    id: "seo-timeline",
    question: "How long does SEO or organic growth take?",
    answer:
      "Organic growth usually compounds over months, not days. We focus on a consistent content and optimization system so your visibility improves steadily and sustainably.",
  },
  {
    id: "reporting",
    question: "Will I receive reports?",
    answer:
      "Yes. We provide clear reports with performance highlights, learning, next steps, and practical recommendations so you understand where growth is coming from.",
  },
];

function SectionHeader({ eyebrow, title, description }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7 }}
      className="mx-auto max-w-3xl text-center"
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

export default function ServicesPage() {
  return (
    <>
      <section className="relative min-h-screen overflow-hidden bg-[#080808] px-4 pb-20 pt-32 text-white sm:px-6 lg:px-8 lg:pb-28 lg:pt-40">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(239,68,68,0.2),_transparent_34%),radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.08),_transparent_24%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.035)_0%,transparent_30%,transparent_70%,rgba(255,255,255,0.025)_100%)]" />

        <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
          >
            <p className="text-sm font-semibold uppercase tracking-[0.4em] text-red-500">
              Services
            </p>
            <h1 className="mt-6 max-w-4xl text-5xl font-black leading-[1.02] text-white sm:text-6xl lg:text-7xl">
              Digital Marketing Services Designed for Business Growth.
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-gray-300 sm:text-lg">
              Pixel Prodigy brings strategy, design, content, websites, and performance marketing together so your brand looks premium and grows with purpose.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-linear-to-r from-red-500 via-red-600 to-rose-600 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_18px_45px_rgba(239,68,68,0.3)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(239,68,68,0.4)]"
              >
                Get Free Consultation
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
                alt="Pixel Prodigy service work collage"
                fetchPriority="high"
                decoding="async"
                className="h-[560px] w-full rounded-[2.4rem] object-cover object-center"
              />
            </div>
            <div className="absolute -bottom-6 left-6 right-6 rounded-[1.5rem] border border-white/10 bg-black/70 p-5 shadow-[0_25px_70px_rgba(0,0,0,0.35)] backdrop-blur-xl">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-red-300">
                Strategy + Creative + Performance
              </p>
              <p className="mt-2 text-sm leading-6 text-gray-300">
                One connected service system for awareness, trust, leads, and long-term brand growth.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <Services />

      <section className="relative overflow-hidden bg-[#080808] px-4 py-24 text-white sm:px-6 lg:px-8 lg:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(239,68,68,0.15),_transparent_34%),radial-gradient(circle_at_bottom_left,_rgba(255,255,255,0.06),_transparent_24%)]" />

        <div className="relative mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="What You Get"
            title="A complete growth system, not isolated tasks."
            description="Every service engagement is built around the same practical foundation: strategy, design, content, optimization, and reporting."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-5">
            {outcomes.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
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
            })}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#080808] px-4 py-24 text-white sm:px-6 lg:px-8 lg:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(239,68,68,0.16),_transparent_34%),radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.05),_transparent_24%)]" />

        <div className="relative mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Engagement Models"
            title="Choose the support level that fits your next stage."
            description="No public pricing here, because every brand needs a slightly different mix. These models make it easier to choose the right starting point."
          />

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {engagementModels.map((model, index) => (
              <motion.article
                key={model.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className={`relative overflow-hidden rounded-[2rem] border p-7 shadow-[0_25px_80px_rgba(0,0,0,0.22)] backdrop-blur-xl ${
                  model.featured
                    ? "border-red-400/45 bg-red-500/12"
                    : "border-white/10 bg-white/8"
                }`}
              >
                {model.featured && (
                  <div className="mb-5 inline-flex rounded-full border border-red-400/35 bg-red-500/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-red-200">
                    Most Popular
                  </div>
                )}
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-red-500/20 bg-red-500/10 text-red-300">
                  <Megaphone className="h-5 w-5" />
                </div>
                <h3 className="mt-6 text-2xl font-black text-white">{model.name}</h3>
                <p className="mt-4 text-sm leading-7 text-gray-300">{model.description}</p>

                <div className="mt-7 space-y-3">
                  {model.included.map((item) => (
                    <div key={item} className="flex items-start gap-3 text-sm text-gray-300">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-500/15 text-red-300">
                        <Check size={12} />
                      </span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#080808] px-4 py-24 text-white sm:px-6 lg:px-8 lg:py-32">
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
            Ready to Grow Your Brand?
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-300 sm:text-lg">
            Tell us where your brand is now and where you want it to go. We will recommend the service path that gives you the strongest next move.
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
