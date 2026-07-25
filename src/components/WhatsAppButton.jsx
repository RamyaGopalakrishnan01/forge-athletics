import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { brand } from "../data/siteData";

// Floating WhatsApp CTA, always accessible while scrolling the page.
export default function WhatsAppButton() {
  return (
    <motion.a
      href={`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent("Hi! I'd like to join FORGE ATHLETICS.")}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 bg-[#25D366] text-ink px-4 py-3.5 rounded-full shadow-lg shadow-black/40 focus-ring"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 200, damping: 14 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
    >
      <MessageCircle size={22} strokeWidth={2.5} />
      <span className="hidden sm:inline text-sm font-semibold">Join Now</span>
    </motion.a>
  );
}
