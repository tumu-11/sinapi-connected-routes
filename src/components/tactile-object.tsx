import { motion, useReducedMotion } from "motion/react";
import { BriefcaseBusiness, Landmark, Package, Plane, Smartphone, type LucideIcon } from "lucide-react";
import type { ServiceId } from "@/lib/content";
import { cn } from "@/lib/utils";

const icons: Record<ServiceId, LucideIcon> = { travel: Plane, logistics: Package, financial: Landmark, telecom: Smartphone, recruitment: BriefcaseBusiness };

export function TactileObject({ service, compact = false }: { service: ServiceId; compact?: boolean }) {
  const reduced = useReducedMotion();
  const Icon = icons[service];
  return (
    <motion.div
      data-service={service}
      whileHover={reduced ? undefined : { y: -5, rotate: service === "logistics" ? 1 : -1 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className={cn("tactile-panel paper-texture relative mx-auto w-full max-w-sm overflow-hidden text-foreground", compact ? "rounded-xl p-4" : "rounded-2xl p-6", service === "logistics" && "rotate-2", service === "recruitment" && "-rotate-1")}
      aria-hidden="true"
    >
      <div className="flex items-start justify-between gap-4 border-b border-dashed border-foreground/25 pb-4">
        <div>
          <div className="text-[10px] font-extrabold tracking-[0.2em] text-muted-foreground uppercase">SINAPI / {service === "financial" ? "FIN" : service === "telecom" ? "TEL" : service === "recruitment" ? "REC" : service === "logistics" ? "LOG" : "TRV"}</div>
          <div className="mt-1 font-display text-2xl">{service === "travel" ? "Journey pass" : service === "logistics" ? "Shipment tag" : service === "financial" ? "Service ledger" : service === "telecom" ? "Recharge" : "Candidate file"}</div>
        </div>
        <div className="grid size-11 shrink-0 place-items-center rounded-lg bg-service text-primary-foreground shadow-inner"><Icon className="size-5" /></div>
      </div>
      {service === "travel" ? (
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 py-5 text-center">
          <div><div className="text-[10px] text-muted-foreground">DEPART</div><div className="font-display text-3xl">BJM</div></div>
          <Plane className="size-5 text-service" />
          <div><div className="text-[10px] text-muted-foreground">ARRIVE</div><div className="font-display text-3xl">NEXT</div></div>
        </div>
      ) : service === "logistics" ? (
        <div className="py-5"><div className="mb-3 h-8 bg-[repeating-linear-gradient(90deg,var(--foreground)_0_2px,transparent_2px_5px)]" /><div className="flex justify-between text-xs text-muted-foreground"><span>LOCAL SERVICE POINT</span><span>01 / 01</span></div></div>
      ) : service === "financial" ? (
        <div className="space-y-2 py-5 text-xs"><div className="flex justify-between border-b pb-2"><span>Service</span><strong>Selected</strong></div><div className="flex justify-between border-b pb-2"><span>Provider</span><strong>Confirmed</strong></div><div className="flex justify-between"><span>Channel</span><strong>In person</strong></div></div>
      ) : service === "telecom" ? (
        <div className="py-5"><div className="mb-4 h-7 w-12 rounded bg-gold/70 shadow-inner" /><div className="font-mono text-lg tracking-[0.15em]">•••• •••• ••••</div><div className="mt-2 text-[10px] tracking-widest text-muted-foreground">WHOLESALE RECHARGE</div></div>
      ) : (
        <div className="py-5"><div className="mb-4 flex items-center gap-3"><div className="size-10 rounded-full bg-muted" /><div className="flex-1 space-y-2"><div className="h-2 w-3/4 rounded bg-muted" /><div className="h-2 w-1/2 rounded bg-muted" /></div></div><div className="h-2 rounded bg-muted" /><div className="mt-2 h-2 w-5/6 rounded bg-muted" /></div>
      )}
      <div className="flex items-center justify-between border-t border-dashed border-foreground/25 pt-3 text-[9px] font-bold tracking-[0.16em] text-muted-foreground uppercase"><span>Connected by SINAPI</span><span>Visual metaphor</span></div>
    </motion.div>
  );
}
