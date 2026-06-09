import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { name: "Hotels", href: "#hotels" },
  { name: "Activities", href: "#activities" },
  { name: "Villas", href: "#rentals" },
  { name: "Concierge", href: "#services" },
  { name: "Story", href: "#about" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b border-transparent ${
        isScrolled
          ? "bg-[#FDFBF7]/90 backdrop-blur-md py-4 border-[#031E23]/10"
          : "bg-transparent py-8"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="max-w-7xl mx-auto px-6 w-full flex items-center justify-between">
        <a
          href="#"
          className="font-serif text-2xl font-bold text-[#031E23] tracking-wider uppercase"
        >
          Amuji Travel<span className="text-[#C1A68D]">.</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#031E23]/80 hover:text-[#C1A68D] transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-2 left-1/2 w-0 h-[1px] bg-[#C1A68D] transition-all group-hover:w-full group-hover:left-0"></span>
            </a>
          ))}
          <a
            href="#contact"
            className="px-8 py-3 bg-[#031E23] text-[#FDFBF7] text-[11px] uppercase tracking-widest font-semibold hover:bg-[#C1A68D] transition-colors"
          >
            Inquire
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2 text-[#031E23]"
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <Menu size={24} />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{
              type: "tween",
              duration: 0.5,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="fixed inset-0 z-50 bg-[#031E23] flex flex-col pt-24 px-6"
          >
            <button
              className="absolute top-8 right-6 p-2 text-[#FDFBF7] hover:text-[#C1A68D] transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <X size={32} />
            </button>
            <div className="flex flex-col gap-8 text-center mt-10">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 + 0.2 }}
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-4xl font-serif text-[#FDFBF7] hover:text-[#C1A68D] transition-colors italic"
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.a
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-12 mx-auto px-12 py-4 border border-[#C1A68D] text-[#C1A68D] text-sm uppercase tracking-widest font-semibold hover:bg-[#C1A68D] hover:text-[#031E23] transition-colors"
              >
                Inquire Now
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
