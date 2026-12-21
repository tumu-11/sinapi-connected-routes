import { localizeService } from "@/lib/service-translations";
import { useLanguage } from "@/lib/language";
import { useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { ArrowRight } from "lucide-react";
import { getService, services, type ServiceId } from "@/lib/content";
import { TactileLink } from "./tactile-link";

const nodes: Record<ServiceId, { x: number; y: number; anchor: "start" | "middle" | "end" }> = {
  travel: { x: 105, y: 140, anchor: "start" },
  logistics: { x: 615, y: 140, anchor: "end" },
  financial: { x: 620, y: 425, anchor: "end" },
  telecom: { x: 100, y: 425, anchor: "start" },
  recruitment: { x: 360, y: 58, anchor: "middle" },
};

const paths: Record<ServiceId, string> = {
  travel: "M105 140C205 140 190 290 360 290",
  logistics: "M615 140C515 140 530 290 360 290",
  financial: "M620 425C510 425 520 290 360 290",
  telecom: "M100 425C210 425 200 290 360 290",
  recruitment: "M360 58V290",
};

export function RouteMap() {
  const { language, t } = useLanguage();
  const [activeId, setActiveId] = useState<ServiceId>("travel");
  const active = localizeService(getService(activeId), language);
  const reduced = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 220, damping: 24 });
  const y = useSpring(rawY, { stiffness: 220, damping: 24 });

  return (
    <motion.div
      className="relative mx-auto w-full max-w-[42rem]"
      style={reduced ? {} : { x, y }}
      onPointerMove={(event) => {
        if (reduced || event.pointerType !== "mouse" || window.innerWidth < 1024) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        rawX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 10);
        rawY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 8);
      }}
      onPointerLeave={() => { rawX.set(0); rawY.set(0); }}
    >
      <div className="route-grid rounded-[2rem] border border-hero-foreground/10 bg-hero-foreground/[0.025] px-2 pt-2 shadow-2xl shadow-foreground/20">
        <svg viewBox="0 0 720 510" className="h-auto w-full overflow-visible" role="group" aria-label="Five SINAPI service routes">
          <circle cx="360" cy="290" r="124" fill="none" stroke="currentColor" className="text-hero-foreground/8" strokeWidth="1" strokeDasharray="2 8" />
          <circle cx="360" cy="290" r="205" fill="none" stroke="currentColor" className="text-hero-foreground/5" strokeWidth="1" />
          {services.map((service, index) => {
            const selected = activeId === service.id;
            return (
              <motion.path
                key={service.id}
                data-service={service.id}
                d={paths[service.id]}
                fill="none"
                stroke="var(--service-accent)"
                strokeWidth={selected ? 5 : 2.5}
                strokeLinecap="round"
                initial={reduced ? false : { pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: selected ? 1 : 0.42 }}
                transition={{ pathLength: { duration: 0.55, delay: reduced ? 0 : 0.25 + index * 0.06 }, opacity: { duration: 0.16 }, strokeWidth: { duration: 0.16 } }}
              />
            );
          })}
          <motion.g initial={reduced ? false : { scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: reduced ? 0 : 0.48, duration: 0.25 }} style={{ transformOrigin: "360px 290px" }}>
            <circle cx="360" cy="290" r="63" fill="var(--hero)" stroke="var(--gold)" strokeWidth="1.5" />
            <circle cx="360" cy="290" r="52" fill="var(--hero-foreground)" fillOpacity="0.04" />
            <path d="M330 310C347 310 342 271 360 271C378 271 373 310 390 310M360 271V245M350 256L360 244L370 256" fill="none" stroke="var(--hero-foreground)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <text x="360" y="337" textAnchor="middle" fill="var(--hero-foreground)" fontSize="13" fontWeight="700" letterSpacing="4">{t("SINAPI")}</text>
          </motion.g>
          {services.map((service) => {
            const node = nodes[service.id];
            const selected = activeId === service.id;
            return (
              <g
                key={service.id}
                data-service={service.id}
                role="button"
                tabIndex={0}
                aria-label={`Preview ${t(service.name)}`}
                aria-pressed={selected}
                className="cursor-pointer text-service focus:outline-none"
                onPointerEnter={(event) => { if (event.pointerType === "mouse") setActiveId(service.id); }}
                onFocus={() => setActiveId(service.id)}
                onClick={() => setActiveId(service.id)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setActiveId(service.id);
                  }
                }}
              >
                <circle cx={node.x} cy={node.y} r="34" fill="transparent" />
                <motion.circle cx={node.x} cy={node.y} r={selected ? 15 : 11} fill="var(--hero)" stroke="var(--service-accent)" strokeWidth={selected ? 5 : 3} animate={{ scale: selected ? 1.08 : 1 }} transition={{ duration: 0.16 }} />
                <circle cx={node.x} cy={node.y} r="4" fill="var(--service-accent)" />
                <text x={node.x} y={node.y + 40} textAnchor={node.anchor} fill="var(--hero-foreground)" fontSize="16" fontWeight={selected ? 750 : 550}>{t(service.name)}</text>
                <text x={node.x} y={node.y + 59} textAnchor={node.anchor} fill="var(--hero-muted)" fontSize="10" letterSpacing="2">ROUTE {service.number}</text>
              </g>
            );
          })}
        </svg>
      </div>
      <motion.div key={active.id} data-service={active.id} initial={reduced ? false : { opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.18 }} className="mt-3 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-xl border border-hero-foreground/12 bg-hero-foreground/[0.045] p-4" aria-live="polite">
        <div className="min-w-0" data-service={active.id}>
          <div className="mb-1 flex items-center gap-2 text-xs font-bold tracking-wider text-hero-muted uppercase"><span className="h-px w-5 bg-service" />{active.tagline}</div>
          <p className="line-clamp-2 text-sm leading-relaxed text-hero-foreground">{active.summary}</p>
        </div>
        <TactileLink to={active.route} variant="light" className="size-12 shrink-0 rounded-full p-0" arrow={false}>
          <span className="sr-only">Explore {active.name}</span><ArrowRight className="size-5" aria-hidden="true" />
        </TactileLink>
      </motion.div>
    </motion.div>
  );
}
