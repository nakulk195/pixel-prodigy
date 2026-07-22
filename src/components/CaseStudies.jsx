import { useState } from "react";
import { motion } from "framer-motion";
import caseStudiesData from "../data/caseStudies";
import CaseStudyCard from "./CaseStudyCard";
import CaseStudyModal from "./CaseStudyModal";

export default function CaseStudies() {
  const [selectedStudy, setSelectedStudy] = useState(null);

  return (
    <section id="case-studies" className="relative overflow-hidden bg-[#080808] px-6 py-20 md:px-10 md:py-24 xl:px-24 xl:py-32">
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
            Featured Success Stories
          </p>
          <h2 className="mt-4 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-[3.25rem]">
            A closer look at the strategies behind the growth.
          </h2>
          <p className="mt-6 text-base leading-8 text-gray-300 sm:text-lg">
            Each case study breaks down the challenge, strategy, execution, and measurable results behind a Pixel Prodigy engagement.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {caseStudiesData.map((study) => (
            <CaseStudyCard key={study.id} study={study} onOpen={setSelectedStudy} />
          ))}
        </div>
      </div>

      <CaseStudyModal isOpen={Boolean(selectedStudy)} study={selectedStudy} onClose={() => setSelectedStudy(null)} />
    </section>
  );
}
