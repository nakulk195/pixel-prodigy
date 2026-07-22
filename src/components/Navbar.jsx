import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";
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
      <div className="max-w-7xl mx-auto px-6">

        <div className="h-20 flex justify-between items-center">

          <Link to="/" aria-label="Pixel Prodigy home">
            <img
              src={logo}
              alt="Pixel Prodigy"
              className="h-16 md:h-20 w-auto"
            />
          </Link>

          <div className="hidden md:flex gap-10">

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

          <Link to="/contact" className="hidden md:block bg-red-500 hover:bg-red-600 px-6 py-3 rounded-full text-white transition-all">
            Let's Talk
          </Link>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white"
          >
            {open ? <X size={30}/> : <Menu size={30}/>}
          </button>

        </div>

      </div>

      {open && (

        <div className="md:hidden bg-black/95 backdrop-blur-lg">

          {navigation.map((item)=>(
            <NavLink
              key={item.id}
              to={item.href}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block border-b border-white/10 py-5 text-center text-white ${
                  isActive ? "text-red-500" : ""
                }`
              }
            >
              {item.title}
            </NavLink>
          ))}

        </div>

      )}

    </motion.nav>
  );
}
