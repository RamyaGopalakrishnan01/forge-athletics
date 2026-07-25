import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, PlayCircle } from "lucide-react";
import { brand } from "../data/siteData";

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const headline = "FORGED UNDER PRESSURE";

  return (
    <section id="home" ref={ref} className="relative h-[100svh] min-h-[640px] overflow-hidden bg-ink">
      <motion.div className="absolute inset-0" style={{ y, scale }}>
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1920&auto=format&fit=crop"
          alt="Athlete lifting a barbell in a dark gym"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-transparent to-ink/40" />
      </motion.div>

      {/* Floating ember accents */}
      <motion.div
        className="absolute top-1/4 left-[8%] w-24 h-24 rounded-full bg-ember-glow blur-2xl animate-float hidden md:block"
        aria-hidden
      />
      <motion.div
        className="absolute bottom-1/3 right-[10%] w-32 h-32 rounded-full bg-ember-glow blur-2xl animate-float hidden md:block"
        style={{ animationDelay: "1.5s" }}
        aria-hidden
      />

      <motion.div style={{ opacity }} className="relative z-10 h-full max-w-7xl mx-auto px-5 sm:px-8 flex flex-col justify-end pb-20 sm:pb-28">
        <div className="flex items-center gap-3 mb-6">
          <span className="h-px w-10 bg-ember" />
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-ember">
            {brand.name} · Coimbatore
          </span>
        </div>

        <h1 className="font-display uppercase text-bone leading-[0.88] text-[15vw] sm:text-[10vw] lg:text-[7.5rem] max-w-5xl">
          {headline.split(" ").map((word, i) => (
            <span key={i} className="block overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.9, delay: 0.15 * i, ease: [0.22, 1, 0.36, 1] }}
              >
                {word === "PRESSURE" ? <span className="text-ember">{word}</span> : word}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.7 }}
          className="mt-6 text-smoke text-base sm:text-lg max-w-lg"
        >
          Elite coaching, brutal programming, and a community that refuses average.
          This is where discipline becomes physique.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <button
            onClick={() => scrollTo("#membership")}
            className="group inline-flex items-center gap-2 bg-ember text-bone px-7 py-4 font-semibold text-sm tracking-wide uppercase hover:bg-emberDark transition-colors focus-ring"
          >
            Join Now
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={() => scrollTo("#contact")}
            className="group inline-flex items-center gap-2 border border-white/30 text-bone px-7 py-4 font-semibold text-sm tracking-wide uppercase hover:border-ember hover:text-ember transition-colors focus-ring"
          >
            <PlayCircle size={18} />
            Book Free Trial
          </button>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-6 right-5 sm:right-8 z-10 hidden sm:flex flex-col items-center gap-2"
      >
        <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-smoke rotate-90 origin-center translate-y-4">
          Scroll
        </span>
        <motion.div
          className="w-px h-12 bg-gradient-to-b from-ember to-transparent"
          animate={{ scaleY: [1, 0.4, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>
    </section>
  );
}
