import { MessageCircleMore } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { contactDetails } from "@/lib/content";

export function FloatingWhatsApp() {
  const reduced = useReducedMotion();
  return (
    <motion.a
      href={contactDetails.whatsapp}
      target="_blank"
      rel="noreferrer"
      className="group fixed bottom-5 right-5 z-30 flex size-14 items-center justify-center rounded-full border border-primary-foreground/30 bg-primary text-primary-foreground shadow-[0_5px_0_var(--foreground),0_12px_24px_-10px_var(--foreground)] md:bottom-7 md:right-7"
      aria-label="Message SINAPI on WhatsApp"
      initial={reduced ? false : { opacity: 0, scale: 0.7, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 280, damping: 22, delay: reduced ? 0 : 0.6 }}
      whileHover={reduced ? undefined : { y: -4, scale: 1.06 }}
      whileTap={{ y: 2, scale: 0.94 }}
    >
      {!reduced ? (
        <motion.span
          className="absolute inset-0 -z-10 rounded-full border border-primary"
          animate={{ scale: [1, 1.55], opacity: [0.45, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
          aria-hidden="true"
        />
      ) : null}
      <MessageCircleMore className="size-6" aria-hidden="true" />
      <span className="pointer-events-none absolute right-[calc(100%+0.75rem)] whitespace-nowrap rounded-lg bg-foreground px-3 py-2 text-xs font-bold text-background opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">
        Chat on WhatsApp
      </span>
    </motion.a>
  );
}
