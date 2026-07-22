import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import founder from "../data/founder";
import FounderBadge from "./FounderBadge";

export default function Founder() {
  return (
    <section id="founder" className="relative overflow-hidden bg-[#080808] px-6 py-20 md:px-10 md:py-24 xl:px-24 xl:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(239,68,68,0.16),_transparent_34%),radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.05),_transparent_24%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.03)_0%,transparent_30%,transparent_70%,rgba(255,255,255,0.025)_100%)]" />

      <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-red-500/20 via-transparent to-white/10 blur-3xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/8 p-3 shadow-[0_25px_80px_rgba(0,0,0,0.24)] backdrop-blur-xl">
            <img
              src={founder.image}
              alt={founder.name}
              loading="lazy"
              decoding="async"
              className="h-[360px] w-full rounded-[1.5rem] object-cover object-center transition duration-500 hover:scale-105 sm:h-[460px] lg:h-[520px]"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.08 }}
          className="rounded-[2rem] border border-white/10 bg-white/8 p-8 shadow-[0_25px_80px_rgba(0,0,0,0.2)] backdrop-blur-xl sm:p-10"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-red-500">
            Meet the Founder
          </p>
          <h2 className="mt-4 text-4xl font-black leading-tight text-white sm:text-5xl">
            Hi, I&apos;m {founder.name}
          </h2>
          <p className="mt-3 text-sm font-medium uppercase tracking-[0.24em] text-gray-400">
            {founder.role}
          </p>

          <p className="mt-8 text-base leading-8 text-gray-300">
            {founder.story}
          </p>

          <div className="mt-8 rounded-[1.5rem] border border-red-500/20 bg-red-500/10 p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-red-300">Vision</p>
            <p className="mt-3 text-lg leading-8 text-white">{founder.vision}</p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {founder.badges.map((badge) => (
              <FounderBadge key={badge} label={badge} />
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {founder.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel={social.href.startsWith("http") ? "noreferrer" : undefined}
                className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white/20"
              >
                {social.label}
              </a>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3 text-sm text-gray-300">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-red-500/20 bg-red-500/10 text-red-300">
                <Mail className="h-4 w-4" />
              </div>
              <span>hello@pixelprodigy.com</span>
            </div>

            <a
              href="mailto:hello@pixelprodigy.com"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-linear-to-r from-red-500 via-red-600 to-rose-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_16px_40px_rgba(239,68,68,0.28)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(239,68,68,0.35)]"
            >
              Let&apos;s Build Something Great
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
