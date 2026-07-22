import { motion } from "framer-motion";
import {
  BadgeCheck,
  BrushCleaning,
  Globe,
  TrendingUp,
  PenTool,
  UtensilsCrossed,
} from "lucide-react";
import ServiceCard from "./ServiceCard";

const services = [
  {
    icon: BadgeCheck,
    title: "Social Media Marketing",
    description: "Strategy-led social campaigns that build awareness, engagement, and conversion momentum.",
    deliverables: ["Content strategy", "Monthly content calendar", "Creative posts and reels", "Analytics and reporting"],
    platforms: "Instagram, Facebook, LinkedIn, YouTube Shorts",
    outcome: "Consistent visibility, stronger engagement, and a clearer brand voice.",
  },
  {
    icon: BrushCleaning,
    title: "Branding",
    description: "Visual identity and brand systems crafted for premium positioning and lasting recognition.",
    deliverables: ["Brand strategy", "Logo direction", "Color and type system", "Launch-ready brand guidelines"],
    platforms: "Adobe Creative Suite, Canva, Figma",
    outcome: "A more memorable identity that feels premium across every touchpoint.",
  },
  {
    icon: Globe,
    title: "Website Development",
    description: "High-performance websites designed to convert visitors into loyal customers.",
    deliverables: ["Website strategy", "Responsive UI design", "Landing pages", "Launch support"],
    platforms: "React, Vite, WordPress, Webflow, Shopify",
    outcome: "A faster, clearer, conversion-focused website built around your goals.",
  },
  {
    icon: TrendingUp,
    title: "Performance Marketing",
    description: "Data-driven growth campaigns tuned for efficient acquisition and high ROI.",
    deliverables: ["Campaign strategy", "Meta ads setup", "Google ads support", "Optimization and reporting"],
    platforms: "Meta Ads, Google Ads, GA4, Search Console",
    outcome: "Better lead quality, smarter spend, and measurable campaign learning.",
  },
  {
    icon: PenTool,
    title: "Content Creation",
    description: "Compelling content that tells your story, elevates your brand, and drives action.",
    deliverables: ["Content pillars", "Post design", "Short-form scripts", "Copywriting and captions"],
    platforms: "Instagram, YouTube, LinkedIn, Canva, Adobe tools",
    outcome: "More polished storytelling that keeps your audience interested and moving.",
  },
  {
    icon: UtensilsCrossed,
    title: "Hospitality Marketing",
    description: "Specialized marketing systems for hospitality brands that need memorable digital presence.",
    deliverables: ["Launch campaigns", "Menu and offer promotion", "Guest-focused content", "Local growth planning"],
    platforms: "Instagram, Google Business Profile, Meta Ads",
    outcome: "Stronger guest awareness, better local recall, and more confident launches.",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-[#080808] px-6 py-20 md:px-10 md:py-24 xl:px-24 xl:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(239,68,68,0.14),_transparent_34%),radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.05),_transparent_24%)]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-red-500">
            Services
          </p>
          <h2 className="mt-4 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-[3.25rem]">
            Everything Your Brand Needs To Grow
          </h2>
          <p className="mt-6 text-base leading-8 text-gray-300 sm:text-lg">
            From strategy to storytelling and conversion-focused execution, we build the
            full digital engine behind premium brands.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <ServiceCard
              key={service.title}
              icon={service.icon}
              title={service.title}
              description={service.description}
              deliverables={service.deliverables}
              platforms={service.platforms}
              outcome={service.outcome}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
