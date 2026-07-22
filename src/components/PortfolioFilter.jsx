import { motion } from "framer-motion";

export default function PortfolioFilter({ categories, activeCategory, onFilterChange }) {
  const allCategories = ["All", ...categories];

  return (
    <div className="flex flex-wrap justify-center gap-3">
      {allCategories.map((category) => (
        <motion.button
          key={category}
          layout
          whileTap={{ scale: 0.96 }}
          onClick={() => onFilterChange(category)}
          className={`relative overflow-hidden rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300 ${
            activeCategory === category
              ? "border-red-500/50 bg-red-500/15 text-red-300 shadow-[0_10px_30px_rgba(239,68,68,0.18)]"
              : "border-white/10 bg-white/5 text-gray-300 hover:border-white/25 hover:bg-white/10"
          }`}
        >
          {activeCategory === category && (
            <motion.span
              layoutId="portfolio-active-filter"
              className="absolute inset-0 bg-red-500/10"
              transition={{ type: "spring", stiffness: 420, damping: 34 }}
            />
          )}
          <span className="relative z-10">
          {category}
          </span>
        </motion.button>
      ))}
    </div>
  );
}
