import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { gallery } from "../data/siteData";

// Alternates tile heights to create a masonry rhythm without a JS library.
const heightPattern = ["h-64 sm:h-72", "h-80 sm:h-96", "h-56 sm:h-64"];

export default function Gallery() {
  return (
    <section id="gallery" className="bg-charcoal py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Inside Forge"
          title="A look at the floor"
          description="Equipment, energy, and the people who show up for it every day."
        />

        <div className="mt-14 columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {gallery.map((src, i) => (
            <Reveal key={src} delay={(i % 6) * 0.06} className="break-inside-avoid">
              <motion.div
                whileHover="hover"
                className={`relative overflow-hidden ${heightPattern[i % heightPattern.length]}`}
              >
                <motion.img
                  src={src}
                  alt="Inside FORGE ATHLETICS gym floor"
                  className="w-full h-full object-cover"
                  variants={{ hover: { scale: 1.08 } }}
                  transition={{ duration: 0.5 }}
                />
                <motion.div
                  className="absolute inset-0 bg-ink/0 flex items-center justify-center"
                  variants={{ hover: { backgroundColor: "rgba(10,10,10,0.55)" } }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.span
                    className="w-11 h-11 rounded-full border border-bone/40 flex items-center justify-center text-bone opacity-0"
                    variants={{ hover: { opacity: 1, rotate: 90 } }}
                    transition={{ duration: 0.3 }}
                  >
                    <Plus size={18} />
                  </motion.span>
                </motion.div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
