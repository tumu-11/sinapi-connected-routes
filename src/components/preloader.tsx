import { useLanguage } from "@/lib/language";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { BrandMark } from "./brand";
import logo from "@/assets/sinapi-logo.png";

const paths = [
  { d: "M40 100C170 100 160 180 300 180", color: "var(--route-travel)" },
  { d: "M560 100C430 100 440 180 300 180", color: "var(--route-logistics)" },
  { d: "M600 260C460 260 440 180 300 180", color: "var(--route-financial)" },
  { d: "M0 260C140 260 160 180 300 180", color: "var(--route-telecom)" },
  { d: "M300 20V180", color: "var(--route-recruitment)" },
];

export function Preloader() {
  const { t } = useLanguage();
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reduced || sessionStorage.getItem("sinapi-intro-seen")) return;
    sessionStorage.setItem("sinapi-intro-seen", "true");
    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), 1800);
    return () => window.clearTimeout(timer);
  }, [reduced]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-hero text-hero-foreground"
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, y: "-100%", transition: { duration: 0.56, ease: [0.76, 0, 0.24, 1] } }}
          onClick={() => setVisible(false)}
          onKeyDown={(event) => { if (event.key === "Escape" || event.key === "Enter") setVisible(false); }}
          role="dialog"
          aria-label="SINAPI introduction"
        >
          <motion.div
            className="absolute inset-0 overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            aria-hidden="true"
          >
            {[0, 1, 2].map((index) => (
              <motion.div
                key={index}
                className="absolute left-1/2 top-1/2 size-[22rem] rounded-full border border-hero-foreground/10"
                style={{ x: "-50%", y: "-50%" }}
                initial={{ scale: 0.35, opacity: 0 }}
                animate={{ scale: [0.35, 1.7], opacity: [0.45, 0] }}
                transition={{ duration: 2.2, delay: index * 0.45, repeat: Infinity, ease: "easeOut" }}
              />
            ))}
          </motion.div>
          <div className="w-full max-w-xl px-6 text-center">
            <svg viewBox="0 0 600 300" className="mx-auto w-full max-w-md" aria-hidden="true">
              {paths.map((path, index) => (
                <g key={path.d}>
                  <motion.path
                    d={path.d}
                    fill="none"
                    stroke={path.color}
                    strokeWidth="3"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.52 }}
                    transition={{ duration: 0.72, delay: 0.18 + index * 0.09, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <motion.path
                    d={path.d}
                    fill="none"
                    stroke={path.color}
                    strokeWidth="7"
                    strokeLinecap="round"
                    strokeDasharray="0.12 0.88"
                    filter="url(#route-glow)"
                    initial={{ strokeDashoffset: 0.9, opacity: 0 }}
                    animate={{ strokeDashoffset: [-0.1], opacity: [0, 1, 0] }}
                    transition={{ duration: 1.25, delay: 0.65 + index * 0.08, repeat: Infinity, repeatDelay: 0.45, ease: "easeInOut" }}
                  />
                </g>
              ))}
              <defs>
                <filter id="route-glow" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <motion.g
                initial={{ scale: 0, opacity: 0, rotate: -8 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                transition={{ delay: 0.72, duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "300px 180px" }}
              >
                <motion.circle
                  cx="300"
                  cy="180"
                  r="43"
                  fill="var(--hero)"
                  stroke="var(--gold)"
                  strokeWidth="1.5"
                  animate={{ r: [43, 48, 43], opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                />
                <circle cx="300" cy="180" r="39" fill="var(--hero-foreground)" fillOpacity="0.04" />
                <image
                  href={logo}
                  x="263"
                  y="153"
                  width="74"
                  height="54"
                  preserveAspectRatio="xMidYMid meet"
                />
              </motion.g>
            </svg>
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.82, duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="-mt-4 flex items-center justify-center gap-3"
            >
              <motion.div
                animate={{ rotate: [0, -4, 4, 0], scale: [1, 1.08, 1] }}
                transition={{ delay: 1.08, duration: 0.65, ease: "easeInOut" }}
              >
                <BrandMark className="size-9 text-primary" />
              </motion.div>
              <span className="font-display text-3xl tracking-wide">{t("Connected routes")}</span>
            </motion.div>
            <div className="mx-auto mt-7 h-px w-48 overflow-hidden rounded-full bg-hero-foreground/15">
              <motion.div
                className="h-full origin-left bg-gold"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: [0.45, 1, 0.45] }}
              transition={{ delay: 0.9, duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
              className="mt-3 text-[10px] font-bold tracking-[0.24em] text-hero-muted uppercase"
            >
              {t("Connecting every route")}
            </motion.p>
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.05, duration: 0.28 }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="mt-8 min-h-11 px-4 text-xs font-bold tracking-[0.18em] text-hero-muted uppercase underline decoration-current underline-offset-8"
              onClick={() => setVisible(false)}
              autoFocus
            >
              Skip introduction
            </motion.button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
