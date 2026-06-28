import { motion } from "framer-motion";
import { useState } from "react";
import faqItems from "../data/faq";
import FAQItem from "./FAQItem";

export default function FAQ() {
  const [openId, setOpenId] = useState(faqItems[0]?.id ?? null);

  return (
    <section id="faq" className="relative overflow-hidden bg-[#080808] px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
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
            Frequently Asked Questions
          </p>
          <h2 className="mt-4 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-[3.25rem]">
            Clear answers for ambitious brands.
          </h2>
          <p className="mt-6 text-base leading-8 text-gray-300 sm:text-lg">
            Everything you need to know before starting a premium partnership with Pixel Prodigy.
          </p>
        </motion.div>

        <div className="mt-14 space-y-4">
          {faqItems.map((item) => (
            <FAQItem
              key={item.id}
              item={item}
              isOpen={openId === item.id}
              onToggle={() => setOpenId(openId === item.id ? null : item.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
