import { motion } from "framer-motion";
import clients from "../data/clients";
import industries from "../data/industries";
import ClientLogo from "./ClientLogo";
import IndustryCard from "./IndustryCard";

export default function Clients({ showClients = true, showIndustries = true }) {
  const marqueeClients = [...clients, ...clients];

  return (
    <section id="clients" className="relative overflow-hidden bg-[#080808] px-6 py-20 md:px-10 md:py-24 xl:px-24 xl:py-32">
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
            Clients & Industries
          </p>
          <h2 className="mt-4 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-[3.25rem]">
            Trusted by Growing Brands
          </h2>
          <p className="mt-6 text-base leading-8 text-gray-300 sm:text-lg">
            A selective network of founders, hospitality teams, and modern brands that rely on Pixel Prodigy for elevated positioning and growth.
          </p>
        </motion.div>

        {showClients && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-16 overflow-hidden rounded-[2rem] border border-white/10 bg-white/6 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.22)] backdrop-blur-xl sm:p-6"
          >
            <div className="marquee-group relative flex overflow-hidden">
              <div className="marquee-track flex w-max items-center gap-4 py-2">
                {marqueeClients.map((client, index) => (
                  <ClientLogo key={`${client.id}-${index}`} client={client} />
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {showIndustries && (
          <div className={showClients ? "mt-20" : "mt-14"}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.12 }}
              className="max-w-2xl"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-red-500">
                Industries We Serve
              </p>
              <h3 className="mt-3 text-3xl font-black text-white sm:text-4xl">
                Premium strategy for brands that want to stand apart.
              </h3>
              <p className="mt-4 text-base leading-8 text-gray-300">
                Each engagement is shaped around the reality of the sector, whether that means hospitality launches, luxury storytelling, or trust-led growth.
              </p>
            </motion.div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {industries.map((industry, index) => (
                <IndustryCard key={industry.id} industry={industry} index={index} />
              ))}
            </div>
          </div>
        )}
      </div>

      <style>{`
        .marquee-track {
          animation: marquee 24s linear infinite;
          will-change: transform;
        }

        .marquee-group:hover .marquee-track {
          animation-play-state: paused;
        }

        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}
