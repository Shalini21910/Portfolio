import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const navItems = ["About", "Projects", "Skills", "Contact"];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-full transition-all duration-300 ${
        scrolled ? "bg-card/90 shadow-nav backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="flex items-center gap-8">
        <span className="font-display font-bold text-lg text-heading cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          {"<Dev />"}
        </span>
        <ul className="hidden sm:flex items-center gap-6">
          {navItems.map((item) => (
            <li key={item}>
              <button
                onClick={() => scrollTo(item)}
                className="text-body font-medium text-sm hover:text-primary transition-colors"
              >
                {item}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </motion.nav>
  );
};

export default Navbar;
