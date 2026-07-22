import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUp, AtSign } from "lucide-react";
import footerData from "../data/footer";
import logo from "../assets/logos/pixel-prodigy-logo.png";

const socialIcons = {
  instagram: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.25" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  linkedin: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M6.94 8.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />
      <path d="M5.5 9.5h2.88v8H5.5z" />
      <path d="M11.5 17.5h2.88v-4.2c0-1.22.98-2.2 2.2-2.2s2.2.98 2.2 2.2v4.2h2.88v-5.3c0-2.82-2.29-5.1-5.08-5.1s-5.08 2.28-5.08 5.1z" />
    </svg>
  ),
  facebook: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M14 8h2V5h-2a3 3 0 0 0-3 3v2H8v3h3v7h3v-7h2.5l.5-3H14V8Z" />
    </svg>
  ),
  youtube: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M22 8.5a3 3 0 0 0-2.12-2.12C18.18 5.82 12 5.82 12 5.82s-6.18 0-7.88.56A3 3 0 0 0 2 8.5v7a3 3 0 0 0 2.12 2.12C5.82 18.18 12 18.18 12 18.18s6.18 0 7.88-.56A3 3 0 0 0 22 15.5z" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  ),
};

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.08),_transparent_55%),linear-gradient(135deg,_#060606_0%,_#0f0f0f_100%)] px-6 py-16 text-white md:px-10 xl:px-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-[0_0_60px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-8 lg:p-10"
        >
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.7fr_0.7fr_0.9fr]">
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <img src={logo} alt="Pixel Prodigy logo" loading="lazy" decoding="async" className="h-11 w-11 rounded-full object-cover" />
                <div>
                  <p className="text-lg font-semibold tracking-[0.2em] text-white">PIXEL PRODIGY</p>
                  <p className="text-xs uppercase tracking-[0.35em] text-zinc-400">Digital Studio</p>
                </div>
              </div>
              <p className="max-w-md text-sm leading-7 text-zinc-300 sm:text-base">
                {footerData.description}
              </p>
              <div className="flex flex-wrap gap-3">
                {footerData.socialLinks.map((item) => {
                  const Icon = socialIcons[item.icon];
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/10 text-zinc-200 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/60 hover:text-cyan-300"
                      aria-label={item.label}
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-zinc-400">Quick Links</h3>
              <ul className="space-y-3 text-sm text-zinc-300">
                {footerData.quickLinks.map((link) => (
                  <li key={link.label}>
                    <Link to={link.href} className="transition hover:text-cyan-300">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-zinc-400">Services</h3>
              <ul className="space-y-3 text-sm text-zinc-300">
                {footerData.services.map((service) => (
                  <li key={service}>{service}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-zinc-400">Contact</h3>
              <ul className="space-y-4 text-sm text-zinc-300">
                <li>
                  <p className="mb-1 text-xs uppercase tracking-[0.25em] text-zinc-500">Email</p>
                  <a href={`mailto:${footerData.contact.email}`} className="flex items-center gap-2 transition hover:text-cyan-300">
                    <AtSign size={16} />
                    <span>{footerData.contact.email}</span>
                  </a>
                </li>
                <li>
                  <p className="mb-1 text-xs uppercase tracking-[0.25em] text-zinc-500">Phones</p>
                  <div className="space-y-1">
                    {footerData.contact.phones.map((phone) => (
                      <p key={phone}>{phone}</p>
                    ))}
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-5 border-t border-white/10 pt-6 text-sm text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
            <p>Copyright © 2026 Pixel Prodigy</p>
            <div className="flex flex-wrap items-center gap-5">
              <a href="#" className="transition hover:text-cyan-300">
                Privacy Policy
              </a>
              <a href="#" className="transition hover:text-cyan-300">
                Terms & Conditions
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      <button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-cyan-400/40 bg-cyan-500/15 text-cyan-300 shadow-[0_0_25px_rgba(34,211,238,0.25)] backdrop-blur transition duration-300 hover:-translate-y-1 hover:bg-cyan-500/25"
        aria-label="Back to top"
      >
        <ArrowUp size={18} />
      </button>
    </footer>
  );
}
