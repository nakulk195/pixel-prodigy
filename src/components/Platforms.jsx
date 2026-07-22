import { motion } from "framer-motion";
import tools from "../data/tools";
import ToolCard from "./ToolCard";

const categories = [
  { name: "Marketing", direction: "left" },
  { name: "Design", direction: "right" },
  { name: "Video", direction: "left" },
  { name: "Development", direction: "right" },
  { name: "Analytics", direction: "left" },
  { name: "AI", direction: "right" }
];

export default function Platforms() {
  return (
    <section id="platforms" className="relative overflow-hidden bg-[#080808] px-6 py-16 md:px-10 xl:px-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(239,68,68,0.18),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(248,113,113,0.12),transparent_20%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.03)_0%,transparent_26%,transparent_74%,rgba(255,255,255,0.02)_100%)]" />
      <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.05),rgba(255,255,255,0.05)_1px,transparent_1px,transparent_24px),repeating-linear-gradient(90deg,rgba(255,255,255,0.04),rgba(255,255,255,0.04)_1px,transparent_1px,transparent_24px)] opacity-10" />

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
          <h2 className="mt-4 text-3xl font-black leading-tight text-white sm:text-4xl lg:text-[3rem]">
            The modern stack behind premium brand growth.
          </h2>
          <p className="mt-5 text-sm leading-7 text-gray-300 sm:text-base">
            Pixel Prodigy blends strategic platforms, creative tools, and smart AI support to produce polished execution at every stage.
          </p>
        </motion.div>

        <div className="mt-10 space-y-5">
          {categories.map((category) => {
            const items = tools.filter((tool) => tool.category === category.name);
            if (!items.length) return null;

            return (
              <div key={category.name} className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-4 shadow-[0_35px_80px_rgba(0,0,0,0.18)] backdrop-blur-xl">
                <div className="mb-4 flex items-center justify-between gap-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.32em] text-red-400">
                    {category.name}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.25em] text-gray-400 sm:text-[11px]">
                    premium tools
                  </span>
                </div>
                <div className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0d0d10]/80 px-2 py-2">
                  <div className={`flex min-w-full items-center gap-3 ${category.direction === "left" ? "animate-marquee-left" : "animate-marquee-right"}`}>
                    {[...items, ...items].map((tool, itemIndex) => (
                      <ToolCard key={`${category.name}-${tool.id}-${itemIndex}`} tool={tool} />
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @keyframes marquee-left { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        @keyframes marquee-right { 0% { transform: translateX(-50%); } 100% { transform: translateX(0); } }
        .animate-marquee-left { animation: marquee-left 26s linear infinite; }
        .animate-marquee-right { animation: marquee-right 26s linear infinite; }
        @media (prefers-reduced-motion: reduce) { .animate-marquee-left, .animate-marquee-right { animation: none; } }
      `}</style>
    </section>
  );
}
