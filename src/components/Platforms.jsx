import { motion } from "framer-motion";
import tools from "../data/tools";
import ToolCard from "./ToolCard";

export default function Platforms() {
  return (
    <section id="platforms" className="relative overflow-hidden bg-[#080808] px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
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
            Platforms & Tools
          </p>
          <h2 className="mt-4 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-[3.25rem]">
            The modern stack behind premium brand growth.
          </h2>
          <p className="mt-6 text-base leading-8 text-gray-300 sm:text-lg">
            Pixel Prodigy blends strategic platforms, creative tools, and smart AI support to produce polished execution at every stage.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {tools.map((tool, index) => (
            <ToolCard key={tool.id} tool={tool} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
