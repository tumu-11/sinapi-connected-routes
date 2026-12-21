import { cn } from "@/lib/utils";
import { motion, useReducedMotion } from "motion/react";

interface Partner { name: string; image: { url: string } }

export function PartnerLogos({ items, className, eager = false }: { items: Partner[]; className?: string; eager?: boolean }) {
  const reduced = useReducedMotion();
  const renderPartner = (partner: Partner, index: number, duplicate: boolean) => (
    <motion.div
      key={`${partner.name}-${duplicate ? "duplicate" : "primary"}`}
      initial={reduced || duplicate ? false : { opacity: 0, y: 14, scale: 0.96 }}
      whileInView={duplicate ? undefined : { opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.32, delay: reduced ? 0 : index * 0.045, ease: "easeOut" }}
      whileHover={reduced ? undefined : { y: -4, scale: 1.025 }}
      whileTap={{ scale: 0.98 }}
      className="grid h-14 w-40 shrink-0 place-items-center rounded-lg border border-foreground/10 bg-card px-3 shadow-xs transition-shadow duration-200 hover:border-primary/25 hover:shadow-lg"
    >
      <img src={partner.image.url} alt={duplicate ? "" : `${partner.name} logo`} width="120" height="42" loading={eager ? "eager" : "lazy"} className="max-h-10 max-w-28 object-contain" />
    </motion.div>
  );

  return (
    <div className={cn("partner-marquee overflow-hidden", className)} role="region" aria-label="Partner logo slideshow">
      <div className="partner-marquee-track">
        <div className="partner-marquee-group">
          {items.map((partner, index) => renderPartner(partner, index, false))}
        </div>
        <div className="partner-marquee-group" aria-hidden="true">
          {items.map((partner, index) => renderPartner(partner, index, true))}
        </div>
      </div>
    </div>
  );
}
