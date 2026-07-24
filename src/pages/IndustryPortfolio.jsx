import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import IndustryGallery from "../components/IndustryGallery";
import { getPortfolioIndustry } from "../data/portfolioIndustries";

export default function IndustryPortfolioPage() {
  const { industrySlug } = useParams();
  const industry = getPortfolioIndustry(industrySlug);

  if (!industry) {
    return <Navigate to="/portfolio" replace />;
  }

  return (
    <>
      <section className="relative overflow-hidden bg-[#080808] px-6 pb-10 pt-32 text-white md:px-10 lg:pt-40 xl:px-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(239,68,68,0.2),_transparent_34%),radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.08),_transparent_24%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.035)_0%,transparent_30%,transparent_70%,rgba(255,255,255,0.025)_100%)]" />

        <div className="relative mx-auto max-w-7xl">
          <Link
            to="/portfolio"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-black"
          >
            <ArrowLeft className="h-4 w-4" />
            Portfolio
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="mt-12 max-w-4xl"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-red-300 sm:text-sm sm:tracking-[0.4em]">
              Portfolio Gallery
            </p>
            <h1 className="mt-5 text-[clamp(2.6rem,13vw,4.5rem)] font-black leading-[1.04] text-white sm:text-6xl lg:text-7xl">
              {industry.title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-gray-300 sm:text-lg">
              A clean showcase of selected visual work.
            </p>
          </motion.div>
        </div>
      </section>

      <IndustryGallery industry={industry} />
    </>
  );
}
