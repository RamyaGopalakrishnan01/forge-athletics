import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { programs } from "../data/siteData";

export default function Programs() {
  return (
    <section id="programs" className="bg-charcoal py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Train Your Way"
          title="Programs built around your goal"
          description="From raw strength to recovery, every program is coached, tracked, and adjusted as you progress."
        />

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {programs.map((program, i) => (
            <Reveal key={program.title} delay={(i % 4) * 0.08}>
              <motion.div
                whileHover="hover"
                className="relative group overflow-hidden h-80 cursor-pointer"
              >
                <motion.img
                  src={program.image}
                  alt={program.title}
                  className="absolute inset-0 w-full h-full object-cover"
                  variants={{ hover: { scale: 1.1 } }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                <motion.div
                  className="absolute inset-0 bg-ember/0"
                  variants={{ hover: { backgroundColor: "rgba(228,32,46,0.18)" } }}
                  transition={{ duration: 0.4 }}
                />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-xl uppercase text-bone leading-tight">
                      {program.title}
                    </h3>
                    <motion.span
                      className="shrink-0 w-9 h-9 rounded-full border border-white/30 flex items-center justify-center text-bone"
                      variants={{ hover: { rotate: 45, backgroundColor: "#E4202E", borderColor: "#E4202E" } }}
                      transition={{ duration: 0.3 }}
                    >
                      <ArrowUpRight size={16} />
                    </motion.span>
                  </div>
                  <motion.p
                    className="text-xs text-smoke mt-2 leading-relaxed overflow-hidden"
                    initial={{ height: 0, opacity: 0 }}
                    variants={{ hover: { height: "auto", opacity: 1 } }}
                    transition={{ duration: 0.3 }}
                  >
                    {program.desc}
                  </motion.p>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
