import { motion } from "framer-motion";
import { Flame } from "lucide-react";
import { brand } from "../data/siteData";

// Full-screen page-load sequence. Unmounts itself via onDone after the
// bar fills, giving the site a single orchestrated opening moment.
export default function Loader({ onDone }) {
  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-ink flex flex-col items-center justify-center"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      onAnimationComplete={() => {}}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-3"
      >
        <Flame className="text-ember" size={40} strokeWidth={2.5} />
        <span className="font-display text-3xl tracking-wide text-bone">{brand.short}</span>
      </motion.div>

      <div className="mt-8 w-56 h-[3px] bg-white/10 overflow-hidden">
        <motion.div
          className="h-full bg-ember"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 1.4, ease: [0.65, 0, 0.35, 1] }}
          onAnimationComplete={onDone}
        />
      </div>
      <p className="mt-4 font-mono text-[11px] tracking-[0.3em] uppercase text-smoke">
        Forged Under Pressure
      </p>
    </motion.div>
  );
}
