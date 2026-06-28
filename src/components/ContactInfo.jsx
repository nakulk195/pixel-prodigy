import { motion } from "framer-motion";
import { AtSign, Clock3, Mail, MessageCircle, Phone } from "lucide-react";
import contactDetails from "../data/contact";

const infoItems = [
  { label: "Email", value: contactDetails.email, icon: Mail, href: `mailto:${contactDetails.email}` },
  { label: "Phone", value: contactDetails.phoneNumbers[0], icon: Phone, href: `tel:${contactDetails.phoneNumbers[0]}` },
  { label: "Phone", value: contactDetails.phoneNumbers[1], icon: Phone, href: `tel:${contactDetails.phoneNumbers[1]}` },
  { label: "WhatsApp", value: contactDetails.whatsapp, icon: MessageCircle, href: `https://wa.me/${contactDetails.whatsapp.replace(/[^0-9]/g, "")}` },
  { label: "Instagram", value: contactDetails.instagram, icon: AtSign, href: "https://www.instagram.com" },
  { label: "LinkedIn", value: contactDetails.linkedin, icon: AtSign, href: "https://www.linkedin.com" }
];

export default function ContactInfo() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7 }}
      className="rounded-[2rem] border border-white/10 bg-white/8 p-8 shadow-[0_25px_80px_rgba(0,0,0,0.2)] backdrop-blur-xl sm:p-10"
    >
      <p className="text-sm font-semibold uppercase tracking-[0.35em] text-red-500">Let&apos;s Connect</p>
      <h2 className="mt-4 text-4xl font-black leading-tight text-white sm:text-5xl">
        Ready to build something unforgettable?
      </h2>
      <p className="mt-6 text-base leading-8 text-gray-300">{contactDetails.cta}</p>

      <div className="mt-8 space-y-4">
        {infoItems.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={`${item.label}-${item.value}`}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noreferrer" : undefined}
              className="flex items-center gap-4 rounded-[1.2rem] border border-white/10 bg-white/10 px-4 py-4 transition-all duration-300 hover:-translate-y-1 hover:bg-white/20"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-red-500/20 bg-red-500/10 text-red-300">
                <Icon className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-gray-400">{item.label}</p>
                <p className="mt-1 text-sm font-medium text-white">{item.value}</p>
              </div>
            </a>
          );
        })}
      </div>

      <div className="mt-8 rounded-[1.5rem] border border-white/10 bg-black/20 p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-red-500/20 bg-red-500/10 text-red-300">
            <Clock3 className="h-4 w-4" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-gray-400">Business Hours</p>
            <p className="mt-1 text-sm font-medium text-white">{contactDetails.businessHours}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
