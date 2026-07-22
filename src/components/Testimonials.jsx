import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import testimonials from "../data/testimonials";
import TestimonialCarousel from "./TestimonialCarousel";

export default function Testimonials({ ctaLabel, ctaHref = "/case-studies" }) {
  return (
    <section id="testimonials" className="relative overflow-hidden bg-[#080808] px-6 py-20 md:px-10 md:py-24 xl:px-24 xl:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(239,68,68,0.18),_transparent_34%),radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.06),_transparent_24%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.03)_0%,transparent_30%,transparent_70%,rgba(255,255,255,0.025)_100%)]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-red-500">
            Testimonials & Success Stories
          </p>
          <h2 className="mt-4 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-[3.25rem]">
            Trusted outcomes from brands that wanted to feel unmistakably premium.
          </h2>
          <p className="mt-6 text-base leading-8 text-gray-300 sm:text-lg">
            From hospitality launches to lifestyle growth, these partnerships reflect the clarity, strategy, and momentum Pixel Prodigy brings to every engagement.
          </p>
        </motion.div>

        <TestimonialCarousel testimonials={testimonials} />

        {ctaLabel && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="mt-10 flex justify-center"
          >
            <Link
              to={ctaHref}
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/15 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-black"
            >
              {ctaLabel}
            </Link>
          </motion.div>
        )}
      </div>
    </section>
  );
}
