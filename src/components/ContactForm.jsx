import { motion } from "framer-motion";

const services = ["Brand Strategy", "Web Design", "Performance Marketing", "Social Media", "Content Creation"];
const budgets = ["$2K - $5K", "$5K - $10K", "$10K+", "Custom"];

export default function ContactForm() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7 }}
      className="rounded-[2rem] border border-white/10 bg-white/8 p-6 shadow-[0_25px_80px_rgba(0,0,0,0.2)] backdrop-blur-xl sm:p-10"
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label className="text-sm font-medium text-gray-300">Full Name</label>
          <input className="mt-2 min-h-12 w-full rounded-[1rem] border border-white/10 bg-white/10 px-4 py-3 text-white outline-none ring-0 placeholder:text-gray-500" placeholder="Your name" />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-300">Email</label>
          <input className="mt-2 min-h-12 w-full rounded-[1rem] border border-white/10 bg-white/10 px-4 py-3 text-white outline-none ring-0 placeholder:text-gray-500" placeholder="you@example.com" />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-300">Phone</label>
          <input className="mt-2 min-h-12 w-full rounded-[1rem] border border-white/10 bg-white/10 px-4 py-3 text-white outline-none ring-0 placeholder:text-gray-500" placeholder="Your number" />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-300">Company</label>
          <input className="mt-2 min-h-12 w-full rounded-[1rem] border border-white/10 bg-white/10 px-4 py-3 text-white outline-none ring-0 placeholder:text-gray-500" placeholder="Brand or business" />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-300">Service Required</label>
          <select className="mt-2 min-h-12 w-full rounded-[1rem] border border-white/10 bg-white/10 px-4 py-3 text-white outline-none ring-0">
            <option className="bg-[#111]">Select a service</option>
            {services.map((service) => (
              <option key={service} className="bg-[#111]">{service}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-sm font-medium text-gray-300">Budget</label>
          <select className="mt-2 min-h-12 w-full rounded-[1rem] border border-white/10 bg-white/10 px-4 py-3 text-white outline-none ring-0">
            <option className="bg-[#111]">Select your budget</option>
            {budgets.map((budget) => (
              <option key={budget} className="bg-[#111]">{budget}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-6">
        <label className="text-sm font-medium text-gray-300">Message</label>
        <textarea className="mt-2 min-h-36 w-full rounded-[1rem] border border-white/10 bg-white/10 px-4 py-3 text-white outline-none ring-0 placeholder:text-gray-500" placeholder="Tell us about your vision, goals, and timeline." />
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <button className="min-h-12 rounded-full bg-linear-to-r from-red-500 via-red-600 to-rose-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_16px_40px_rgba(239,68,68,0.28)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(239,68,68,0.35)]">
          Book Free Consultation
        </button>
        <button className="min-h-12 rounded-full border border-white/10 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white/20">
          Get Proposal
        </button>
      </div>
    </motion.div>
  );
}
