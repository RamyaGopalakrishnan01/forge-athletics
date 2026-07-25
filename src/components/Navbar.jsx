import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Flame } from "lucide-react";
import { brand } from "../data/siteData";

const links = [
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Membership", href: "#membership" },
  { label: "Trainers", href: "#trainers" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-ink/85 backdrop-blur-md border-b border-white/10" : "bg-transparent"
        }`}
      >
        <nav className="max-w-7xl mx-auto flex items-center justify-between px-5 sm:px-8 h-16 sm:h-20">
          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); handleNav("#home"); }}
            className="flex items-center gap-2 group focus-ring"
          >
            <Flame className="text-ember" size={26} strokeWidth={2.5} />
            <span className="font-display text-xl sm:text-2xl tracking-wide text-bone group-hover:text-ember transition-colors">
              {brand.short}
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-8">
            {links.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className="text-sm font-medium text-smoke hover:text-bone transition-colors relative group focus-ring"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-ember transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => handleNav("#membership")}
              className="px-5 py-2.5 text-sm font-semibold text-ink bg-bone hover:bg-ember hover:text-bone transition-colors duration-300 focus-ring"
            >
              Join Now
            </button>
          </div>

          <button
            className="lg:hidden text-bone focus-ring"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={28} />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] bg-ink lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="flex justify-between items-center px-5 h-16">
              <span className="font-display text-xl text-bone">{brand.short}</span>
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="text-bone focus-ring">
                <X size={28} />
              </button>
            </div>
            <div className="flex flex-col gap-1 px-5 mt-6">
              {links.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  onClick={() => handleNav(link.href)}
                  className="text-left font-display text-3xl uppercase text-bone py-3 border-b border-white/10 hover:text-ember transition-colors focus-ring"
                >
                  {link.label}
                </motion.button>
              ))}
              <button
                onClick={() => handleNav("#membership")}
                className="mt-6 px-5 py-3 text-sm font-semibold text-ink bg-ember focus-ring"
              >
                Join Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
