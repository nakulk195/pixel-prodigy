import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import navigation from "../data/navigation";
import logo from "../assets/logos/pixel-prodigy-logo.png";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-xl bg-black/50 border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10 xl:px-24">

        <div className="flex h-20 items-center justify-between gap-4">

          <Link to="/" aria-label="Pixel Prodigy home">
            <img
              src={logo}
              alt="Pixel Prodigy"
              className="h-14 w-auto sm:h-16 md:h-20"
            />
          </Link>

          <div className="hidden md:flex md:items-center md:gap-6 lg:gap-10">

            {navigation.map((item) => (
              <NavLink
                key={item.id}
                to={item.href}
                className={({ isActive }) =>
                  `text-white duration-300 hover:text-red-500 ${
                    isActive ? "text-red-500" : ""
                  }`
                }
              >
                {item.title}
              </NavLink>
            ))}

          </div>

          <Link to="/contact" className="hidden min-h-12 items-center rounded-full bg-red-500 px-6 py-3 text-white transition-all hover:bg-red-600 md:inline-flex">
            Let's Talk
          </Link>

          <button
            onClick={() => setOpen(!open)}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={30}/> : <Menu size={30}/>}
          </button>

        </div>

      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-white/10 bg-black/95 px-6 pb-6 pt-2 backdrop-blur-lg md:hidden"
          >
            {navigation.map((item)=>(
              <NavLink
                key={item.id}
                to={item.href}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block min-h-12 border-b border-white/10 py-4 text-center text-base font-medium text-white transition ${
                    isActive ? "text-red-500" : "hover:text-red-300"
                  }`
                }
              >
                {item.title}
              </NavLink>
            ))}

            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-5 flex min-h-12 items-center justify-center rounded-full bg-red-500 px-6 text-sm font-semibold text-white"
            >
              Let's Talk
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

    </motion.nav>
  );
}
