import { motion } from "framer-motion";
import CountUp from "react-countup";

const CountUpComponent = CountUp?.default || CountUp;

function StatsCounter({ end, suffix, label, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, delay }}
      className="rounded-[1.25rem] border border-white/10 bg-white/10 p-6 text-center shadow-[0_18px_45px_rgba(0,0,0,0.2)] backdrop-blur-xl"
    >
      <h3 className="text-3xl font-semibold text-red-500 sm:text-4xl">
        <CountUpComponent end={end} duration={2.2} suffix={suffix} />
      </h3>
      <p className="mt-2 text-sm text-gray-300 sm:text-base">{label}</p>
    </motion.div>
  );
}

export default StatsCounter;
