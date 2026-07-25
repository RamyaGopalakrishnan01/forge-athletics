import { useEffect, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { testimonials } from "../data/siteData";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => setIndex((i) => (i + 1) % testimonials.length), []);
  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(next, 5000);
    return () => clearInterval(t);
  }, [paused, next]);

  const current = testimonials[index];

  return (
    <section
      id="testimonials"
      className="bg-ink py-24 sm:py-32 relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Member Voices"
          align="center"
          title="What our members say"
        />

        <div className="mt-14 relative min-h-[260px] flex items-center">
          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="absolute -left-2 sm:-left-14 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center border border-white/20 text-bone hover:border-ember hover:text-ember transition-colors focus-ring z-10"
          >
            <ChevronLeft size={18} />
          </button>

          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="w-full text-center px-6 sm:px-10"
            >
              <Quote className="text-ember mx-auto" size={32} />
              <p className="mt-6 font-display text-xl sm:text-3xl uppercase leading-snug text-bone">
                "{current.quote}"
              </p>
              <div className="mt-6 flex items-center justify-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={i < current.rating ? "fill-ember text-ember" : "text-white/20"}
                  />
                ))}
              </div>
              <p className="mt-4 text-sm text-bone font-semibold">{current.name}</p>
              <p className="text-xs text-smoke">{current.role}</p>
            </motion.div>
          </AnimatePresence>

          <button
            onClick={next}
            aria-label="Next testimonial"
            className="absolute -right-2 sm:-right-14 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center border border-white/20 text-bone hover:border-ember hover:text-ember transition-colors focus-ring z-10"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        <div className="flex items-center justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to testimonial ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-1.5 transition-all duration-300 focus-ring ${
                i === index ? "w-8 bg-ember" : "w-1.5 bg-white/20"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
