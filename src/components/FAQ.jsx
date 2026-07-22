import { motion } from "framer-motion";
import { useState } from "react";
import faqItems from "../data/faq";
import FAQItem from "./FAQItem";

export default function FAQ({
  items = faqItems,
  eyebrow = "Frequently Asked Questions",
  title = "Clear answers for ambitious brands.",
  description = "Everything you need to know before starting a premium partnership with Pixel Prodigy.",
}) {
  const [openId, setOpenId] = useState(items[0]?.id ?? null);

  return (
    <section id="faq" className="relative overflow-hidden bg-[#080808] px-6 py-20 md:px-10 md:py-24 xl:px-24 xl:py-32">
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
            {eyebrow}
          </p>
          <h2 className="mt-4 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-[3.25rem]">
            {title}
          </h2>
          <p className="mt-6 text-base leading-8 text-gray-300 sm:text-lg">
            {description}
          </p>
        </motion.div>

        <div className="mt-14 space-y-4">
          {items.map((item) => (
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
