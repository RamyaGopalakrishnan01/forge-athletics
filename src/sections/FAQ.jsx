import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { faqs } from "../data/siteData";

function FAQItem({ item, isOpen, onClick, index }) {
  return (
    <Reveal delay={index * 0.05}>
      <div className="border-b border-white/10">
        <button
          onClick={onClick}
          className="w-full flex items-center justify-between gap-4 py-6 text-left focus-ring"
          aria-expanded={isOpen}
        >
          <span className="font-display text-lg sm:text-xl uppercase text-bone">{item.q}</span>
          <motion.span
            animate={{ rotate: isOpen ? 45 : 0 }}
            transition={{ duration: 0.3 }}
            className="shrink-0 w-8 h-8 flex items-center justify-center border border-white/20 text-ember"
          >
            <Plus size={16} />
          </motion.span>
        </button>
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <p className="pb-6 text-sm text-smoke leading-relaxed max-w-2xl">{item.a}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Reveal>
  );
}

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="bg-charcoal py-24 sm:py-32">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Questions"
          title="Frequently asked questions"
          align="center"
        />
        <div className="mt-14">
          {faqs.map((item, i) => (
            <FAQItem
              key={item.q}
              item={item}
              index={i}
              isOpen={open === i}
              onClick={() => setOpen(open === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
