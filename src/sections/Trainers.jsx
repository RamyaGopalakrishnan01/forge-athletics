import { motion } from "framer-motion";
import { InstagramIcon, FacebookIcon, LinkedinIcon } from "../components/SocialIcons";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { trainers } from "../data/siteData";

export default function Trainers() {
  return (
    <section id="trainers" className="bg-charcoal py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Meet The Coaches"
          title="Trainers who've been where you're going"
          description="Certified, experienced, and obsessed with your progress."
        />

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trainers.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <motion.div whileHover="hover" className="group relative overflow-hidden">
                <div className="aspect-[3/4] overflow-hidden">
                  <motion.img
                    src={t.image}
                    alt={t.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    variants={{ hover: { scale: 1.06 } }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="font-display text-lg uppercase text-bone">{t.name}</h3>
                  <p className="text-xs text-ember mt-1">{t.role}</p>
                  <motion.div
                    className="flex gap-2 mt-3 overflow-hidden"
                    initial={{ height: 0, opacity: 0 }}
                    variants={{ hover: { height: "auto", opacity: 1 } }}
                    transition={{ duration: 0.3 }}
                  >
                    {[InstagramIcon, FacebookIcon, LinkedinIcon].map((Icon, idx) => (
                      <a
                        key={idx}
                        href="#"
                        aria-label="Trainer social link"
                        className="w-8 h-8 flex items-center justify-center bg-white/10 text-bone hover:bg-ember transition-colors focus-ring"
                      >
                        <Icon size={14} />
                      </a>
                    ))}
                  </motion.div>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
