import { motion } from "framer-motion";
import testimonials from "../data/testimonials";
import TestimonialCarousel from "./TestimonialCarousel";

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative overflow-hidden bg-[#080808] px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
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
      </div>
    </section>
  );
}
