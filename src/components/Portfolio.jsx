import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import portfolioData from "../data/portfolio";
import PortfolioCard from "./PortfolioCard";
import PortfolioFilter from "./PortfolioFilter";
import PortfolioModal from "./PortfolioModal";

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = useMemo(() => {
    const unique = [...new Set(portfolioData.map((project) => project.category))];
    return unique;
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return portfolioData;
    return portfolioData.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="portfolio" className="relative overflow-hidden bg-[#080808] px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(239,68,68,0.12),_transparent_34%),radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.05),_transparent_24%)]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-red-500">
            Portfolio
          </p>
          <h2 className="mt-4 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-[3.25rem]">
            Selected Work That Moves Brands Forward
          </h2>
          <p className="mt-6 text-base leading-8 text-gray-300 sm:text-lg">
            A curated collection of premium campaigns, launches, and digital experiences engineered for impact.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-10"
        >
          <PortfolioFilter
            categories={categories}
            activeCategory={activeCategory}
            onFilterChange={setActiveCategory}
          />
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3"
          >
            {filteredProjects.map((project) => (
              <PortfolioCard key={project.id} project={project} onOpen={setSelectedProject} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <PortfolioModal isOpen={Boolean(selectedProject)} project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
