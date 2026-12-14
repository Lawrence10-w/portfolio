import { useState, useEffect } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Services", href: "#services" },     // ✅ NEW
  { name: "Skills", href: "#skills" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  // Detect which section is currently in view
  useEffect(() => {
    const sections = links.map((l) => l.href.slice(1));

    const onScroll = () => {
      setScrolled(window.scrollY > 20);

      const scrollPos = window.scrollY + 120; // offset for fixed navbar
      let current = "home";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) current = id;
      }
      setActive(current);
    };

    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-dark/80 backdrop-blur-xl border-b border-border py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container-x px-6 flex justify-between items-center">
        {/* Logo */}
        <a href="#home" className="text-xl font-bold gradient-text">
          Thor Labs
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-1">
          {links.map((l) => {
            const isActive = active === l.href.slice(1);
            return (
              <li key={l.name}>
                <a
                  href={l.href}
                  className={`relative px-4 py-2 text-sm font-medium rounded-lg transition ${
                    isActive
                      ? "text-primary bg-primary/10"
                      : "text-slate-300 hover:text-primary hover:bg-white/5"
                  }`}
                >
                  {l.name}
                  {isActive && (
                    <motion.span
                      layoutId="active-pill"
                      className="absolute inset-0 rounded-lg bg-primary/10 -z-10"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Hire me CTA */}
        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 bg-primary text-dark px-5 py-2 rounded-lg text-sm font-semibold hover:bg-sky-300 transition shadow-lg shadow-primary/20"
        >
          Hire Me
        </a>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-2xl text-slate-200 p-2 rounded-lg hover:bg-white/5 transition"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-dark/95 backdrop-blur-xl border-t border-border overflow-hidden"
          >
            <ul className="px-6 py-4 space-y-1">
              {links.map((l) => {
                const isActive = active === l.href.slice(1);
                return (
                  <li key={l.name}>
                    <a
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className={`block px-4 py-3 rounded-lg transition ${
                        isActive
                          ? "text-primary bg-primary/10 font-medium"
                          : "text-slate-300 hover:text-primary hover:bg-white/5"
                      }`}
                    >
                      {l.name}
                    </a>
                  </li>
                );
              })}
              <li className="pt-2">
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="block text-center bg-primary text-dark px-4 py-3 rounded-lg font-semibold hover:bg-sky-300 transition"
                >
                  Hire Me
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}