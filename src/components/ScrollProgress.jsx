import { motion, useScroll, useSpring } from "framer-motion";

// Thin fixed progress bar tracking scroll position — a subtle premium touch.
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] bg-ember origin-left z-[70]"
    />
  );
}
