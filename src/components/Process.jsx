import { motion } from "framer-motion";
import processSteps from "../data/process";
import ProcessCard from "./ProcessCard";

export default function Process() {
  return (
    <section id="process" className="relative overflow-hidden bg-[#080808] px-6 py-20 md:px-10 md:py-24 xl:px-24 xl:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(239,68,68,0.16),_transparent_34%),radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.05),_transparent_24%)]" />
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
            Our Process
          </p>
          <h2 className="mt-4 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-[3.25rem]">
            From discovery to growth, every project follows a proven framework.
          </h2>
          <p className="mt-6 text-base leading-8 text-gray-300 sm:text-lg">
            A clear, strategic path that takes your brand from understanding to measurable momentum.
          </p>
        </motion.div>

        <div className="relative mt-16 hidden lg:block">
          <div className="absolute left-[8.333%] right-[8.333%] top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-red-400/40 to-transparent" />
          <div className="grid grid-cols-5 gap-4">
            {processSteps.map((step, index) => (
              <ProcessCard key={step.id} step={step} index={index} />
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:hidden">
          {processSteps.map((step, index) => (
            <ProcessCard key={step.id} step={step} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-16 flex flex-col items-center justify-center gap-4 rounded-[2rem] border border-white/10 bg-white/8 px-6 py-8 text-center shadow-[0_20px_60px_rgba(0,0,0,0.22)] backdrop-blur-xl sm:flex-row sm:justify-between sm:px-8"
        >
          <div>
            <p className="text-lg font-semibold text-white">Ready to grow your business?</p>
            <p className="mt-2 text-sm text-gray-300">Let’s build a smarter, stronger digital presence together.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <button className="min-h-12 rounded-full bg-linear-to-r from-red-500 via-red-600 to-rose-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_16px_40px_rgba(239,68,68,0.28)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(239,68,68,0.35)]">
              Let&apos;s Talk
            </button>
            <button className="min-h-12 rounded-full border border-white/15 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-black">
              View Portfolio
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
